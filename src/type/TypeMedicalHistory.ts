import {TypeDoctor} from './typeDoctor';
import {IViewHospitalResponse} from './typeHospital';
import type {TypeUserResponse} from './TypeUser';

export interface TypeMedicalHistory {
  id: string;
  appointmentDate: string;
  createdDate: string;
  diagnosis: string;
  medication: string;
  doctorId: string;
  doctorInfo?: TypeDoctor | null;
  patientId?: string | null;
  price: number;
  userInfo?: TypeUserResponse | null;
  nameSpecialty?: string | null;
  hospitalInfo?: IViewHospitalResponse | null;
}
