import axios from 'axios';
const BASE_URL = import.meta.env.VITE_API_URL;

const API = axios.create({
  baseURL: BASE_URL,
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    // Set Authorization header
    if (token) {
      if (!config.headers) {
        config.headers = new Headers() as any; // temporary cast
      }
      // Use Axios recommended way
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    // Only set JSON if not sending FormData
    if (!(config.data instanceof FormData)) {
      if (!config.headers) new Headers() as any;
      config.headers['Content-Type'] = 'application/json';
    } else {
      // Let Axios handle multipart automatically
      if (config.headers && 'Content-Type' in config.headers) {
        delete config.headers['Content-Type'];
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

API.interceptors.response.use(
  res => res,
  async error => {
    if (error.response?.status === 401) {
      try {
        await fetch(`${BASE_URL}/auth/refresh`, {
          method: "POST",
          credentials: "include",
        });

        return API(error.config); // retry original request
      } catch {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);


export default API;
