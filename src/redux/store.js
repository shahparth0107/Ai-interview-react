import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import localforage from 'localforage';
import { candidateReducer } from './slices/candidateSlice';

const rootReducer = combineReducers({
  candidates: candidateReducer,
});

const persistConfig = {
  key: 'ai-interview-assistant',
  storage: localforage,     // IndexedDB (more robust than localStorage)
  version: 1,
  blacklist: [],            // or whitelist: ['candidates']
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
});
export const persistor = persistStore(store);
