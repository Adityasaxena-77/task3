import { configureStore } from '@reduxjs/toolkit';
import priceReducer from '../features/prices/priceSlice';
import alertReducer from '../features/alerts/alertSlice';

const store = configureStore({
  reducer: {
    prices: priceReducer,
    alerts: alertReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
