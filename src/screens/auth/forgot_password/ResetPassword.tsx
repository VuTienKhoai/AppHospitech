import {
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useMemo} from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {TouchableWithoutFeedback} from 'react-native-gesture-handler';
import {InputFormAuth} from '../../../components/input';
import {ButtonSubmit} from '../../../components/button';
import {PASSWORD_RULES} from '../../../constants/rules';
import {styles} from '../login/styleLogin'; // có thể tách ra file style riêng nếu muốn
import {useResetPassword} from './hook/useResetPassword';
import {useRoute} from '@react-navigation/native';

export default function ResetPassword() {
  const insets = useSafeAreaInsets();
  const route = useRoute();
  const {email}: any = route.params;
  const {onSubmit, control, handleSubmit, errors, isLoading} =
    useResetPassword(email);

  const useMemoStyleContainer = useMemo(() => {
    return {
      ...styles.containerLogin,
      paddingTop: insets.top,
    };
  }, [insets]);

  return (
    <KeyboardAvoidingView
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      style={styles.boxContainerLogin}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <ImageBackground
          source={require('../../../assets/images/image_background/background_loading.png')}
          resizeMode={'cover'}
          style={useMemoStyleContainer}>
          <View style={styles.contentLogin}>
            <View style={styles.boxTitleLogin}>
              <Text style={styles.textLogo}>HopiTech</Text>
            </View>
            <Text style={styles.titleLogin}>Đặt lại mật khẩu</Text>

            {/* Ô nhập mật khẩu mới */}
            <InputFormAuth
              name="newPassword"
              control={control}
              placeholder={'Nhập mật khẩu mới'}
              rules={PASSWORD_RULES}
              errors={errors.newPassword}
              secureTextEntry={true}
            />

            {/* Ô nhập xác nhận mật khẩu */}
            <InputFormAuth
              name="confirmPassword"
              control={control}
              placeholder={'Xác nhận mật khẩu mới'}
              rules={PASSWORD_RULES}
              errors={errors.confirmPassword}
              secureTextEntry={true}
            />

            <View style={styles.footerLogin}>
              <ButtonSubmit
                title={'Xác nhận'}
                onPress={handleSubmit(onSubmit)}
                onLoading={isLoading}
              />
            </View>
          </View>
        </ImageBackground>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
