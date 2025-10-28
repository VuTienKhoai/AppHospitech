import {
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useCallback} from 'react';
import {Medical_reportTool} from './components';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import ViewReceipt from './components/ViewReceipt';
import {LoadingLottie} from '../../components/loading';
import {stylesMedicalReport as styles} from './styles/stylesMedicalReport';
import {useMedicalReport} from './hook/useMedical_report';
import {HeaderBack} from '../../components';
import {TypeSchedule} from '../../type/typeSchedule';
import {AppointmentStatusType} from '../../constants';

export default function MedicalReport() {
  const insets = useSafeAreaInsets();
  const {
    schedulesList,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isFetching,
    handleFocusScreen,
    refetch,
    focusScreen,
    handleCancelSchedules,
    handleCheckIn,
    loading,
  } = useMedicalReport();

  const renderItemBill = useCallback(
    ({item}: {item: TypeSchedule}) => {
      return (
        <ViewReceipt
          data={item}
          onPressCancel={handleCancelSchedules}
          onPressCheckIn={handleCheckIn}
          isLoading={loading}
        />
      );
    },
    [loading],
  );

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  return (
    <View style={[styles.containerProfileUser, {paddingBottom: insets.bottom}]}>
      <HeaderBack title="Danh Sách Phiếu Khám" visibleBack={true} />

      <View style={styles.contentProfileUser}>
        <Medical_reportTool
          handlefocusScreen={handleFocusScreen}
          nameScreen={focusScreen as AppointmentStatusType}
        />
      </View>
      {!isLoading ? (
        schedulesList?.length === 0 ? (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              paddingVertical: 40,
            }}>
            <Image
              source={require('../../assets/images/icon_services/icon_dat_lich.webp')}
              style={{width: 120, height: 120, resizeMode: 'cover'}}
            />
            <Text style={{color: '#666', fontSize: 16}}>
              Hiện không có lịch khám
            </Text>
          </View>
        ) : (
          <FlatList
            data={schedulesList}
            keyExtractor={item => item.id}
            renderItem={renderItemBill}
            initialNumToRender={10}
            maxToRenderPerBatch={10}
            windowSize={5}
            removeClippedSubviews
            contentContainerStyle={[
              styles.listBillUser,
              {flexGrow: schedulesList?.length === 0 ? 1 : undefined},
            ]}
            showsVerticalScrollIndicator={false}
            style={styles.contentListBillUser}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.2}
            refreshControl={
              <RefreshControl
                refreshing={isFetching && !isFetchingNextPage}
                onRefresh={handleRefresh}
              />
            }
            extraData={focusScreen}
          />
        )
      ) : (
        <View
          style={[
            StyleSheet.absoluteFillObject,
            {justifyContent: 'center', alignItems: 'center'},
          ]}>
          <LoadingLottie />
        </View>
      )}
    </View>
  );
}
