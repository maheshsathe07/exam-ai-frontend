import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import workflowReducer from './slices/workflowSlice';
import uiReducer from './slices/uiSlice';

const workflowPersistConfig = {
  key: 'workflow',
  storage,
  whitelist: ['threads', 'currentThread']
};

const persistedWorkflowReducer = persistReducer(workflowPersistConfig, workflowReducer);

export const store = configureStore({
  reducer: {
    workflow: persistedWorkflowReducer,
    ui: uiReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE']
      }
    })
});

export const persistor = persistStore(store);