import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {HeaderBack, HeaderInputSearch} from '../../components';
import ReviewServices from '../../components/view/review/ReviewServices';
import {useNavigation, useRoute} from '@react-navigation/native';
import {LoadingLottie} from '../../components/loading';
import {ISpecialty} from '../../type/typeSpecialties';
import {TEXT_COLORS_GRAY} from '../../constants/Color';
import {theme} from '../../constants/Theme';
import Animated, {FadeInLeft} from 'react-native-reanimated';
import {formatPrice} from '../../utils/format';
import EmptyStateMessage from '../../components/view/EmptyStateMessage';
import {useDispatch} from 'react-redux';
import {setAmount} from '../../redux/slide/booking.slice';
import {useSpecialtesInfinite} from '../../api/specialtes/specialtes.query'; // ✅ Hook mới

export default function ChooseSpecoalties() {
  const route = useRoute();
  const {idHospital = '', avatarHospital = ''} = (route.params ??
    {}) as Partial<{
    idHospital: string;
    avatarHospital: string;
  }>;

  const [textSearch, setTextSearch] = useState('');
  const dispatch = useDispatch();
  const navigation: any = useNavigation();

  // ✅ Gọi hook mới
  const {
    list: specialtesList,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isFetching,
    refetch,
  } = useSpecialtesInfinite(textSearch, idHospital);

  const handleSearchSpecialty = useCallback((value: string) => {
    setTextSearch(value);
  }, []);

  const handleNavigateDoctor = useCallback(
    (idSpecialty: number, price: string) => {
      if (!idSpecialty || !price) return;
      dispatch(setAmount(price));

      navigation.navigate('ChooseDoctor', {
        idHospital: idHospital,
        idSpecialty: idSpecialty,
      });
    },
    [dispatch, navigation, idHospital],
  );

  const renderItem = useCallback(
    ({item}: {item: ISpecialty}) => (
      <Animated.View entering={FadeInLeft}>
        <ReviewServices
          title={item.name}
          address={formatPrice(item.price)}
          onPressBook={() => handleNavigateDoctor(item.id, item.price)}
          image={avatarHospital}
          disibaleBtn={true}
        />
      </Animated.View>
    ),
    [avatarHospital, handleNavigateDoctor],
  );

  return (
    <View style={styles.containerAppointment}>
      <HeaderBack title="Chọn chuyên khoa" />
      <View style={styles.contentAppointment}>
        <HeaderInputSearch
          autoFocus={false}
          value={textSearch}
          onSearch={handleSearchSpecialty}
          placeholder="Tìm chuyên khoa"
          enableDebounce={true}
          isVisibleBack={true}
        />

        {isLoading && !isFetchingNextPage ? (
          <LoadingLottie />
        ) : specialtesList?.length === 0 ? (
          <EmptyStateMessage title="Không có chuyên khoa nào" />
        ) : (
          <FlatList
            data={specialtesList}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.contentListHospital}
            showsVerticalScrollIndicator={false}
            initialNumToRender={10}
            maxToRenderPerBatch={10}
            windowSize={5}
            refreshing={isFetching && !isFetchingNextPage}
            onRefresh={refetch}
            onEndReached={() => {
              if (hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
              }
            }}
            onEndReachedThreshold={0.5}
            ListFooterComponent={
              isFetchingNextPage ? (
                <View style={styles.footerLoading}>
                  <LoadingLottie />
                </View>
              ) : null
            }
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  containerAppointment: {
    flex: 1,
  },
  contentAppointment: {
    paddingHorizontal: 14,
    flex: 1,
  },
  contentListHospital: {
    paddingTop: 20,
    gap: 20,
    paddingBottom: 100,
  },
  titleSpecoalties: {
    ...theme.fontConfig.Default.Title,
    fontSize: 20,
    color: TEXT_COLORS_GRAY,
  },
  boxError: {
    paddingTop: 40,
    alignItems: 'center',
  },
  footerLoading: {
    alignItems: 'center',
    paddingVertical: 20,
  },
});
