import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  threads: {},
  currentThread: null,
  loading: false,
  error: null
};

const workflowSlice = createSlice({
  name: 'workflow',
  initialState,
  reducers: {
    setCurrentThread: (state, action) => {
      state.currentThread = action.payload;
    },
    
    addThread: (state, action) => {
      const { threadId, documentName, processType } = action.payload;
      state.threads[threadId] = {
        threadId,
        documentName,
        processType,
        status: 'processing',
        createdAt: new Date().toISOString(),
        result: null,
        error: null
      };
      state.currentThread = threadId;
    },
    
    updateThreadStatus: (state, action) => {
      const { threadId, status, hasError, errorMessage } = action.payload;
      if (state.threads[threadId]) {
        state.threads[threadId].status = status;
        state.threads[threadId].hasError = hasError;
        state.threads[threadId].errorMessage = errorMessage;
      }
    },
    
    updateThreadResult: (state, action) => {
      const { threadId, result } = action.payload;
      if (state.threads[threadId]) {
        state.threads[threadId].result = result;
        state.threads[threadId].status = result.status;
        state.threads[threadId].hasError = result.has_error;
        state.threads[threadId].error = result.error;
      }
    },
    
    deleteThread: (state, action) => {
      const threadId = action.payload;
      delete state.threads[threadId];
      if (state.currentThread === threadId) {
        state.currentThread = null;
      }
    },
    
    clearAllThreads: (state) => {
      state.threads = {};
      state.currentThread = null;
    },
    
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    setError: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const {
  setCurrentThread,
  addThread,
  updateThreadStatus,
  updateThreadResult,
  deleteThread,
  clearAllThreads,
  setLoading,
  setError
} = workflowSlice.actions;

export default workflowSlice.reducer;