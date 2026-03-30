import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { tokenSlice } from './Slices/Token';
import { userSlice } from './Slices/userSlice';

const rootReducer = combineReducers({
  token: tokenSlice.reducer,
  users: userSlice.reducer
});
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['token', 'users'],
};
const persistReducers = persistReducer(persistConfig, rootReducer);
export const store = configureStore({
  reducer: persistReducers,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
export const persistor = persistStore(store);
