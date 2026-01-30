import axios from "axios";
import { env } from "@/config/env";
import { parseApiError } from "@/utils/errorHandler";

const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 60000,
});

apiClient.interceptors.request.use((config) => {
  const apiKey = import.meta.env.VITE_API_KEY;
  if (apiKey && apiKey !== "your_api_key") {
    config.headers["X-API-KEY"] = apiKey;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = parseApiError(error);
    return Promise.reject(new Error(message));
  }
);

export { apiClient };
