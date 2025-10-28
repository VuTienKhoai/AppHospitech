import {useInfiniteQuery} from '@tanstack/react-query';
import {PAGE_SIZE} from '../../constants';
import {getAllDoctor} from './doctor.api';
import {useInfiniteScrollQuery} from '../../hook/query/useInfiniteScrollQuery';

// export const useSpecialtesInfinite = (
//   keyword?: string,
//   idHospital?: string,
// ) => {
//   const queryResult = useInfiniteQuery({
//     queryKey: ['querygetAllDoctor', idHospital, keyword],
//     queryFn: async ({pageParam = 1}) => {
//       const body = {
//         pageInfo: {
//           pageSize: PAGE_SIZE,
//           page: pageParam,
//         },
//         Keyword: keyword || '',
//         IdHospital: idHospital,
//       };
//       const res = await getAllDoctor(body);
//       return res;
//     },
//     initialPageParam: 1,
//     getNextPageParam: (lastPage, allPages) => {
//       const totalRecord = lastPage?.data?.totalRecord ?? 0;
//       const currentPage = allPages.length;
//       const totalPages = Math.ceil(totalRecord / PAGE_SIZE);
//       const hasMore = currentPage < totalPages;
//       return hasMore ? currentPage + 1 : undefined;
//     },
//     staleTime: 0,
//   });
//   const doctorList =
//     queryResult.data?.pages.flatMap(page => page?.data ?? []) ?? [];

//   // Lấy tổng số bản ghi (dùng để hiển thị)
//   const totalRecord = queryResult.data?.pages?.[0]?.data?.totalRecord ?? 0;

//   return {
//     ...queryResult,
//     doctorList,
//     totalRecord,
//   };
// };

export const queryGetAllDoctor = (
  keyword?: string,
  idHospital?: string,
  idSpecialty?: string,
) => {
  return useInfiniteScrollQuery(
    ['queryGetAllDoctor', idHospital, keyword], // queryKey
    getAllDoctor, // API function
    {
      Keyword: keyword || '',
      IdHospital: idHospital,
      idSpecialty: idSpecialty,
    },
  );
};
