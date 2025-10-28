import React, {useCallback, useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import {HeaderBack} from '../../components';
import {WebView} from 'react-native-webview';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {paymentHubConnection, startPaymentHub} from '../../utils/PaymentSocket';
import ShowToastCustom from '../../components/notification/ShowToast';
import {getParamFromUrl} from '../../utils/GetParamFromUrl';
import {useIsFocused} from '@react-navigation/native';
import {IPaymentReturn} from '../../type/typePayment';
type CheckoutScreenRouteProp = RouteProp<
  {CheckoutScreen: {url: string}},
  'CheckoutScreen'
>;

export default function CheckoutScreen() {
  // Link thanh toán giả định demo sandbox VNPAY
  const route = useRoute<CheckoutScreenRouteProp>();
  const isFocused = useIsFocused();
  const {url} = route.params;
  const navigation: any = useNavigation();
  const handleNavigatePaymentReturn = useCallback(
    (url: string) => {
      if (!url) {
        console.log('Không lấy được chuỗi url return!!!');
        return;
      }
      navigation.navigate('PaymentReturn', {url});
    },
    [navigation],
  );

  useEffect(() => {
    startPaymentHub();

    const handler = (data: IPaymentReturn) => {
      if (data.txnRef === getParamFromUrl(url, 'vnp_TxnRef')) {
        if (data.status === '00') {
          ShowToastCustom({
            text1: 'Thanh toán thành công!',
            typeStatus: 'success',
          });
        } else {
          ShowToastCustom({text1: 'Thanh toán thất bại', typeStatus: 'error'});
        }
        navigation.navigate('PaymentReturn', {
          data: data,
        });
      }
    };

    paymentHubConnection.on('PaymentUpdated', handler);

    return () => {
      paymentHubConnection.off('PaymentUpdated', handler);
    };
  }, [url]);
  return (
    <View style={styles.containerCheckout}>
      <HeaderBack title="Thanh Toán" />
      {isFocused && (
        <WebView
          source={{uri: url}}
          style={styles.webview}
          startInLoadingState={true}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          onNavigationStateChange={navState => {
            // navState.url là URL hiện tại WebView đang load
            console.log('WebView chuyển trang:', navState.url);

            // Ví dụ: nếu URL chứa callback trả về sau thanh toán
            if (navState.url.includes('vnpay_return')) {
              // Xử lý callback
              handleNavigatePaymentReturn(navState.url);

              // Có thể điều hướng, hoặc gọi API, hoặc đóng WebView...
            }
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  containerCheckout: {
    flex: 1,
    backgroundColor: '#fff',
  },
  webview: {
    flex: 1,
  },
});
