import {useInfiniteQuery} from '@tanstack/react-query';
import {PAGE_SIZE} from '../../constants';

/**
 * Hook infinite query dùng chung cho kiểu IMethodResult<T>
 * @param {string[]} queryKey - key duy nhất cho react-query
 * @param {(body: any) => Promise<IMethodResult<T>>} fetchFn - hàm gọi API
 * @param {object} extraParams - các tham số truyền thêm vào body (keyword, idHospital, ...)
 */
export const useInfiniteScrollQuery = (
  queryKey: any,
  fetchFn: any,
  extraParams = {},
) => {
  const queryResult = useInfiniteQuery({
    queryKey,
    queryFn: async ({pageParam = 1}) => {
      const body = {
        pageInfo: {
          pageSize: PAGE_SIZE,
          page: pageParam,
        },
        ...extraParams,
      };

      const res = await fetchFn(body);
      return res;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const totalRecord = lastPage?.totalRecord ?? 0;
      const currentPage = allPages.length;
      const totalPages = Math.ceil(totalRecord / PAGE_SIZE);
      return currentPage < totalPages ? currentPage + 1 : undefined;
    },
    staleTime: 0,
  });

  // Gộp danh sách data
  const list = queryResult.data?.pages.flatMap(page => page?.data ?? []) ?? [];

  // Tổng số bản ghi (dùng để hiển thị hoặc disable load more)
  const totalRecord = queryResult.data?.pages?.[0]?.totalRecord ?? 0;

  return {
    ...queryResult,
    list,
    totalRecord,
  };
};
