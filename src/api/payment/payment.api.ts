import axiosClient from '../../services/axiosConfig';
import {IMethodResult} from '../../type/ApiResponse';

export const CreatePayment = (body: any): Promise<IMethodResult<any>> => {
  const url = `/Payment/CreatePayment`;
  return axiosClient.post(url, body);
};
