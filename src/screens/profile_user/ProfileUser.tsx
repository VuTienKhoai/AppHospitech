import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {HeaderBack} from '../../components';
import ProfileContent from './ProfileContent';

export default function ProfileUser() {
  return (
    <View style={styles.containerProfileUser}>
      <HeaderBack title="Hồ sơ bệnh án" visibleBack={true} />
      <ProfileContent />
    </View>
  );
}

const styles = StyleSheet.create({
  containerProfileUser: {
    flex: 1,
  },
});
