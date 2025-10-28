import {useCallback, useState} from 'react';
import {queryGetAllSchedulesAsync} from '../../../api/schedules/schedules.query';
import {AppointmentStatus} from '../../../constants';
import {
  CancelScheduleAsync,
  CheckInScheduleAsync,
} from '../../../api/schedules/schedules.api';
import ShowToastCustom from '../../../components/notification/ShowToast';
export const useMedicalReport = () => {
  const [focusScreen, setFocusScreen] = useState<string>(
    AppointmentStatus.BOOKED,
  );

  const [status, setStatus] = useState<string>(AppointmentStatus.BOOKED);
  const {
    list: schedulesList,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isFetching,
    refetch,
  } = queryGetAllSchedulesAsync(status);
  const [loading, setLoading] = useState(false);
  const handleFocusScreen = useCallback(
    (value: string) => {
      if (value === focusScreen) return;
      setStatus(value);
      setFocusScreen(value);
    },
    [focusScreen],
  );
  const handleCancelSchedules = useCallback((id: string) => {
    if (!id) return;
    setLoading(true);
    CancelScheduleAsync({schedulesId: id})
      .then(res => {
        ShowToastCustom({
          typeStatus: res?.success ? 'success' : 'info',
          text1: res?.message,
        });
        if (res?.success) refetch();
      })
      .catch(e => {
        console.log('Có lỗi xảy ra ', e);
        ShowToastCustom({typeStatus: 'error', text1: 'Có lỗi xảy ra'});
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleCheckIn = useCallback((id: string) => {
    if (!id) return;
    setLoading(true);
    CheckInScheduleAsync({schedulesId: id})
      .then(res => {
        ShowToastCustom({
          typeStatus: res?.success ? 'success' : 'info',
          text1: res?.message,
        });
        if (res?.success) refetch();
      })
      .catch(e => {
        console.log('Có lỗi xảy ra ', e);
        ShowToastCustom({typeStatus: 'error', text1: 'Có lỗi xảy ra'});
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
  return {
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
  };
};
