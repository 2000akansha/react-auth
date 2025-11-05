import axios from "axios";
import CryptoJS from "crypto-js";
import { store } from "../redux/store";
import { showSingleSessionModal } from "../components/ShowSingleSessionModal";
import toast from "react-hot-toast";

const BASE_URL = import.meta.env.VITE_BASE_URL;
const SECRET_KEY = import.meta.env.VITE_HMAC_SECRET_KEY;

const apiClient = axios.create({
  baseURL: `${BASE_URL}/api/auth/`,
  withCredentials: true,
});

// ✅ Helper to convert FormData to string for signing
const formDataToString = (formData) => {
  const sortedEntries = [...formData.entries()]
    .map(([key, value]) =>
      value instanceof File ? `${key}=${value.name}` : `${key}=${value}`
    )
    .sort((a, b) => a.localeCompare(b))
    .join("&");
  return sortedEntries;
};

// ✅ Request Interceptor
apiClient.interceptors.request.use(
  async (config) => {
    // Attach JWT token if available
    if (!config.headers["skipAuth"]) {
      const state = store.getState();
      const token = state.userDetailsSlice.details.accessToken;
      if (token) {
        config.headers["Authorization"] = `Bearer ${token}`;
      }
    } else {
      delete config.headers["skipAuth"];
    }

    // HMAC Signature for payload
    let payloadString;
    if (config.data instanceof FormData) {
      payloadString = formDataToString(config.data);
    } else {
      payloadString = JSON.stringify(config.data || {});
    }

    if (!payloadString || payloadString === "{}" || payloadString === "null") {
      payloadString = "";
    }

    const hash = CryptoJS.HmacSHA256(payloadString, SECRET_KEY).toString();
    config.headers["X-Signature"] = hash;

    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Response Interceptor
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle single session violation
    if (
      error.response?.status === 401 &&
      error.response?.data?.code === "SINGLE_SESSION_VIOLATION"
    ) {
      showSingleSessionModal(error.response.data.message);
      return new Promise(() => {}); // Prevent further requests
    }

    // Handle expired session
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      showSingleSessionModal("Session expired. Please log in again.");
      return new Promise(() => {});
    }

    // Generic error toast
    const message =
      error.response?.data?.message ||
      error.response?.data ||
      error.message ||
      "Something went wrong";

    toast.error(message);
    console.error("Axios error:", error);
    return Promise.reject(error);
  }
);

export default apiClient;
