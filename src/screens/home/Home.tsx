import {ScrollView, StyleSheet, View} from 'react-native';
import React, {useCallback, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import Loading from '../../components/loading/Loading';
import {getUserInfoState, setUserState} from '../../redux/slide/user.slice';
import HeaderAvatar from '../../components/layout/HeaderAvatar';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import ContentHome from './ContentHome';
import {BACKGROUND_BLUE} from '../../constants/Color';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {MainStackParams} from '../../navigation/MainStackNavigation';
import {
  getTokenNotification,
  getTokenState,
  setAppState,
} from '../../redux/slide/app.slice';
import {UpdateToken} from '../../services/notification.api';
import ShowToastCustom from '../../components/notification/ShowToast';
import {queryGetInfoUser} from '../user/services/user.query';
import {useQueryClient} from '@tanstack/react-query';
import {ROLE} from '../../constants';
import {AddorUpdateTokenDevices} from '../../api/notification/notification.api';

export default function Home() {
  const tokenNotification = useSelector(getTokenNotification);
  const token = useSelector(getTokenState);
  const insets = useSafeAreaInsets();
  const infoUser = useSelector(getUserInfoState);
  const dispatch = useDispatch();
  const {refetch, isLoading} = queryGetInfoUser();
  const queryClient = useQueryClient();
  const handleUpdateToken = useCallback(
    async (tokenNotification: string) => {
      try {
        const body = {token: tokenNotification};
        const res = await AddorUpdateTokenDevices(body);
        console.log('🚀 ~ Home ~ res:', res?.message);
      } catch (e) {
        console.log('❌ Lỗi khi cập nhật token notification:', e);
      }
    },
    [token],
  );

  useEffect(() => {
    if (tokenNotification && token) {
      handleUpdateToken(tokenNotification);
    }
  }, [tokenNotification, token, handleUpdateToken]);

  const handleRefresh = useCallback(() => {
    refetch();
  }, []);
  const navigation =
    useNavigation<NativeStackNavigationProp<MainStackParams>>();
  const handleSpecialty = useCallback(() => {
    navigation.navigate('Specialty');
  }, []);

  const initUserInfo = useCallback(async () => {
    if (!token) return; // Không có token thì bỏ qua

    // Check cache trước
    const cached = queryClient.getQueryData<any>(['queryGetInfoUser']);
    if (cached?.success) {
      const user = cached.data;
      dispatch(setUserState(user));
      dispatch(
        setAppState({
          role_id: user?.role || ROLE.USER,
          token,
        }),
      );
      return;
    }

    // Nếu chưa có cache thì gọi API
    try {
      const res = await refetch();
      if (res.data?.success) {
        const user = res.data.data;
        dispatch(setUserState(user));
        dispatch(
          setAppState({
            role_id: user?.role || ROLE.USER,
            token,
          }),
        );
      } else {
        ShowToastCustom({
          text1: res?.data?.message || 'Đăng nhập thất bại',
          typeStatus: 'info',
        });
      }
    } catch (e: any) {
      ShowToastCustom({
        text1: e?.message || 'Có lỗi xảy ra khi tải thông tin người dùng',
        typeStatus: 'error',
      });
      console.error('initUserInfo error:', e);
    }
  }, [dispatch, token, refetch, queryClient]);
  useEffect(() => {
    initUserInfo();
  }, [initUserInfo]);

  return (
    <View style={[styles.containerHome]}>
      <HeaderAvatar
        avatar={infoUser.avatar}
        paddingTop={insets.top}
        nameUser={infoUser?.name}
        handleSpecialty={handleSpecialty}
        isLoading={isLoading}
      />
      {isLoading ? (
        <Loading />
      ) : (
        <ScrollView style={styles.contentHome}>
          <ContentHome />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  containerHome: {
    flex: 1,
    backgroundColor: BACKGROUND_BLUE,
  },
  contentHome: {
    flex: 1,
  },
});
