import axios from "axios";
import { authStorage } from "../services/authStorage";
import { ROUTES } from "../utils/constants";
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});
apiClient.interceptors.request.use((config) => {
  const token = authStorage.getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      authStorage.clear();
      if (window.location.pathname !== ROUTES.login)
        window.location.assign(ROUTES.login);
    }
    return Promise.reject(error);
  },
);
