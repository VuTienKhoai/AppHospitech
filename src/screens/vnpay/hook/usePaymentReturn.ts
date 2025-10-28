import {useCallback, useEffect, useState} from 'react';
import ShowToastCustom from '../../../components/notification/ShowToast';
import {paymentHubConnection} from '../../../utils/PaymentSocket';
import {IPaymentReturn} from '../../../type/typePayment';

export const usePaymentReturn = (data: IPaymentReturn) => {
  const [status, setStatus] = useState<'success' | 'error' | 'pending'>(
    'pending',
  );
  const [message, setMessage] = useState<string>('Đang xử lý giao dịch...');

  const postPaymentReturn = useCallback(async () => {
    try {
      handleSwitchPaymentReturn(data?.status || '');
    } catch (e) {
      setStatus('error');
      setMessage('Đã có lỗi xảy ra khi xác nhận giao dịch.');
      console.error('Có lỗi xảy ra', e);
    }
  }, [data]);

  const handleSwitchPaymentReturn = useCallback(async (code: string) => {
    if (!code) return;

    try {
      switch (code) {
        case '00':
          ShowToastCustom({
            text1: 'Đặt lịch khám thành công!',
            typeStatus: 'success',
          });
          setStatus('success');
          setMessage('Đặt lịch khám thành công!');
          break;

        case '07':
          setStatus('error');
          setMessage('Giao dịch bị nghi ngờ gian lận');
          break;

        case '09':
          setStatus('error');
          setMessage('Tài khoản chưa đăng ký InternetBanking');
          break;

        case '10':
          setStatus('error');
          setMessage('Sai thông tin thẻ quá 3 lần');
          break;

        case '11':
          setStatus('error');
          setMessage('Hết hạn chờ thanh toán');
          break;

        case '12':
          setStatus('error');
          setMessage('Tài khoản bị khóa');
          break;

        case '24':
          setStatus('error');
          setMessage('Khách hàng đã hủy giao dịch');
          break;

        default:
          setStatus('error');
          setMessage('Giao dịch thất bại');
          break;
      }
    } catch (error) {
      setStatus('error');
      setMessage('Có lỗi xảy ra khi xử lý giao dịch');
    }
  }, []);

  useEffect(() => {
    postPaymentReturn();
    // 🧹 Khi rời khỏi màn hình hoặc mount lần đầu → tắt SignalR
    return () => {
      if (paymentHubConnection.state === 'Connected') {
        paymentHubConnection
          .stop()
          .then(() =>
            console.log('🔌 SignalR disconnected after payment return'),
          )
          .catch(err => console.log('⚠️ Error disconnecting SignalR', err));
      }
    };
  }, [data]);
  return {status, message};
};
