import axios from 'axios';
import { logout } from '../redux/actions/userActions';
import store from '../redux/store';

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use(
  (config) => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (userInfo?.token) {
      config.headers.Authorization = `Bearer ${userInfo.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle 401 Unauthorized
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // If we get a 401 and have user info, the token is likely expired
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      if (userInfo) {
        store.dispatch(logout());
        // Redirect to login with a message
        window.location.href = '/login?session=expired';
      }
    }
    return Promise.reject(error);
  }
);

export default api;