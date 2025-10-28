import axiosClient from '../../services/axiosConfig';
import {IMethodResult} from '../../type/ApiResponse';

export const getAllDoctor = (body: any): Promise<IMethodResult<any>> => {
  const url = `/User/GetAllDoctor`;
  return axiosClient.post(url, body);
};
