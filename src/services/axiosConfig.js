import axios from 'axios';
import { logout } from '../redux/slices/authSlice';

// Create axios instance with base URL
const axiosInstance = axios.create({
  baseURL: 'https://learn-gauge.onrender.com/apis'
});

let store;

export const injectStore = (_store) => {
  store = _store;
};

// Add response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check if error response contains "Verify token failed!"
    if (error.response?.data?.detail === "Verify token failed!" && store) {
      // Dispatch logout action
      store.dispatch(logout());
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;