import React, {useMemo} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import LottieView from 'lottie-react-native';
import {theme} from '../../constants/Theme';

interface IToastCustom {
  text1?: string;
  text2?: string;
  typeStatus?: 'error' | 'success' | 'info';
}

const ToastCustom = (props: IToastCustom) => {
  const {text1, text2, typeStatus} = props;

  const {color, source} = useMemo(() => {
    switch (typeStatus) {
      case 'error':
        return {
          color: '#ff4d4f',
          source: require('../../assets/json/animationError.json'),
        };
      case 'success':
        return {
          color: '#52c41a',
          source: require('../../assets/json/animationSuccess.json'),
        };
      default:
        return {
          color: '#faad14',
          source: require('../../assets/json/animationWarring.json'),
        };
    }
  }, [typeStatus]);

  return (
    <View style={[styles.toastContainer, {borderLeftColor: color}]}>
      <LottieView
        key={typeStatus + (text1 ?? '') + (text2 ?? '')} // ép remount để chạy lại animation
        source={source}
        autoPlay
        loop={true} // chạy đến khung cuối rồi dừng
        style={{width: 40, height: 40}}
      />
      <View style={styles.textContainer}>
        {text1 ? <Text style={styles.text}>{text1}</Text> : null}
        {text2 ? <Text style={styles.subText}>{text2}</Text> : null}
      </View>
    </View>
  );
};

export default ToastCustom;

const styles = StyleSheet.create({
  toastContainer: {
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderLeftWidth: 6,
    minHeight: 60,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  textContainer: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'center',
  },
  text: {
    ...theme.fontConfig.Default.Title,
    fontSize: 16,
    lineHeight: 20,
    color: '#000',
    fontWeight: '600',
  },
  subText: {
    fontSize: 14,
    color: '#555',
    marginTop: 2,
  },
});
