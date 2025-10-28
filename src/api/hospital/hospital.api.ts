import axiosClient from '../../services/axiosConfig';
import {IMethodResult} from '../../type/ApiResponse';
import {stringifyQuery} from '../../utils/StringHelper';

export const getAllHospital = (body: any): Promise<IMethodResult<any>> => {
  const url = `/User/GetAllHospital`;
  return axiosClient.post(url, body);
};

export const getDetailHospital = (params: any): Promise<IMethodResult<any>> => {
  const query = stringifyQuery(params);
  const url = `/User/GetDetailHospital${query}`;
  return axiosClient.post(url);
};
export const GetMostBookedHospital = (): Promise<IMethodResult<any>> => {
  const url = `/User/GetMostBookedHospital`;
  return axiosClient.post(url);
};
