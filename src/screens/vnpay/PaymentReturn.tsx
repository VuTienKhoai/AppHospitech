import {StyleSheet, Text, View, Dimensions, SafeAreaView} from 'react-native';
import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {formatPrice} from '../../utils/format';
import {usePaymentReturn} from './hook/usePaymentReturn';
import ButtonAction from '../../components/button/ButtonAction';
import {HeaderBack} from '../../components';
import LinearGradient from 'react-native-linear-gradient';

const {height} = Dimensions.get('window');

export default function PaymentReturn({route}: any) {
  const {data} = route.params;
  const navigation: any = useNavigation();
  const {status, message} = usePaymentReturn(data);

  const isSuccess = status === 'success';

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#f4f6f8'}}>
      <LinearGradient
        colors={isSuccess ? ['#e6ffed', '#ccffdd'] : ['#ffe6e6', '#ffd6d6']}
        style={styles.container}>
        <HeaderBack title="Trạng Thái Thanh Toán" visibleBack={true} />

        <View style={styles.content}>
          <View
            style={[
              styles.iconCircle,
              {backgroundColor: isSuccess ? '#d4f5d0' : '#f5d0d0'},
            ]}>
            <Text style={[styles.iconEmoji]}>{isSuccess ? '✅' : '❌'}</Text>
          </View>

          <Text
            style={[
              styles.statusText,
              {color: isSuccess ? '#28a745' : '#dc3545'},
            ]}>
            {message}
          </Text>

          <View style={styles.card}>
            <Text style={styles.title}>Chi tiết giao dịch</Text>

            <View style={styles.item}>
              <Text style={styles.label}>Mã giao dịch:</Text>
              <Text style={styles.value}>{data?.txnRef}</Text>
            </View>

            <View style={styles.item}>
              <Text style={styles.label}>Ngân hàng:</Text>
              <Text style={styles.value}>{data?.bankCode}</Text>
            </View>

            <View style={styles.item}>
              <Text style={styles.label}>Số tiền:</Text>
              <Text style={styles.value}>
                {data?.amount ? formatPrice(parseInt(data.amount) / 100) : '--'}
              </Text>
            </View>

            <View style={styles.item}>
              <Text style={styles.label}>Nội dung:</Text>
              <Text style={styles.value}>{data?.orderInfo || '--'}</Text>
            </View>
          </View>

          <ButtonAction
            title="Quay về trang chủ"
            onPress={() => navigation.replace('MainTabNavigation')}
            style={{marginTop: 24}}
          />
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: height * 0.05,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  iconEmoji: {
    fontSize: 60,
  },
  statusText: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 28,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
    color: '#333',
  },
  item: {
    marginBottom: 12,
  },
  label: {
    fontWeight: '500',
    color: '#666',
  },
  value: {
    fontSize: 16,
    color: '#111',
    marginTop: 4,
  },
});
