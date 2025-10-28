import {ScrollView, StyleSheet, View} from 'react-native';
import React, {useCallback, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {setLogout} from '../../redux/slide/app.slice';
import {getUserInfoState} from '../../redux/slide/user.slice';
import {LogOut} from './services/user.api';
import ShowToastCustom from '../../components/notification/ShowToast';
import HeaderUser from './components/HeaderUser';
import ContentUser from './ContentUser';
import FooterUser from './FooterUser';
import {ModalWaring} from '../../components/modal';
import {QueryClient} from '@tanstack/react-query';
export default function HomeUser() {
  const infoUser = useSelector(getUserInfoState);
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [statusModal, setStatusModal] = useState(false);
  const queryClient = new QueryClient();
  const handleToggleModal = useCallback(() => {
    setStatusModal(!statusModal);
  }, [statusModal]);

  const handleLogout = useCallback(() => {
    dispatch(setLogout());
    queryClient.clear();
    ShowToastCustom({
      text1: 'Đăng xuất thành công',
      typeStatus: 'success',
    });
  }, [dispatch]);

  return (
    <View style={styles.containerHomeUser}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.contentHomeUser}>
        <HeaderUser
          avatarUser={infoUser.avatar}
          nameUser={infoUser?.name}
          handleLogout={handleToggleModal}
          isLoading={isLoading}
        />
        <ContentUser handleLogout={handleToggleModal} />
        <FooterUser />
        <ModalWaring
          onClose={handleToggleModal}
          title="Cảnh báo"
          message="Bạn có chắc chắn muốn đăng xuất không?"
          isVisible={statusModal}
          onConfirm={handleLogout}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  containerHomeUser: {
    flex: 1,
  },
  contentHomeUser: {
    flex: 1,
  },
});
