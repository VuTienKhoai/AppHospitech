import axiosClient from '../../../services/axiosConfig';
export const getInfoUser = (idUser?: string) => {
  const url = `/getCurentUser/${idUser}`;
  return axiosClient.get(url);
};
