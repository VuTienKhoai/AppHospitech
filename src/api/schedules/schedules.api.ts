import axiosClient from '../../services/axiosConfig';
import {IMethodResult} from '../../type/ApiResponse';
import {stringifyQuery} from '../../utils/StringHelper';

export const GetAllAppointmentsAsync = (
  body: any,
): Promise<IMethodResult<any>> => {
  const url = `/Schedules/GetAllAppointmentsAsync`;
  return axiosClient.post(url, body);
};

export const GetAllSchedulesAsync = (
  body: any,
): Promise<IMethodResult<any>> => {
  const url = `/Schedules/GetAllSchedulesAsync`;
  return axiosClient.post(url, body);
};

export const CancelScheduleAsync = (
  params: any,
): Promise<IMethodResult<any>> => {
  const query = stringifyQuery(params);
  const url = `/Schedules/CancelScheduleAsync?${query}`;
  return axiosClient.post(url);
};

export const CheckInScheduleAsync = (
  params: any,
): Promise<IMethodResult<any>> => {
  const query = stringifyQuery(params);
  const url = `/Schedules/CheckInScheduleAsync?${query}`;

  return axiosClient.post(url);
};
