import {
  FlatList,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import React, {memo, useCallback} from 'react';
import HeaderTopHospital from './components/HeaderTopHospital';
import ItemTopHospital from './components/ItemTopHospital';
import {useTopHospital} from './hook/useTopHospital';
import {queryGetMostBookedHospital} from '../../api/hospital/hospital.query';

interface IDataHospitalTop {
  id: string;
  name: string;
  address: string;
  quantityStar: number;
  avatar: string;
}

const TopHospitals = () => {
  const {isLoading, data} = queryGetMostBookedHospital();
  const {handleShowAllHospital, handleDetailHospital} = useTopHospital();

  const renderItemHospital = useCallback(
    ({item}: {item: IDataHospitalTop}) => {
      return (
        <ItemTopHospital
          idHospital={item?.id}
          title={item?.name}
          address={item?.address}
          starQuantity={item?.quantityStar || 5}
          onPress={() => handleDetailHospital(item.id)}
          image={item.avatar}
        />
      );
    },
    [handleDetailHospital],
  );

  const keyExtractor = useCallback((item: IDataHospitalTop) => item.id, []);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007BFF" />
        <Text style={styles.loadingText}>Đang tải dữ liệu...</Text>
      </View>
    );
  }

  return (
    <View style={styles.containerTopHospital}>
      {data?.data?.length > 0 && (
        <HeaderTopHospital
          title="Cơ sở y tế"
          description="Đặt khám nhiều nhất"
          onPress={handleShowAllHospital}
        />
      )}
      <FlatList
        horizontal
        style={styles.listTopHospital}
        contentContainerStyle={styles.boxListHospitalTop}
        data={data?.data || []}
        keyExtractor={keyExtractor}
        renderItem={renderItemHospital}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default memo(TopHospitals);

const styles = StyleSheet.create({
  boxListHospitalTop: {
    flexDirection: 'row',
    gap: 10,
  },
  containerTopHospital: {
    flex: 1,
    paddingBottom: 30,
  },
  listTopHospital: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
  },
  loadingText: {
    marginTop: 8,
    color: '#555',
  },
});
