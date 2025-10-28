// /* eslint-disable import/extensions */
import {persistStore, persistReducer} from 'redux-persist';
import {configureStore} from '@reduxjs/toolkit';

// import PackageSliceReducer from '../slide/package.slice';
import {
  persistBookingConfig,
  persistConfig,
  persistUserConfig,
} from './PersistConfig';
import RootReducer from './RootReducer';

const persistedReducer = persistReducer(persistConfig, RootReducer);
const persistedUserReducer = persistReducer(persistUserConfig, RootReducer);
const persistBookingReducer = persistReducer(persistBookingConfig, RootReducer);
export const store = configureStore({
  reducer: {
    //persisted
    persistedReducer,
    persistedUserReducer,
    persistBookingReducer,
    //Reducer
    // PackageSliceReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
