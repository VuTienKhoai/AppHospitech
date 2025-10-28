import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import React, {memo, useCallback} from 'react';
import Animated, {FadeInLeft, FadeOutRight} from 'react-native-reanimated';
import {theme} from '../../../constants/Theme';
import {TEXT_COLORS_BLACK} from '../../../constants/Color';
import {useBenhVienInfinite} from '../../../api/hospital/hospital.query';
import {IViewHospitalResponse} from '../../../type/typeHospital';
const {width} = Dimensions.get('screen');

const ListHospital = () => {
  const {benhViens, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading} =
    useBenhVienInfinite();

  const renderItem = useCallback(
    ({item}: {item: IViewHospitalResponse}) => (
      <View style={styles.boxItemHospital}>
        <Image
          source={{
            uri: item?.avatar || 'https://via.placeholder.com/60', // ảnh fallback
          }}
          style={styles.imageItemHospital}
          resizeMode="contain"
        />
        <Text style={styles.nameHospital} numberOfLines={2}>
          {item?.name}
        </Text>
      </View>
    ),
    [],
  );

  const handleLoadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  if (isLoading) {
    return (
      <View
        style={{alignItems: 'center', justifyContent: 'center', padding: 20}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Animated.View
      entering={FadeInLeft.duration(1000)}
      exiting={FadeOutRight}
      style={styles.containerListHospital}>
      <View style={styles.boxTitleHospital}>
        <Text style={styles.titleListHospital}>
          Được tin tưởng hợp tác và đồng hành
        </Text>
      </View>
      <View style={styles.box_flastList}>
        <FlatList
          keyExtractor={(item, index) =>
            item?.id?.toString() || index.toString()
          }
          showsHorizontalScrollIndicator={false}
          style={styles.box_ListHospital}
          horizontal
          data={benhViens}
          renderItem={renderItem}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? (
              <ActivityIndicator size="small" style={{marginVertical: 10}} />
            ) : null
          }
        />
      </View>
    </Animated.View>
  );
};

export default memo(ListHospital);

const styles = StyleSheet.create({
  containerListHospital: {
    flex: 1,
  },
  titleListHospital: {
    ...theme.fontConfig.Default.Title,
    fontSize: 20,
    lineHeight: 28,
    color: TEXT_COLORS_BLACK,
    textTransform: 'uppercase',
    textAlign: 'center',
    marginTop: 30,
    width: '80%',
  },
  boxTitleHospital: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  nameHospital: {
    ...theme.fontConfig.Default.Header1,
    fontSize: 13,
    lineHeight: 16,
    color: TEXT_COLORS_BLACK,
    textAlign: 'center',
  },
  imageItemHospital: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  boxItemHospital: {
    flexDirection: 'column',
    alignItems: 'center',
    width: width * 0.3,
    gap: 5,
    paddingBottom: 10,
  },
  box_ListHospital: {
    paddingTop: 20,
  },
  box_flastList: {
    position: 'relative',
  },
});
