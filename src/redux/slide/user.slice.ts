import {createSlice} from '@reduxjs/toolkit';
import {RootState} from '../store';
import {TypeUserResponse} from '../../type/typeUser';

const initialState: TypeUserResponse = {
  id: '',
  name: '',
  email: '',
  address: '',
  birthOfDay: '',
  phoneNumber: '',
  avatar: '',
  role: '',
  token: '',
  isDelete: false,
  modifiedBy: '',
  created: '',
  modified: '',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserState: (state, action) => {
      return {...state, ...action.payload}; // ✅ Cập nhật đúng
    },
    resetUserState: () => initialState, // ✅ reset về trạng thái ban đầu
    // Chỉ cập nhật email
    setEmail: (state, action) => {
      state.email = action.payload;
    },
  },
});

export const {setUserState, resetUserState, setEmail} = userSlice.actions;

export const getUserInfoState = (state: RootState) =>
  state.persistedUserReducer.user;
export const getUserPhoneNumber = (state: RootState) =>
  state.persistedUserReducer.user.email;
export default userSlice.reducer;
