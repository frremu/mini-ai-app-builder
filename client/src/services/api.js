import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const analyzeRequirements = async (description) => {
  try {
    const response = await api.post('/requirements/analyze', {
      description: description
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const generateUI = async (requirementId) => {
  try {
    const response = await api.post('/ui/generate', {
      requirementId: requirementId
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getRequirement = async (id) => {
  try {
    const response = await api.get(`/requirements/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getGeneratedUI = async (requirementId) => {
  try {
    const response = await api.get(`/ui/${requirementId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default api;
