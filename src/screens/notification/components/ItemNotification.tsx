import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {memo, useMemo} from 'react';

import {formatDateIso} from '../../../utils/format';
import {theme} from '../../../constants/Theme';
import {TEXT_COLORS_BLACK, TEXT_PRIMARY} from '../../../constants/Color';
import Animated, {FadeInLeft} from 'react-native-reanimated';
import {Notification} from '../../../type/typeNotification';
interface IItemNotification {
  data: Notification;
  onPressNotification?: () => void;
}
const {width} = Dimensions.get('screen');
const ItemNotification = (props: IItemNotification) => {
  const {data, onPressNotification} = props;

  const stylesActive = useMemo(() => {
    return {
      ...styles.itemNotification,
      ...(data.read ? {} : {backgroundColor: '#F2F4FF'}),
    };
  }, [data.read]);

  return (
    <Animated.View entering={FadeInLeft.duration(500)}>
      <TouchableOpacity style={stylesActive} onPress={onPressNotification}>
        <View style={styles.leftItemNotification}>
          <Image
            source={require('../../../assets/images/icon_notification/icon_message.png')}
            style={styles.iconLeftItemNotification}
          />
        </View>
        <View style={styles.rightItemNotification}>
          <Text style={styles.titleRightNotification}>
            {data?.title || 'Không có tiêu đề'}
          </Text>
          <Text style={styles.titleContnetNotification}>
            {data?.content || 'Không có nội dung'}
          </Text>
          <Text style={styles.dateRightNotification}>
            Vào lúc: {formatDateIso(data?.createdAt) || 'No Date'}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default memo(ItemNotification);

const styles = StyleSheet.create({
  iconLeftItemNotification: {
    width: width * 0.15,
    height: width * 0.15,
  },
  itemNotification: {
    flexDirection: 'row',
    borderWidth: 1,
    marginVertical: 5,
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderColor: '#CBD2DA',
    backgroundColor: 'F2F4FF',
    marginHorizontal: 14,
    borderRadius: 15,
  },
  leftItemNotification: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  rightItemNotification: {
    flexDirection: 'column',
    width: '80%',
  },
  titleRightNotification: {
    ...theme.fontConfig.Default.Header1,
    fontSize: 16,
    color: TEXT_COLORS_BLACK,
    lineHeight: 18,
  },
  titleContnetNotification: {
    ...theme.fontConfig.Default.Header1,
    color: '#6e6e6e',
    fontSize: 14,
    lineHeight: 18,
  },
  dateRightNotification: {
    fontSize: 14,
    color: TEXT_PRIMARY,
    lineHeight: 18,
  },
});
