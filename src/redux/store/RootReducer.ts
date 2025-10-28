import {combineReducers} from 'redux';
import appReducer from '../slide/app.slice';
import userReducer from '../slide/user.slice';
import bookingSlice from '../slide/booking.slice';
const RootReducer = combineReducers({
  app: appReducer,
  user: userReducer,
  booking: bookingSlice,
});

export default RootReducer;

export type RootReducerType = ReturnType<typeof RootReducer>;
export type RootState = RootReducerType;
