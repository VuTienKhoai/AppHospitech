import axiosClient, {axiosClientNoAuth} from '../../../services/axiosConfig';
import {IMethodResult} from '../../../type/ApiResponse';
import {stringifyQuery} from '../../../utils/StringHelper';
import {Ilogin} from './AuthType';

export const loginApi = (body: Ilogin): Promise<IMethodResult<any>> => {
  const url = `/Auth/Login`;
  return axiosClient.post(url, body);
};
export const resgiter = (body: any): Promise<IMethodResult<any>> => {
  const url = `/Auth/Register`;
  return axiosClientNoAuth.post(url, body);
};
export const activeResgiter = (body: any): Promise<IMethodResult<any>> => {
  const url = `/Auth/VerifyOTPRegister`;
  return axiosClientNoAuth.post(url, body);
};

export const verifyOtpForgotPassword = (
  body: any,
): Promise<IMethodResult<any>> => {
  const url = `/Auth/VerifyOtpForgotPassword`;
  return axiosClientNoAuth.post(url, body);
};
export const resendOTP = (body: any): Promise<IMethodResult<any>> => {
  const url = `/Auth/resend-otp`;
  return axiosClient.post(url, body);
};
export const ResendOtpForgotPassword = (
  params: any,
): Promise<IMethodResult<any>> => {
  const query = stringifyQuery(params);
  const url = `/Auth/ResendOtpForgotPassword?${query}`;
  return axiosClientNoAuth.post(url);
};
export const forgotPassword = (body: any): Promise<IMethodResult<any>> => {
  const url = `/Auth/ForgotPassword`;
  return axiosClientNoAuth.post(url, body);
};

export const SendOtpForgotPassword = (
  params: any,
): Promise<IMethodResult<any>> => {
  const query = stringifyQuery(params);
  const url = `/Auth/SendOtpForgotPassword?${query}`;
  return axiosClientNoAuth.post(url);
};
