import { configureStore } from '@reduxjs/toolkit';
import productSlice from './productSlice';
import authSlice from './authSlice';
import weatherSlice from './weatherSlice';
import notificationSlice from './notificationSlice';
import userSlice from './userSlice'; // ✅ Added

export const store = configureStore({
  reducer: {
    products: productSlice,
    auth: authSlice,
    weather: weatherSlice,
    notifications: notificationSlice,
    user: userSlice, // ✅ Added
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
