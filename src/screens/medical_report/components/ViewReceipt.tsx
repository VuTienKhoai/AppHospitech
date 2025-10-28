import {ActivityIndicator, Text, TouchableOpacity, View} from 'react-native';
import React, {memo, useCallback, useState} from 'react';
import {TEXT_PRIMARY} from '../../../constants/Color';
import Animated, {FadeInLeft} from 'react-native-reanimated';
import {ModalWaring, RowItem} from '../../../components';
import {stylesReceipt as styles} from '../styles/stylesViewReceipt';
import {formatDateIso} from '../../../utils/format';
import {SvgXml} from 'react-native-svg';
import {TypeSchedule} from '../../../type/typeSchedule';
import {formatTime} from '../../../utils/format/formatTime';
import {AppointmentStatus} from '../../../constants';
import {icon_success} from '../../../assets/svg/app/icon_success';
import {icon_cancel} from '../../../assets/svg/app/icon_cancel';
import ShowToastCustom from '../../../components/notification/ShowToast';
interface IViewReceipt {
  data?: TypeSchedule;
  onPressDetail?: () => void;
  onPressCheckIn?: (id: string) => void;
  onPressCancel?: (id: string) => void;
  isLoading?: boolean;
}
const ViewReceipt = (props: IViewReceipt) => {
  const {
    data,
    onPressDetail,
    onPressCheckIn,
    onPressCancel,
    isLoading = false,
  } = props;
  const [modalCancel, setModalCancel] = useState(false);
  const [typeAction, setTypeAction] = useState('');
  const formatStatus = useCallback(
    (status: string | undefined): {label: string; color: string} => {
      switch (status) {
        case AppointmentStatus.AVAILABLE:
          return {label: 'Chưa thanh toán', color: 'red'};
        case AppointmentStatus.COMPLETED:
          return {label: 'Đã khám', color: 'green'};
        case AppointmentStatus.CANCELED:
          return {label: 'Đã hủy', color: 'gray'};
        case AppointmentStatus.BOOKED:
          return {label: 'Đã đặt khám', color: 'green'};
        case AppointmentStatus.INPROGRESS:
          return {label: 'Đã sẵn sàng', color: '#3B82F6'};
        default:
          return {label: 'Không xác định', color: 'black'};
      }
    },
    [data],
  );

  const handleModalWarring = useCallback((type: 'checkIn' | 'cancel') => {
    if (!type) return;
    setTypeAction(type);
    setModalCancel(true);
  }, []);

  const handleOnDetail = useCallback(() => {
    if (!onPressCancel || !onPressCheckIn) return;
    switch (typeAction) {
      case 'checkIn':
        onPressCheckIn(data?.id || '');
        break;
      case 'cancel':
        onPressCancel(data?.id || '');
        break;
      default:
        ShowToastCustom({typeStatus: 'info', text1: 'Không có action xử lý'});
        break;
    }
    setModalCancel(false);
  }, [typeAction, data]);

  const statusInfo = formatStatus(data?.status);
  return (
    <Animated.View entering={FadeInLeft} style={styles.containerViewReceipt}>
      <View style={styles.headerViewReceipt}>
        <View style={styles.boxHeaderLeft}>
          <View style={styles.textHeaderTopLeft}>
            <Text style={styles.textIDCard}>Mã phiếu: </Text>
            <Text style={styles.textIdCardTopLeft} numberOfLines={1}>
              {data?.id || 'Không có id'}
            </Text>
          </View>
          <Text style={styles.nameHeaderTopLeft}>
            {data?.doctorInfo?.name || 'Không có tên'}
          </Text>
        </View>
      </View>
      <View style={styles.heightViewReceipt} />
      <View style={styles.contentViewRecipt}>
        <Text style={styles.titleContentViewRecipt}>
          {`${data?.hospitalInfo?.name} - ${data?.hospitalInfo?.address}`}
        </Text>
        <View style={styles.descriptionContentViewRecipt}>
          <RowItem
            title="Chuyên khoa:"
            description={
              data?.doctorInfo?.nameSpecialty || 'Không có chuyên khoa'
            }
          />
          {data?.appointmentDate && (
            <RowItem
              title="Ngày khám:"
              description={formatDateIso(data?.appointmentDate) || 'No Date'}
              colorDescription={TEXT_PRIMARY}
            />
          )}
          {data?.expectedStartTime && (
            <RowItem
              title="Thời gian dự kiến:"
              description={formatTime(data?.expectedStartTime || 'No time')}
              colorDescription={TEXT_PRIMARY}
            />
          )}

          <RowItem
            title="Trạng thái:"
            description={statusInfo?.label}
            colorDescription={statusInfo?.color}
          />
        </View>
      </View>
      {data?.status === AppointmentStatus.BOOKED && (
        <View style={styles.footerContainer}>
          {/* Nút Sẵn sàng */}
          <TouchableOpacity
            style={[
              styles.btnFooterViewReceipt,
              styles.btnLeft,
              isLoading && {opacity: 0.6},
            ]}
            onPress={() => !isLoading && handleModalWarring('checkIn')}
            disabled={isLoading}>
            {isLoading ? (
              <ActivityIndicator size="small" color="#2E7D32" />
            ) : (
              <>
                <Text style={[styles.textBtnFooter, {color: '#2E7D32'}]}>
                  Sẵn sàng
                </Text>
                <SvgXml xml={icon_success} width={24} height={24} />
              </>
            )}
          </TouchableOpacity>

          {/* Nút Hủy bỏ */}
          <TouchableOpacity
            style={[
              styles.btnFooterViewReceipt,
              styles.btnRight,
              isLoading && {opacity: 0.6},
            ]}
            onPress={() => !isLoading && handleModalWarring('cancel')}
            disabled={isLoading}>
            {isLoading ? (
              <ActivityIndicator size="small" color="#D32F2F" />
            ) : (
              <>
                <Text style={[styles.textBtnFooter, {color: '#D32F2F'}]}>
                  Hủy bỏ
                </Text>
                <SvgXml xml={icon_cancel} width={24} height={24} />
              </>
            )}
          </TouchableOpacity>
        </View>
      )}
      <ModalWaring
        title="Thông báo"
        message="Bạn có chắc chắn muốn thực hiện hành động này không?"
        onClose={() => setModalCancel(false)}
        onConfirm={handleOnDetail}
        isVisible={modalCancel}
      />
    </Animated.View>
  );
};

export default memo(ViewReceipt);
