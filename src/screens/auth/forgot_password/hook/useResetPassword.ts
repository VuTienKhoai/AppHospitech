import {useCallback, useState} from 'react';
import {useForm} from 'react-hook-form';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AuthStackParams} from '../../AuthStack';
import ShowToastCustom from '../../../../components/notification/ShowToast';
import {forgotPassword} from '../../services/Auth.api';

type ResetPasswordForm = {
  newPassword: string;
  confirmPassword: string;
};

export const useResetPassword = (email: string) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParams>>();
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm<ResetPasswordForm>({
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
  });

  const onSubmit = useCallback(
    async (data: ResetPasswordForm) => {
      const {newPassword, confirmPassword} = data;

      // Kiểm tra xác nhận mật khẩu
      if (newPassword !== confirmPassword) {
        ShowToastCustom({
          text1: 'Mật khẩu xác nhận không khớp!',
          typeStatus: 'error',
        });
        return;
      }

      try {
        setIsLoading(true);

        const res = await forgotPassword({
          email: email,
          password: newPassword,
        });

        if (res?.success) {
          ShowToastCustom({
            text1: res.message || 'Đặt lại mật khẩu thành công!',
            typeStatus: 'success',
          });
          navigation.navigate('Login');
        } else {
          ShowToastCustom({
            text1: res?.message || 'Đặt lại mật khẩu thất bại!',
            typeStatus: 'error',
          });
        }
      } catch (error) {
        console.log('Lỗi API Reset Password:', error);
        ShowToastCustom({
          text1: 'Có lỗi xảy ra, vui lòng thử lại!',
          typeStatus: 'error',
        });
      } finally {
        setIsLoading(false);
      }
    },
    [navigation],
  );

  return {
    control,
    handleSubmit,
    onSubmit,
    errors,
    isLoading,
  };
};
