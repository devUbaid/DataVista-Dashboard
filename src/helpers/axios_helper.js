import axios from "axios";

// API base URL
export const baseUrl =
  import.meta.env.MODE === "development"
    ? "/api"
    : "https://datavista-backend-08cn.onrender.com/api";

axios.defaults.baseURL = baseUrl;
axios.defaults.headers.post["Content-Type"] = "application/json";

// Interceptors.
axios.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error?.response?.data?.error ||
      error?.message ||
      "Request failed. Is the API running and the database seeded?";
    return Promise.reject(new Error(message));
  }
);

// Client.
class APIClient {
  get = (url, config = {}) => axios.get(url, config);
  create = (url, data) => axios.post(url, data);
  update = (url, data) => axios.put(url, data);
  delete = (url, config = {}) => axios.delete(url, config);
}

export const api = new APIClient();
