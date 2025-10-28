import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {HeaderBack} from '../../components';
import {BACKGROUND_WHITE} from '../../constants/Color';
import ContentNotification from './ContentNotification';

export default function NotificationScreen() {
  return (
    <View style={styles.containerNotification}>
      <HeaderBack title="Danh Sách Thông báo" visibleBack={true} />
      <ContentNotification />
    </View>
  );
}

const styles = StyleSheet.create({
  containerNotification: {
    flex: 1,
    backgroundColor: BACKGROUND_WHITE,
  },
});
