import {FlatList, StyleSheet, View} from 'react-native';
import React, {useCallback, useState} from 'react';
import {HeaderBack, HeaderInputSearch} from '../../components';
import ReviewServices from '../../components/view/review/ReviewServices';
import {useNavigation, useRoute} from '@react-navigation/native';
import {LoadingLottie} from '../../components/loading';
import {theme} from '../../constants/Theme';
import {TEXT_COLORS_GRAY} from '../../constants/Color';
import EmptyStateMessage from '../../components/view/EmptyStateMessage';
import {useDispatch} from 'react-redux';
import {setDoctorId} from '../../redux/slide/booking.slice';
import {queryGetAllDoctor} from '../../api/doctor/doctor.query';

export default function ChooseDoctor() {
  const [textSearch, setTextSearch] = useState('');
  const route = useRoute();
  const dispatch = useDispatch();
  const navigation: any = useNavigation();

  const {idHospital, idSpecialty} = (route.params ?? {}) as Partial<{
    idHospital: string;
    idSpecialty: string;
  }>;

  // ✅ Gọi API bằng hook đã chuẩn hóa
  const {
    list: dataDoctor,
    refetch,
    isLoading,
    isFetching,
  } = queryGetAllDoctor(textSearch, idHospital, idSpecialty);

  const handleSearchDoctor = useCallback((value: string) => {
    setTextSearch(value);
  }, []);

  const handleNavigateBook = useCallback(
    (idDoctor: string, idHospital: string | null) => {
      if (!idDoctor || !idHospital) return;
      dispatch(setDoctorId(idDoctor));
      navigation.navigate('ScheduleAppointment', {
        idDoctor: idDoctor,
        idHospital: idHospital,
      });
    },
    [dispatch, navigation],
  );

  const renderItem = useCallback(
    ({item}: {item: any}) => {
      return (
        <ReviewServices
          title={item.name}
          address={item.address}
          onPressBook={() => handleNavigateBook(item.id, idHospital ?? null)}
          disibaleBtn={true}
        />
      );
    },
    [handleNavigateBook],
  );

  return (
    <View style={styles.containerAppointment}>
      <HeaderBack title="Chọn bác sĩ" />
      <View style={styles.contentAppointment}>
        <HeaderInputSearch
          autoFocus={false}
          value={textSearch}
          onSearch={handleSearchDoctor}
          placeholder="Tìm bác sĩ"
          enableDebounce={true}
          isVisibleBack={true}
        />
        {isLoading || isFetching ? (
          <LoadingLottie />
        ) : dataDoctor?.length === 0 ? (
          <EmptyStateMessage title="Không có bác sĩ nào" />
        ) : (
          <FlatList
            data={dataDoctor}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.contentListHospital}
            showsVerticalScrollIndicator={false}
            refreshing={isFetching}
            onRefresh={refetch}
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
});
