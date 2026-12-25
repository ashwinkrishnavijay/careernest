import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, '') || '/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('careernest_token');
  if (token && config.headers) config.headers.Authorization = 'Bearer ' + token;
  return config;
}, (error) => Promise.reject(error));

api.interceptors.response.use((response) => {
  const body = response.data;
  if (!body || typeof body !== 'object' || body.success !== true || !('data' in body)) {
    return Promise.reject(new Error('CareerNest API returned an invalid response. Check the backend deployment.'));
  }
  return response;
}, (error) => {
  if (error.response && error.response.status === 401) {
    if (!error.config?.url?.includes('/auth/login') && !error.config?.url?.includes('/auth/register')) {
      localStorage.removeItem('careernest_token');
      localStorage.removeItem('careernest_user');
    }
  }
  return Promise.reject(error);
});

export default api;
