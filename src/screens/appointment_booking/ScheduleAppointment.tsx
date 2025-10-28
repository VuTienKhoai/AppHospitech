import {Dimensions, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/native';
import {getUserInfoState} from '../../redux/slide/user.slice';
import {HeaderBack, ModalWaring} from '../../components';
import DateTimePicker from '@react-native-community/datetimepicker';
import ButtonAction from '../../components/button/ButtonAction';
import {icon_calendar} from '../../assets/svg/home/icon_calendar';
import {SvgXml} from 'react-native-svg';
import Animated, {BounceIn, BounceOut, FadeIn} from 'react-native-reanimated';
import {formatDateIso} from '../../utils/format';
import ItemTimeSlot from '../home/components/ItemTimeSlot';
import {TypeSchedule} from '../../type/typeSchedule';
import {theme} from '../../constants/Theme';
import {TEXT_PRIMARY} from '../../constants/Color';
import {queryGetAllAppointmentsAsync} from '../../api/schedules/schedules.query';
import {AppointmentStatus, BookingType} from '../../constants';
import {formatTime} from '../../utils/format/formatTime';
import AnimatedButtonAction from './components/AnimatedButtonAction';
import {CreatePayment} from '../../api/payment/payment.api';
import ShowToastCustom from '../../components/notification/ShowToast';
const {width} = Dimensions.get('screen');
const ITEM_MARGIN = 8;
const NUM_COLUMNS = 3;
const ITEM_WIDTH = (width - ITEM_MARGIN * (NUM_COLUMNS + 1)) / NUM_COLUMNS;
export default function ScheduleAppointment() {
  const [stateSchedule, setStateSchedule] = useState({
    date: new Date(),
    showDateTime: false,
  });
  const user = useSelector(getUserInfoState);
  const route = useRoute();
  const {idDoctor = '', idHospital = ''} = (route.params ?? {}) as Partial<{
    idDoctor: string;
    idHospital: string;
  }>;
  const {data, refetch} = queryGetAllAppointmentsAsync({
    PageInfo: {
      page: 1,
      pageSize: 20,
    },
    IdDoctor: idDoctor,
    AppointmentDate: stateSchedule?.date,
    Status: AppointmentStatus.AVAILABLE,
  });
  // Group theo name
  const groupByName = useCallback((arr?: TypeSchedule[]) => {
    if (!arr || arr.length === 0) return {};

    return arr.reduce((acc, item) => {
      const key = item.nameTimeSlot || 'Khung giờ khác';
      if (!acc[key]) acc[key] = [];
      acc[key].push(item);
      return acc;
    }, {} as Record<string, TypeSchedule[]>);
  }, []);

  const grouped = useMemo(() => groupByName(data?.data), [data, groupByName]);
  const [modalBooking, setModalBooking] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const [selectedCalendar, setSelectedCalendar] = useState<TypeSchedule>();
  const navigation: any = useNavigation();
  const handleConfirm = useCallback(async () => {
    if (!selectedCalendar) return;

    try {
      const body = {
        ScheduleId: selectedCalendar.id,
        BookingType: BookingType.SPECIALTY,
      };
      const res = await CreatePayment(body);

      if (res?.success) {
        // Mở WebView VNPay
        navigation.navigate('CheckoutScreen', {
          url: res?.data,
        });
      } else {
        ShowToastCustom({
          text1: 'Không tạo được link thanh toán',
          typeStatus: 'error',
        });
      }
    } catch (error) {
      console.error('Lỗi thanh toán:', error);
      ShowToastCustom({
        text1: 'Có lỗi khi tạo thanh toán',
        typeStatus: 'error',
      });
    }
  }, [selectedCalendar, navigation]);

  const handleOnChangeDatetime = useCallback(
    (event: any, scheduleDate: any) => {
      const currentDate = scheduleDate || stateSchedule.date;
      setStateSchedule(prev => ({
        ...prev,
        showDateTime: false,
        date: currentDate,
      }));
      if (scheduleDate) {
        setSelectedCalendar(undefined);
        setTimeout(() => {
          refetch();
        }, 200);
      }
    },
    [stateSchedule, idDoctor],
  );

  const handleShowDatetime = useCallback(() => {
    setStateSchedule(prev => ({
      ...prev,
      showDateTime: true,
    }));
  }, []);

  const hadnleUpdateSelected = useCallback((item: TypeSchedule) => {
    setSelectedCalendar(item);
  }, []);

  const handleNavigationPayment = useCallback((url: string) => {
    if (!url) {
      console.error('Không lấy được url payment');
      return;
    }
    navigation.navigate('CheckoutScreen', {url});
  }, []);

  const handleNavigatePaymentReturn = useCallback(
    (url: string) => {
      if (!url) {
        console.log('Không lấy được chuỗi url return!!!');
        return;
      }
      navigation.navigate('PaymentReturn', {url});
    },
    [navigation],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGuide(false);
      handleShowDatetime(); // Mở modal sau khi overlay biến mất
    }, 2000);
    return () => clearTimeout(timer);
  }, [handleShowDatetime]);
  return (
    <View style={styles.containerScheduleAppointment}>
      <HeaderBack title="Chọn lịch đặt khám" />
      <View style={styles.contentSchedule}>
        <View style={styles.boxBtnSchedule}>
          <ButtonAction
            title={formatDateIso(stateSchedule.date) || 'Chọn ngày'}
            style={{width: width - 18}}
            iconRight={<SvgXml xml={icon_calendar} />}
            onPress={handleShowDatetime}
          />
        </View>
        <View style={styles.boxCalendarAppointment}>
          {data && Object.keys(grouped).length > 0 ? (
            <>
              <Animated.View entering={FadeIn}>
                <Text style={styles.titleAppointment}>
                  {selectedCalendar
                    ? 'Bấm nút đặt lịch khám để hoàn thành'
                    : 'Hãy chọn lịch khám của bạn'}
                </Text>
              </Animated.View>

              {Object.entries(grouped).map(([nameGroup, schedules]) => (
                <View key={nameGroup} style={{marginTop: 15}}>
                  {/* Tiêu đề nhóm (Ca sáng, Ca chiều, ...) */}
                  <Text
                    style={{
                      ...theme.fontConfig.Default.Title,
                      color: TEXT_PRIMARY,
                      fontSize: 17,
                      marginBottom: 8,
                    }}>
                    {nameGroup}
                  </Text>

                  {/* Danh sách slot trong nhóm */}
                  <View style={styles.listTimeSlot}>
                    {(schedules as TypeSchedule[]).map(item => (
                      <ItemTimeSlot
                        key={item.id}
                        timeSlot={`${formatTime(
                          item.expectedStartTime,
                        )} - ${formatTime(item.expectedEndTime)}`}
                        status={selectedCalendar?.id === item.id}
                        onPress={() => hadnleUpdateSelected(item)}
                        width={ITEM_WIDTH}
                      />
                    ))}
                  </View>
                </View>
              ))}
            </>
          ) : (
            <View>
              <Text style={styles.titleAppointment}>
                Ngày {formatDateIso(stateSchedule.date)} không có lịch khám
              </Text>
            </View>
          )}
        </View>
      </View>
      {stateSchedule.showDateTime && (
        <DateTimePicker
          value={stateSchedule.date}
          mode="date"
          display="default"
          minimumDate={new Date()}
          maximumDate={new Date(2030, 11, 31)}
          onChange={handleOnChangeDatetime}
        />
      )}
      {stateSchedule.date && selectedCalendar && (
        <Animated.View
          entering={FadeIn}
          exiting={BounceOut}
          style={[styles.boxSelected]}>
          <AnimatedButtonAction onPress={() => setModalBooking(true)} />
        </Animated.View>
      )}

      {showGuide && (
        <Animated.View
          entering={FadeIn}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.45)',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 10,
          }}>
          <Animated.View
            entering={BounceIn}
            style={{
              backgroundColor: '#fff',
              paddingVertical: 25,
              paddingHorizontal: 30,
              borderRadius: 20,
              shadowColor: '#000',
              shadowOffset: {width: 0, height: 4},
              shadowOpacity: 0.3,
              shadowRadius: 6,
              elevation: 8,
              alignItems: 'center',
            }}>
            {/* Icon */}
            <View
              style={{
                backgroundColor: '#17A6AE20', // màu nền nhạt của màu chủ đạo
                padding: 18,
                borderRadius: 50,
                marginBottom: 12,
              }}>
              <SvgXml
                xml={icon_calendar}
                width={38}
                height={38}
                color={'#17A6AE'}
              />
            </View>

            {/* Tiêu đề */}
            <Text
              style={{
                fontSize: 18,
                fontWeight: '700',
                color: '#17A6AE',
                marginBottom: 6,
                textAlign: 'center',
              }}>
              Hãy chọn ngày khám của bạn nhé
            </Text>

            {/* Dòng phụ */}
            <Text
              style={{
                fontSize: 15,
                color: '#555',
                textAlign: 'center',
                lineHeight: 22,
              }}>
              Chọn ngày phù hợp để xem các khung giờ trống 🩺
            </Text>
          </Animated.View>
        </Animated.View>
      )}

      <ModalWaring
        title="Thông báo"
        isVisible={modalBooking}
        message="Xác nhận lịch khám"
        onConfirm={handleConfirm}
        onClose={() => setModalBooking(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  containerScheduleAppointment: {
    flex: 1,
  },
  contentSchedule: {
    flex: 1,
  },
  boxBtnSchedule: {
    paddingTop: '10%',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  boxSelected: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  listTimeSlot: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  boxCalendarAppointment: {
    paddingHorizontal: 14,
    paddingTop: 15,
  },
  titleAppointment: {
    ...theme.fontConfig.Default.Title,
    color: TEXT_PRIMARY,
    fontSize: 18,
  },
});
