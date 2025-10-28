import {useQuery, UseQueryOptions, UseQueryResult} from '@tanstack/react-query';
import {getInfoUser} from './home.api';

export const QueryGetUserInfo = (idUser?: string): UseQueryResult<any, any> => {
  const queryKey = ['getUserInfo', idUser]; // nên truyền idUser vào key để cache riêng từng user

  const options: UseQueryOptions<any, any> = {
    queryKey,
    queryFn: () => getInfoUser(idUser!), // dùng non-null assertion vì đã check trong enabled
    enabled: !!idUser, // chỉ gọi khi idUser truthy (tồn tại và khác rỗng)
    staleTime: 3 * 60 * 1000,
  };

  return useQuery(options);
};
