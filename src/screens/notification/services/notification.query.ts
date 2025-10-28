import {
  useInfiniteQuery,
  QueryFunctionContext,
  InfiniteData,
} from '@tanstack/react-query';
import {getAllNotification} from '../../../services/notification.api';

import {Pagination} from '../../../type/typePagenavigation';
import {BaseResponse} from '../../../type/typeResponse';
import {Notification} from '../../../type/typeNotification';

export interface NotificationApiResponse extends BaseResponse {
  data: Notification[];
  pagination: Pagination;
}

export const useInfiniteNotifications = (
  limit: number = 10,
  extraParams: Record<string, any> = {},
) => {
  return useInfiniteQuery<
    any, // ✅ TData - dữ liệu trả về là object chứa .pages[]
    Error,
    any, // ✅ mỗi trang sẽ có cấu trúc này
    [string, number, Record<string, any>], // ✅ queryKey
    number // ✅ pageParam
  >({
    queryKey: ['notifications', limit, extraParams],
    queryFn: ({
      pageParam,
    }: QueryFunctionContext<[string, number, Record<string, any>], number>) =>
      getAllNotification({
        page: pageParam,
        limit,
        ...extraParams,
      }).then((res: any) => res),
    getNextPageParam: (lastPage: any) => {
      const {page, total} = lastPage.pagination;
      return page < total ? page + 1 : undefined;
    },
    initialPageParam: 1,
  });
};
