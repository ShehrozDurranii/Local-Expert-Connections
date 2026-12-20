import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// A rejected token means the session is over. A failed login also returns 401, so skip that one.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLogin = error.config?.url?.endsWith('/login');
    if (error.response?.status === 401 && !isLogin && typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('buyer_id');
      window.location.replace('/login');
      // Never settle: the services would turn an error into sample data while the page unloads.
      return new Promise(() => {});
    }
    const data = error.response?.data;
    if (!error.response) {
      error.message = 'Cannot reach the server. Check your connection and try again.';
    } else if (error.response.status >= 500) {
      error.message = 'Something went wrong on our side. Please try again.';
    } else {
      error.message = data?.errors?.[0]?.message || data?.message || error.message;
    }
    return Promise.reject(error);
  }
);

export default api;
