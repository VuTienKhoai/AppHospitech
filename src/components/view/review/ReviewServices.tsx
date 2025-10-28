import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {memo, useMemo} from 'react';
import ButtonAction from '../../button/ButtonAction';
import {
  BACKGROUND_WHITE,
  TEXT_COLORS_BLACK,
  TEXT_PRIMARY,
} from '../../../constants/Color';
import {theme} from '../../../constants/Theme';
import {StarRating} from '../star';
import {SvgXml} from 'react-native-svg';
import {icon_medal} from '../../../assets/svg/home/icon_medal';
import Animated, {FadeIn} from 'react-native-reanimated';
interface IReviewServices {
  image?: string;
  title: string;
  address: string;
  star?: number;
  quantityStar?: number;
  onPressDetail?: () => void;
  onPressBook?: () => void;
  disibaleBtn?: boolean;
}
const ReviewServices = (props: IReviewServices) => {
  const {
    image,
    title,
    address,
    star,
    quantityStar,
    onPressDetail,
    onPressBook,
    disibaleBtn = false,
  } = props;
  const styleTopButton = useMemo(() => {
    if (disibaleBtn) {
      return {
        ...styles.boxTopReview,
        ...styles.boxRadiusBottom,
      };
    }
    return {
      ...styles.boxTopReview,
    };
  }, [disibaleBtn]);
  return (
    <Animated.View>
      <TouchableOpacity onPress={onPressBook}>
        <View style={styles.containerReview}>
          <View style={styleTopButton}>
            <View style={styles.leftTopReview}>
              {image ? (
                <Image source={{uri: image}} style={styles.imageReview} />
              ) : (
                <Image
                  source={require('../../../assets/images/icon_anh/benhviennhidong.webp')}
                  style={styles.imageReview}
                />
              )}
            </View>
            <View style={styles.rightTopReview}>
              <Text style={styles.titleTopReview}>
                {title || 'Không có tên'}
              </Text>
              <Text style={styles.descriptionTopReview}>
                {address || 'Không có địa chỉ'}
              </Text>
              <StarRating rating={star || 5} quantityStar={quantityStar || 5} />
            </View>
            <View style={styles.viewIconMedal}>
              <SvgXml xml={icon_medal} />
            </View>
          </View>
          {!disibaleBtn && (
            <View style={styles.boxBottomReview}>
              {onPressDetail && (
                <ButtonAction
                  title="Xem chi tiết"
                  style={styles.btnDetailReview}
                  styleText={{
                    color: TEXT_PRIMARY,
                    lineHeight: 18,
                  }}
                  onPress={onPressDetail}
                />
              )}
              {onPressBook && (
                <ButtonAction
                  onPress={onPressBook}
                  title="Đặt khám ngay"
                  style={{borderRadius: 20, width: '47%'}}
                  styleText={{lineHeight: 18}}
                />
              )}
            </View>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default memo(ReviewServices);

const styles = StyleSheet.create({
  containerReview: {
    borderRadius: 10,
  },
  boxTopReview: {
    flexDirection: 'row',
    backgroundColor: BACKGROUND_WHITE,
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderColor: '#ccc',
    borderWidth: 0.5,
  },
  boxRadiusBottom: {
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  boxBottomReview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    backgroundColor: '#E6F4EA',
    borderColor: '#ccc',
    borderRightWidth: 1,
    borderLeftWidth: 1,
    borderBottomWidth: 1,
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10,

    paddingHorizontal: 15,
  },
  leftTopReview: {},
  imageReview: {
    width: 65,
    height: 65,
  },
  rightTopReview: {
    paddingHorizontal: 10,
    width: '80%',
  },
  titleTopReview: {
    ...theme.fontConfig.Default.Title,
    color: TEXT_COLORS_BLACK,
    fontSize: 16,
    lineHeight: 18,
  },
  descriptionTopReview: {},
  viewIconMedal: {
    position: 'absolute',
    borderTopWidth: 2,
    borderColor: '#F2AF3B',
    right: 10,
    backgroundColor: BACKGROUND_WHITE,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    padding: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2.5,
  },
  btnDetailReview: {
    backgroundColor: '#fff',
    borderColor: TEXT_PRIMARY,
    borderWidth: 1,
    borderRadius: 20,
    width: '47%',
  },
});
