import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useCallback, useState} from 'react';
import {AuthStackParams} from '../../AuthStack';
import {useStatusAPIToast} from '../../../../hook/notification/useStatusAPIToast';
import {
  ResendOtpForgotPassword,
  verifyOtpForgotPassword,
} from '../../services/Auth.api';
import ShowToastCustom from '../../../../components/notification/ShowToast';

export const useFillOTPForgotPassword = (email: string) => {
  const [loading, setLoading] = useState(false);
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParams>>();
  const handleResetPassword = useCallback(() => {
    navigation.navigate('ResetPassword', {email: email});
  }, [navigation]);

  const {handleError} = useStatusAPIToast();
  const handleForgotPassword = useCallback((value: string) => {
    const body = {
      otp: value,
      email: email,
    };
    setLoading(true);
    verifyOtpForgotPassword(body)
      .then(res => {
        if (res?.success) {
          ShowToastCustom({
            text1: 'Kích hoạt thành công',
            text2: 'Vui lòng đăng nhập',
            typeStatus: 'success',
          });
          handleResetPassword();
        } else {
          handleError(res.message, `${res.message}`);
        }
      })
      .catch(error => {
        handleError(error, 'Đã có lỗi xảy ra, vui lòng thử lại.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleResendOTP = useCallback(() => {
    if (email) {
      const body = {
        email: email,
      };
      setLoading(true);
      ResendOtpForgotPassword(body)
        .then(res => {
          if (res?.success) {
            ShowToastCustom({
              text1: 'OTP đã được gửi về gmail',
              typeStatus: 'success',
            });
          } else {
            handleError(res?.message, `${res?.message}`);
          }
        })
        .catch(error => {
          console.log('Lỗi API:', error);
          handleError(error, 'Đã có lỗi xảy ra, vui lòng thử lại.');
        })
        .finally(() => {
          setLoading(false); // Dừng loading
        });
    } else {
      handleError(
        'Không lấy được email bên đăng ký',
        'Không lấy được email bên đăng ký',
      );
    }
  }, [email]);
  return {loading, handleForgotPassword, handleResendOTP};
};
