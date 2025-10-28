/* eslint-disable import/extensions */
import axios, {AxiosError, AxiosRequestConfig, AxiosResponse} from 'axios';
import createAuthRefreshInterceptor from 'axios-auth-refresh';
//redux

//constants

import {store} from '../redux/store';
import {setLogout, setToken} from '../redux/slide/app.slice';
import {APP_URL} from '../constants/Url';

// export interface IOriginRequest extends AxiosRequestConfig {
//   _retry: boolean;
// }

export interface IResponse<T> {
  code: string;
  data: T;
  message: string;
}

const handleRequest = (config: AxiosRequestConfig): AxiosRequestConfig => {
  //check token
  const storeState = store.getState();
  const access_token = storeState?.persistedReducer.app.token;
  if (access_token && config.headers) {
    config.headers['Authorization'] = `Bearer ${access_token}`;
  }

  // Để axios tự throw lỗi nếu ngoài 200–299
  config.validateStatus = (status: number) => {
    return status >= 200 && status < 300;
  };

  return config;
};

const handleRequestError = (error: AxiosError): Promise<AxiosError> => {
  return Promise.reject(error);
};

const handleResponse = (response: AxiosResponse) => {
  return response.data;
};

const handleResponseError = async (error: AxiosError<IResponse<any>>) => {
  //xử lý khi token hết hạn
  console.log(error);

  if (error.response?.status === 401) {
    // console.log('Lỗi xác thực');
    store.dispatch(setLogout());
    return Promise.reject(error);
  }

  //show message error
  if (error.response?.status !== 404) {
    // xử lý hoặc thống báo khi có lỗi
  }

  return Promise.reject(error.response?.data);
};

const axiosClient = axios.create({
  baseURL: APP_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
const axiosClientNoAuth = axios.create({
  baseURL: APP_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const axiosClientFile = axios.create({
  baseURL: APP_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
});

// Kích hoạt refresh token interceptor

axiosClient.interceptors.request.use(handleRequest as any, handleRequestError);
axiosClient.interceptors.response.use(handleResponse, handleResponseError);
axiosClientFile.interceptors.request.use(
  handleRequest as any,
  handleRequestError,
);
axiosClientFile.interceptors.response.use(handleResponse, handleResponseError);
axiosClientNoAuth.interceptors.response.use(
  handleResponse,
  handleResponseError,
);
export {axiosClient, axiosClientFile, axiosClientNoAuth};
export default axiosClient;
