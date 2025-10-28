import {useForm} from 'react-hook-form';
import {AuthStackParams} from '../../AuthStack';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import {useCallback, useState} from 'react';
import {SendOtpForgotPassword} from '../../services/Auth.api';
import ShowToastCustom from '../../../../components/notification/ShowToast';
import {useDispatch} from 'react-redux';
import {setEmail} from '../../../../redux/slide/user.slice';
type dataForgotPassword = {
  email: string;
};
export const useForgotPassword = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParams>>();
  const handleForgotPassword = useCallback(
    (email: string) => {
      navigation.navigate('OtpForgotPassword', {email: email});
    },
    [navigation],
  );
  const onSubmit = useCallback((data: dataForgotPassword) => {
    if (!data) return;
    setLoading(true);

    SendOtpForgotPassword(data)
      .then(res => {
        if (res.success) {
          ShowToastCustom({
            text1: res?.message,
            typeStatus: 'success',
          });
          dispatch(setEmail(data.email));
          handleForgotPassword(data.email);
        } else {
          ShowToastCustom({text1: res.message, typeStatus: 'error'});
        }
      })
      .catch(error => {
        console.log('Lỗi API:', error);
        ShowToastCustom({
          text1: 'Đã có lỗi xảy ra, vui lòng thử lại.',
          typeStatus: 'error',
        });
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm({
    defaultValues: {
      email: '',
    },
  });
  return {
    onSubmit,
    control,
    handleSubmit,
    errors,
    setLoading,
    loading,
  };
};
