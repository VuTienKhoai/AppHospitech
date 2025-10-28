import {Dimensions, Image, StyleSheet, Text, View} from 'react-native';
import React, {memo, useEffect, useState} from 'react';
import {BACKGROUND} from '../../constants/Color';
const {width} = Dimensions.get('screen');
import VersionCheck from 'react-native-version-check';

const FooterUser = () => {
  const [appVersion, setAppVersion] = useState('');

  useEffect(() => {
    // Lấy phiên bản hiện tại của ứng dụng
    const version = VersionCheck.getCurrentVersion();
    setAppVersion(version);
  }, []);
  return (
    <View style={styles.containerFooterUser}>
      <View style={styles.topFooterUser}>
        <Image
          source={require('../../assets/images/icon_logo/logo-hopitech-icon.png')}
          style={styles.logoFooterUser}
        />
        <View style={styles.topRightFooterUser}>
          <Text style={styles.textFooterUser}>
            Hoàng Quốc Việt - Nam Từ Liêm
          </Text>
          <Text style={styles.textFooterUser}>Email: Hospitech@gmail.com</Text>
          <Text style={styles.textFooterUser}>Số điện thoại: 0342286474</Text>
        </View>
      </View>
      <View style={styles.bottomFooterUser}>
        <Image
          source={require('../../assets/images/screen_user/dathongbao.png')}
          style={styles.imageFooterLogo}
          resizeMode="contain"
        />
        {appVersion && (
          <Text style={styles.textFooterUser}>Phiên bản: {appVersion}</Text>
        )}
      </View>
    </View>
  );
};

export default memo(FooterUser);

const styles = StyleSheet.create({
  containerFooterUser: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 20,
    paddingBottom: 50,
  },
  topFooterUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoFooterUser: {
    width: width * 0.27,
    height: width * 0.27,
  },
  topRightFooterUser: {
    flexDirection: 'column',
    // gap:10
    // justifyContent: 'space-between',
  },
  textFooterUser: {
    fontSize: 15,
    color: BACKGROUND,
  },
  bottomFooterUser: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  imageFooterLogo: {
    width: width * 0.4,
    height: 70,
  },
});
