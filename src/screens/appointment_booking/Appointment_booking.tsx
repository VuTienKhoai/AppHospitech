import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {HeaderBack, HeaderInputSearch} from '../../components';
import ModalFilterAppointment from './components/ModalFilterAppointment';
import ReviewServices from '../../components/view/review/ReviewServices';
import {useNavigation} from '@react-navigation/native';
import {LoadingLottie} from '../../components/loading';
import {BenhVien} from '../../type/typeHospital';
import {useBenhVienInfinite} from '../../api/hospital/hospital.query';

export default function Appointment_booking() {
  const [textSearch, setTextSearch] = useState<string>('');
  const [isFirstLoading, setIsFirstLoading] = useState(true);
  const [stateComponent, setStateComponent] = useState({
    modalFilter: false,
  });

  const navigation: any = useNavigation();

  const {
    benhViens,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isFetching,
    refetch,
  } = useBenhVienInfinite(textSearch);

  // Chỉ set lại isFirstLoading sau khi fetch dữ liệu xong lần đầu
  useEffect(() => {
    if (!isFetching) {
      setIsFirstLoading(false);
    }
  }, [isFetching]);

  const handleUpdateState = useCallback((key: string, value: any) => {
    if (!key) return;
    setStateComponent(prev => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  const handleSearchSpecialty = useCallback((value: string) => {
    handleUpdateState('modalFilter', false);
    // Có thể truyền value để tìm kiếm bệnh viện theo tên chuyên khoa
    setTextSearch(value); // nếu cần
  }, []);

  const handleNavigateDetailHospital = useCallback(
    (nameHospital: string, addRess: string, avatar: string) => {
      if (!nameHospital || !addRess || !avatar) return;
      navigation.navigate('DetailHospital', {
        nameHospital,
        addRess,
        avatar,
      });
    },
    [navigation],
  );

  const handleNavigateBook = useCallback(
    (idHospital: number, avatarHospital: string) => {
      if (!idHospital || !avatarHospital) return;
      navigation.navigate('ChooseSpecoalties', {
        idHospital,
        avatarHospital,
      });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({item}: {item: BenhVien}) => (
      <ReviewServices
        title={item.name}
        address={item.address ?? 'Chưa có địa chỉ'}
        image={item.avatar}
        onPressDetail={() =>
          handleNavigateDetailHospital(item.name, item.address, item.avatar)
        }
        onPressBook={() => handleNavigateBook(item.id, item.avatar)}
      />
    ),
    [handleNavigateBook, handleNavigateDetailHospital],
  );

  const handleRefetchData = useCallback(() => {
    refetch();
  }, [refetch]);

  return (
    <View style={styles.containerAppointment}>
      <HeaderBack title="Chọn cơ sở y tế" />
      <View style={styles.contentAppointment}>
        <HeaderInputSearch
          autoFocus={false}
          value={textSearch}
          onSearch={handleSearchSpecialty}
          placeholder="Tìm cơ sở y tế"
          enableDebounce={true}
          isVisibleBack={true}
          statusFilter={true}
          onPressFilter={() => handleUpdateState('modalFilter', true)}
        />

        {isFirstLoading ? (
          <LoadingLottie />
        ) : (
          <FlatList
            data={benhViens}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.contentListHospital}
            showsVerticalScrollIndicator={false}
            initialNumToRender={10}
            maxToRenderPerBatch={10}
            windowSize={5}
            onRefresh={handleRefetchData}
            refreshing={isFetching && !isFetchingNextPage}
            onEndReached={() => {
              if (hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
              }
            }}
            onEndReachedThreshold={0.5}
          />
        )}
      </View>

      <ModalFilterAppointment
        onPressResult={handleSearchSpecialty}
        handleCloseModal={() => handleUpdateState('modalFilter', false)}
        status={stateComponent.modalFilter}
      />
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
});
