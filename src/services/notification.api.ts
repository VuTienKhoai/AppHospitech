import {stringifyQuery} from '../utils/StringHelper';
import axiosClient, {axiosClientNoAuth} from './axiosConfig';

export const SaveToken = (body: any) => {
  const url = `/notification/save-token`;
  return axiosClientNoAuth.post(url, body);
};

export const UpdateToken = (body: any) => {
  const url = `/notification/update-token`;
  return axiosClient.post(url, body);
};

export const getAllNotification = (params: any) => {
  const query = stringifyQuery(params);
  const url = `/notification/info?${query}`;

  return axiosClient.get(url);
};

export const readAllNotification = () => {
  const url = `/notification/read-all-notification`;
  return axiosClient.post(url);
};
