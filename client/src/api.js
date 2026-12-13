import axios from "axios";
// BUG FIX SV-014: Environment-configurable API host; defaults to same-origin /api.
const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || "/api" });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("taskflow_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export default api;
