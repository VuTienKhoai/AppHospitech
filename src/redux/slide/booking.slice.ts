import {createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';
import {RootState} from '../store';

export interface Ibooking {
  amount: string | null | undefined;
  backCode: string | null | undefined;
  id_user: string | null | undefined;
  appointmentId: any | null | undefined;
  id_doctor: string | null | undefined;
}

const initialState: Ibooking = {
  amount: '',
  backCode: '',
  id_user: '',
  appointmentId: '',
  id_doctor: undefined,
};

export const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setAmount: (state, action: PayloadAction<string | null | undefined>) => {
      state.amount = action.payload;
    },
    setBackCode: (state, action: PayloadAction<string | null | undefined>) => {
      state.backCode = action.payload;
    },
    setUserId: (state, action: PayloadAction<string | null | undefined>) => {
      state.id_user = action.payload;
    },
    setDoctorId: (state, action: PayloadAction<string | null | undefined>) => {
      state.id_doctor = action.payload;
    },
    setAppointmentId: (
      state,
      action: PayloadAction<any | null | undefined>,
    ) => {
      state.appointmentId = action.payload;
    },
    resetBooking: state => {
      state.amount = '';
      state.backCode = '';
      state.appointmentId = '';
    },
  },
});

// Actions
export const {
  setAmount,
  setBackCode,
  setUserId,
  setAppointmentId,
  setDoctorId,
  resetBooking,
} = bookingSlice.actions;

// Selectors
export const getSelectBooking = (state: RootState) =>
  state.persistedReducer.booking;

export default bookingSlice.reducer;
