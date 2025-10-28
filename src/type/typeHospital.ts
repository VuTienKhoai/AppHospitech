// types/benhVien.ts
import {BaseResponse} from './typeResponse';

export interface Rate {
  id: number | null;
  evaluatedID: number | null;
  userID: number | null;
  rates: number | null;
  review: string | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface IViewHospitalResponse {
  id: string;
  name?: string;
  email: string;
  gender?: string;
  birthOfDay?: string; // dùng string vì khi nhận từ API là dạng ISO date string
  phoneNumber: string;
  address?: string;
  avatar?: string;
  createdBy?: string;
  webUrl: string;
  created: string;
  isVerified?: boolean;
}
