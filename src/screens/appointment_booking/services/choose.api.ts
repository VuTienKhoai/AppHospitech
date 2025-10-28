import axiosClient from '../../../services/axiosConfig';
import {
  stringifyQuery,
  stringifyWithParamsKey,
} from '../../../utils/StringHelper';

export const getAllHospitalApi = (params: any) => {
  const query = stringifyQuery(params);
  console.log('🚀 ~ getAllHospitalApi ~ query:', query);
  const url = `/getAllBenhVien?${query}`;
  return axiosClient.get(url);
};

export const getAllSpecialtyByIdHospital = (params: string) => {
  const url = `/auth/chuyenkhoa/${params}`;
  return axiosClient.get(url);
};

export const getInfoSpecialty = (idChuyenKhoa: string) => {
  const url = `auth/getInfomationChuyenKhoa/${idChuyenKhoa}`;
  return axiosClient.get(url);
};

export const getAllDoctorByIdSpecialty = (params: string) => {
  const url = `/auth/getBacSiByChuyenKhoa/${params}`;
  return axiosClient.post(url);
};

export const getScheduleUser = (body: any, params: any) => {
  const url = `/auth/lichkham/${params}`;
  return axiosClient.post(url, body);
};

export const initiateBookingPayment = (body: any, params: any) => {
  const url = `auth/datlich/${params}`;
  return axiosClient.post(url, body);
};

export const createPaymentUrl = (body: any) => {
  const url = `auth/create_payment_url`;
  return axiosClient.post(url, body);
};

export const returnPaymentUrl = (params: any) => {
  const query = stringifyWithParamsKey(params);
  const url = `auth/vnpay_return?${query}`;
  return axiosClient.get(url);
};
