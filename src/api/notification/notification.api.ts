import axiosClient from '../../services/axiosConfig';
import {IMethodResult} from '../../type/ApiResponse';

export const AddorUpdateTokenDevices = (
  body: any,
): Promise<IMethodResult<any>> => {
  const url = `/Notification/AddorUpdateTokenDevices`;
  return axiosClient.post(url, body);
};
