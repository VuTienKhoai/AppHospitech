import {createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';
import {RootState} from '../store';
interface IAppState {
  token: string | null;
  role_id: string | null;
  tokenNotification: string | null;
}
const initialState: IAppState = {
  token: null,
  role_id: null,
  tokenNotification: null,
};
export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setTokenNotification: (state, action: PayloadAction<string>) => {
      state.tokenNotification = action.payload;
    },

    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    setAppState: (
      state,
      action: PayloadAction<{token: string; role_id: string}>,
    ) => {
      state.token = action.payload.token;
      state.role_id = action.payload.role_id;
    },
    setLogout: state => {
      return {
        ...initialState,
      };
    },
  },
});

export const {setToken, setLogout, setTokenNotification, setAppState} =
  appSlice.actions;
export const getTokenState = (state: RootState) =>
  state.persistedReducer.app.token;
export const getTokenNotification = (state: RootState) =>
  state.persistedReducer.app.tokenNotification;
export default appSlice.reducer;
