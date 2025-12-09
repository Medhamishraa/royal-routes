// src/redux/store.js
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import contactReducer from './contactSlice';
import userReducer from './userSlice';
import hostReducer from './hostSlice'; // ✅ NEW

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';

import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web

// ✅ Persist only necessary slices
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['user', 'host'], // ⬅️ Added 'host' here
};

const rootReducer = combineReducers({
  user: userReducer,
  contact: contactReducer,
  host: hostReducer, // ✅ Added host reducer
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
