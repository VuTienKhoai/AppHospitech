export const REFRESH_ACTIVE = 'REFRESH_ACTIVE';
export const dontShowHeader = {headerShown: false};
export const ROLE = {
  ADMIN: 'R1',
  HOSPITAL: 'R2',
  DOCTOR: 'R3',
  USER: 'R4',
};
export const PAGE_SIZE = 8;
export const AppointmentStatus = {
  //Còn trống, có thể đặt lịch
  AVAILABLE: 'Available',
  //Đã được đặt lịch
  BOOKED: 'Booked',
  //Lịch hẹn đã hoàn thành
  COMPLETED: 'Completed',
  //Lịch hẹn bị hủy
  CANCELED: 'Canceled',
  //Đã check in chờ khám
  INPROGRESS: 'InProgress',
};
export type AppointmentStatusType =
  (typeof AppointmentStatus)[keyof typeof AppointmentStatus];
export const BookingType = {
  DOCTOR: 0,
  SPECIALTY: 1,
};
