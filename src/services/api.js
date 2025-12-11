import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 30000 // 30 seconds timeout
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('[API] Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    console.log(`[API] Response ${response.status} from ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('[API] Response error:', error);
    
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(new Error('Request timeout - server is taking too long'));
    }
    
    if (error.code === 'ERR_NETWORK') {
      return Promise.reject(new Error('Network error - cannot connect to server. Make sure backend is running on http://localhost:8000'));
    }
    
    const errorMessage = error.response?.data?.detail || error.message || 'An error occurred';
    return Promise.reject(new Error(errorMessage));
  }
);

export const api = {
  // Generate question paper
  generatePaper: async (formData) => {
    const response = await apiClient.post('/api/generate-paper', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  // Analyze question paper
  analyzePaper: async (formData) => {
    const response = await apiClient.post('/api/analyze-paper', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  // Get workflow status
  getStatus: async (threadId) => {
    const response = await apiClient.get(`/api/status/${threadId}`);
    return response.data;
  },

  // Get workflow result
  getResult: async (threadId) => {
    const response = await apiClient.get(`/api/result/${threadId}`);
    return response.data;
  },

  // Get checkpoints
  getCheckpoints: async (threadId) => {
    const response = await apiClient.get(`/api/checkpoints/${threadId}`);
    return response.data;
  },

  // Delete checkpoints
  deleteCheckpoints: async (threadId) => {
    const response = await apiClient.delete(`/api/checkpoints/${threadId}`);
    return response.data;
  }
};

export default api;