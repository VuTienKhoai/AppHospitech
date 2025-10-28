import {useForm} from 'react-hook-form';
import {useDispatch, useSelector} from 'react-redux';
import {useCallback, useState} from 'react';
import {AuthStackParams} from '../AuthStack';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {useNavigation} from '@react-navigation/native';
import ShowToastCustom from '../../../components/notification/ShowToast';
import {loginApi} from '../services/Auth.api';
import {jwtDecode} from 'jwt-decode';
import {queryGetInfoUser} from '../../user/services/user.query';
import {setUserState} from '../../../redux/slide/user.slice';
import {setToken} from '../../../redux/slide/app.slice';
export const useLogin = () => {
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParams>>();
  const {refetch} = queryGetInfoUser();
  const goToForgotPassword = useCallback(() => {
    navigation.navigate('ForgotPassword');
  }, [navigation]);

  const initUserInfo = useCallback(async () => {
    try {
      const res = await refetch();
      if (res.data?.success) {
        const user = res.data.data;
        dispatch(setUserState(user));
      } else {
        ShowToastCustom({
          text1: res?.data?.message,
          typeStatus: 'info',
        });
      }
    } catch (e) {
      console.log('Có lỗi xảy ra', e);
      ShowToastCustom({
        text1: 'Có lỗi xảy ra',
        typeStatus: 'info',
      });
    }
  }, [dispatch, refetch]);

  const handleRegister = useCallback(() => {
    navigation.navigate('Register');
  }, [navigation]);

  const onSubmit = async (values: any) => {
    if (!values) return;

    const loginData = {
      email: values.email,
      password: values.password,
    };
    setIsLoading(true);
    try {
      const res = await loginApi(loginData);
      if (res?.success && res?.data) {
        dispatch(setToken(res?.data?.token));
        const decoded: any = jwtDecode(res?.data?.token);
        if (!decoded) {
          ShowToastCustom({
            text1: res?.message,
            typeStatus: 'info',
          });
          return;
        }
        initUserInfo();
        ShowToastCustom({
          text1: res?.message,
          typeStatus: 'success',
        });
      } else {
        ShowToastCustom({
          text1: res?.message,
          typeStatus: 'info',
        });
      }
    } catch (error) {
      console.error('❌ Lỗi khi login:', error);
      ShowToastCustom({
        text1: 'Có lỗi xảy ra khi đăng nhập',
        typeStatus: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const {
    control,
    handleSubmit,
    formState: {errors},
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });
  return {
    control,
    handleSubmit,
    errors,
    onSubmit,
    isLoading,
    goToForgotPassword,
    handleRegister,
  };
};
