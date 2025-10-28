import {useInfiniteQuery} from '@tanstack/react-query';
import {
  getAllDoctorByIdSpecialty,
  getAllHospitalApi,
  getAllSpecialtyByIdHospital,
} from './choose.api';
import {useQuery} from 'react-query';

const PAGE_SIZE = 5;

export const useBenhVienInfinite = () => {
  const queryResult = useInfiniteQuery<any, Error>({
    queryKey: ['benhVienList'],
    queryFn: ({pageParam = 1}) => getAllHospitalApi({page: pageParam}),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const totalCount = lastPage.data.count ?? 0;
      const currentPage = allPages.length;
      const hasMore = currentPage * PAGE_SIZE < totalCount;
      return hasMore ? currentPage + 1 : undefined;
    },
    staleTime: 0,
  });

  // Xử lý flatMap ở đây để trả ra data đã gộp sẵn
  const benhViens: any =
    queryResult.data?.pages.flatMap(page => page.data.rows) ?? [];

  return {
    ...queryResult,
    benhViens,
  };
};

interface QueryParams {
  idHospital: string;
}

export const queryGetAllSpecialtyByIdHospital = (idHospital: string) => {
  return useQuery<any>({
    queryKey: ['getAllSpecialtyByIdHospital', idHospital],
    queryFn: () => getAllSpecialtyByIdHospital(idHospital),
    staleTime: 0,
    cacheTime: 0,
    enabled: !!idHospital,
  });
};

export const queryGetAllDoctorByIdSpecialty = (idSpecialty: string) => {
  return useQuery<any>({
    queryKey: ['getAllDoctorByIdSpecialty', idSpecialty],
    queryFn: () => getAllDoctorByIdSpecialty(idSpecialty),
    staleTime: 0,
    cacheTime: 0,
    enabled: !!idSpecialty,
  });
};
