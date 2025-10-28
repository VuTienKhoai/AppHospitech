import {useInfiniteScrollQuery} from '../../hook/query/useInfiniteScrollQuery';
import {getAllMedicalHistory} from './medicalHistory.api';

export const useMedicalHistoryInfinite = (
  keyword?: string,
  doctorId?: null | string,
) => {
  return useInfiniteScrollQuery(
    ['querygetAllMedicalHistory', doctorId, keyword], // queryKey duy nhất
    getAllMedicalHistory, // API gọi dữ liệu
    {
      Keyword: keyword || '',
      doctorId: doctorId,
    },
  );
};
