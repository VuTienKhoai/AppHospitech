import {useQuery} from '@tanstack/react-query';
import {IMethodResult} from '../../type/ApiResponse';
import {GetAllAppointmentsAsync, GetAllSchedulesAsync} from './schedules.api';
import {useCachedInfiniteQuery} from '../../hook/query/useCachedInfiniteQuery';

export const queryGetAllAppointmentsAsync = (body: any) => {
  return useQuery<IMethodResult<any>>({
    queryKey: ['GetAllAppointmentsAsync', body],
    queryFn: () => GetAllAppointmentsAsync(body),
    staleTime: 0,
    gcTime: 0,
    enabled: false,
  });
};

export const queryGetAllSchedulesAsync = (status?: string) => {
  return useCachedInfiniteQuery(
    ['queryGetAllSchedulesAsync', status], // queryKey duy nhất
    GetAllSchedulesAsync, // API gọi dữ liệu
    {
      status: status,
    },
  );
};
