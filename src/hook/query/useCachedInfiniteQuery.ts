import {useInfiniteQuery} from '@tanstack/react-query';
import {PAGE_SIZE} from '../../constants';
/**
 * Hook infinite query có caching, dùng chung cho kiểu IMethodResult<T>
 * @param {string[]} queryKey - key duy nhất cho react-query
 * @param {(body: any) => Promise<IMethodResult<T>>} fetchFn - hàm gọi API
 * @param {object} extraParams - các tham số truyền thêm vào body (keyword, idHospital, ...)
 */
export const useCachedInfiniteQuery = (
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

    // ✅ Phân trang: xác định trang tiếp theo
    getNextPageParam: (lastPage, allPages) => {
      const totalRecord = lastPage?.totalRecord ?? 0;
      const currentPage = allPages.length;
      const totalPages = Math.ceil(totalRecord / PAGE_SIZE);
      return currentPage < totalPages ? currentPage + 1 : undefined;
    },

    /**
     * ✅ Thêm caching:
     * - cacheTime: dữ liệu lưu trong cache bao lâu (ms) kể cả khi unmount
     * - staleTime: thời gian dữ liệu được xem là "fresh", không refetch lại
     */
    staleTime: 1000 * 60 * 3, // 3 phút không refetch lại nếu quay lại
    gcTime: 1000 * 60 * 10, // giữ cache trong 10 phút

    refetchOnMount: false, // không refetch mỗi khi mount lại
    refetchOnWindowFocus: false, // không refetch khi đổi tab
  });

  // ✅ Gộp danh sách data từ các trang
  const list = queryResult.data?.pages.flatMap(page => page?.data ?? []) ?? [];

  // ✅ Tổng số bản ghi
  const totalRecord = queryResult.data?.pages?.[0]?.totalRecord ?? 0;

  return {
    ...queryResult,
    list,
    totalRecord,
  };
};
