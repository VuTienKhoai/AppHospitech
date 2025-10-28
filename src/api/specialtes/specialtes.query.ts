import {GetAllSpecialtiesByIdHospital} from './specialtes.api';
import {useInfiniteScrollQuery} from '../../hook/query/useInfiniteScrollQuery';

export const useSpecialtesInfinite = (
  keyword?: string,
  idHospital?: string,
) => {
  return useInfiniteScrollQuery(
    ['querySpecialtes', idHospital, keyword], // queryKey duy nhất
    GetAllSpecialtiesByIdHospital, // API gọi dữ liệu
    {
      Keyword: keyword || '',
      IdHospital: idHospital,
    },
  );
};
