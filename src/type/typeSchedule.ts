import {TypeDoctor} from './typeDoctor';
import {IViewHospitalResponse} from './typeHospital';
import {TypeUserResponse} from './typeUser';

export interface TypeSchedule {
  id: string;
  doctorId: string;
  patientId?: string | null;
  price?: number | null;
  activateDay?: string | null; // ISO string: '2025-10-07T00:00:00'
  appointmentDate: string; // ISO string
  status: string;
  actualStartTime?: string | null; // 'HH:mm:ss'
  actualEndTime?: string | null;
  nameTimeSlot?: string | null;
  expectedStartTime: string; // 'HH:mm:ss'
  expectedEndTime: string; // 'HH:mm:ss'
  earlyArrivalMinutes: number;
  lateArrivalMinutes: number;
  lateReason?: string | null;
  userInfo?: TypeUserResponse | null;
  created: string; // ISO string
  doctorInfo?: TypeDoctor | null;
  hospitalInfo?: IViewHospitalResponse | null;
}
