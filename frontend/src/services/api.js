import axios from 'axios';

// Uses Vite dev proxy: /api -> http://localhost:5000
export const api = axios.create({
  baseURL: '/api',
  withCredentials: true // send cookie-based JWT
});

// Optional: attach interceptors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // could trigger global logout later
    }
    return Promise.reject(error);
  }
);
