import axiosClient from '../../services/axiosConfig';
import {IMethodResult} from '../../type/ApiResponse';

export const GetAllSpecialtiesByIdHospital = (
  body: any,
): Promise<IMethodResult<any>> => {
  const url = `/Specialtes/GetAllSpecialtiesByIdHospital`;
  return axiosClient.post(url, body);
};
