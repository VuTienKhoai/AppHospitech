import axiosClient from '../../services/axiosConfig';
import {IMethodResult} from '../../type/ApiResponse';

export const getAllMedicalHistory = (
  body: any,
): Promise<IMethodResult<any>> => {
  const url = `/MedicalHistory/ListMedicalHistory`;
  return axiosClient.post(url, body);
};
