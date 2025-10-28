import {useInfiniteQuery, useQuery} from '@tanstack/react-query';
import {PAGE_SIZE} from '../../constants';
import {getAllHospital, GetMostBookedHospital} from './hospital.api';
import {IMethodResult} from '../../type/ApiResponse';

export const useBenhVienInfinite = (keyword?: string) => {
  const queryResult = useInfiniteQuery({
    queryKey: ['queryHospital', keyword],
    queryFn: async ({pageParam = 1}) => {
      const body = {
        pageInfo: {
          pageSize: PAGE_SIZE,
          page: pageParam,
        },
        Keyword: keyword || '',
      };
      const res = await getAllHospital(body);
      return res;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const totalRecord = lastPage?.data?.totalRecord ?? 0;
      const currentPage = allPages.length;
      const totalPages = Math.ceil(totalRecord / PAGE_SIZE);
      const hasMore = currentPage < totalPages;
      return hasMore ? currentPage + 1 : undefined;
    },
    staleTime: 0,
  });
  const benhViens =
    queryResult.data?.pages.flatMap(page => page?.data ?? []) ?? [];

  // Lấy tổng số bản ghi (dùng để hiển thị)
  const totalRecord = queryResult.data?.pages?.[0]?.data?.totalRecord ?? 0;

  return {
    ...queryResult,
    benhViens,
    totalRecord,
  };
};

export const queryGetMostBookedHospital = () => {
  return useQuery<IMethodResult<any>>({
    queryKey: ['queryGetMostBookedHospital'],
    queryFn: () => GetMostBookedHospital(),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
    enabled: true,
  });
};
