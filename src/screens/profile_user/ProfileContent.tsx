import React, {memo, useState, useCallback, useRef, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  Animated,
  Image,
} from 'react-native';
import {useMedicalHistoryInfinite} from '../../api/medical-history/medicalHistory.query';
import {formatPrice} from './../../utils/format/FormatPrice';
const image =
  'https://cdn.nhathuoclongchau.com.vn/unsafe/800x0/https://cms-prod.s3-sgn09.fptcloud.com/bac_si_chuyen_khoa_ii_la_gi_trinh_do_chuyen_mon_va_vai_tro_4_46e4db9723.png';
const ProfileContent = () => {
  const [stateMedical, setStateMedical] = useState({
    keyword: '',
    idDoctor: null,
  });

  const {
    list: medicalHistoryList,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isFetching,
    refetch,
  } = useMedicalHistoryInfinite(stateMedical.keyword, stateMedical.idDoctor);

  // Animation fade-in
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [medicalHistoryList]);

  const renderItem = useCallback(({item}: any) => {
    return (
      <Animated.View
        style={[
          styles.card,
          {
            opacity: fadeAnim,
            transform: [
              {
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              },
            ],
          },
        ]}>
        <View style={styles.header}>
          <Image
            source={
              item.doctorInfo?.avatar
                ? {uri: item.doctorInfo?.avatar}
                : {uri: image}
            }
            style={styles.avatar}
          />
          <View style={{flex: 1, marginLeft: 10}}>
            <Text style={styles.doctorName}>{item.doctorInfo?.name}</Text>
            <Text style={styles.specialty}>
              {item.doctorInfo?.nameSpecialty}
            </Text>
          </View>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
        </View>

        <View style={styles.body}>
          <Text style={styles.info}>
            🏥 <Text style={styles.bold}>{item.hospitalInfo?.name}</Text>
          </Text>
          <Text style={styles.info}>
            📍 {item.hospitalInfo?.address || '—'}
          </Text>
          <Text style={styles.info}>
            📅 Ngày khám:{' '}
            {item.appointmentDate
              ? new Date(item.appointmentDate).toLocaleDateString('vi-VN')
              : '—'}
          </Text>
          <Text style={styles.info}>💬 Kết luận: {item.diagnosis || '—'}</Text>
          <Text style={styles.info}>💊 Thuốc: {item.medication || '—'}</Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            👤 {item.userInfo?.name} | {item.userInfo?.phoneNumber}
          </Text>
        </View>
      </Animated.View>
    );
  }, []);

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage]);

  if (isLoading && !medicalHistoryList?.length) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1890ff" />
        <Text style={{marginTop: 10}}>Đang tải dữ liệu...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={medicalHistoryList}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.Id || index}`}
        onEndReached={loadMore}
        onEndReachedThreshold={0.3}
        refreshControl={
          <RefreshControl refreshing={isFetching} onRefresh={refetch} />
        }
        ListFooterComponent={
          isFetchingNextPage ? (
            <ActivityIndicator style={{marginVertical: 10}} color="#1890ff" />
          ) : null
        }
      />
    </View>
  );
};

export default memo(ProfileContent);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f7',
    padding: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 2},
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#e6f7ff',
  },
  doctorName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  specialty: {
    fontSize: 13,
    color: '#777',
  },
  price: {
    fontWeight: '700',
    fontSize: 15,
    color: '#1890ff',
  },
  body: {
    marginTop: 6,
  },
  info: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  bold: {
    fontWeight: '600',
    color: '#333',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    marginTop: 8,
    paddingTop: 6,
  },
  footerText: {
    fontSize: 13,
    color: '#777',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 60,
    color: '#999',
    fontSize: 15,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
