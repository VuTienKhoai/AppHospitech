import axiosClient from '../../services/axiosConfig';
import {IMethodResult} from '../../type/ApiResponse';

export const getAllMessage = (body: any): Promise<IMethodResult<any>> => {
  const url = `/AI/ListGetMessage`;
  return axiosClient.post(url, body);
};

export const SendBotSpecialties = (body: any): Promise<IMethodResult<any>> => {
  const url = `/AI/Specialties`;
  return axiosClient.post(url, body);
};
