import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { queryClient } from "./query-client";

interface RetryAxiosRequestConfig extends AxiosRequestConfig {
  _retry?: boolean;
}

let accessTokenMemory: string | null = null;

export const setAccessToken = (token: string | null) => {
  accessTokenMemory = token;
};

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ==========================
// 🛡️ REQUEST INTERCEPTOR
// ==========================
api.interceptors.request.use((config) => {
  const isLocalAuth = config.url?.startsWith("/api/auth") || config.url?.startsWith("api/auth");

  if (isLocalAuth) {
    config.withCredentials = true;
    config.baseURL = ""; 
  } else if (accessTokenMemory) {
    config.headers.Authorization = `Bearer ${accessTokenMemory}`;
  }

  return config;
});

// ==========================
// 🔄 RESPONSE INTERCEPTOR
// ==========================
api.interceptors.response.use(
  (response) => {
    if (response.data && response.data.accessToken) {
      setAccessToken(response.data.accessToken);
    }
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryAxiosRequestConfig;
    if (!originalRequest) return Promise.reject(error);

    const url = originalRequest.url || "";
    const isRefreshCall = url.includes("/auth/refresh-token") || url.includes("/auth/refresh");
    const isAuthCall =
      url.includes("/auth/login") ||
      url.includes("/auth/register") ||
      url.includes("/auth/logout");

    // ==========================
    // 🔁 1. TOKEN EXPIRED (401)
    // ==========================
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !isRefreshCall &&
      !isAuthCall
    ) {
      originalRequest._retry = true;

      try {
        const response = await axios.create().post<{ accessToken: string }>(
          "/api/auth/refresh-token", 
          {},
          { withCredentials: true }
        );

        const newAccessToken = response.data.accessToken;
        setAccessToken(newAccessToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        }

        // 🎯 FIX CRUCIAL : On renvoie directement la requête et on bloque l'exécution ici !
        return api(originalRequest);
      } catch (refreshError) {
        await handleAuthFailure();
        return Promise.reject(refreshError);
      }
    }

    // ==========================
    // 🚫 2. GLOBAL FAIL SAFE (401 / 403)
    // ==========================
    // 🎯 FIX CRUCIAL : On vérifie que originalRequest._retry n'est pas activé 
    // ou que la requête relancée n'a pas échoué à nouveau.
    if (
      (error.response?.status === 401 || error.response?.status === 403) &&
      !isAuthCall &&
      !isRefreshCall &&
      originalRequest._retry === true // Signifie que la SECONDE tentative a aussi échoué
    ) {
      // Si on arrive ici, c'est que le token fraîchement récupéré a lui aussi été rejeté
      await handleAuthFailure();
    }

    return Promise.reject(error);
  },
);

let isDisconnecting = false;

// ==========================
// 🧹 CLEAN AUTH STATE
// ==========================
async function handleAuthFailure() {
  if (isDisconnecting) return;
  isDisconnecting = true;

  setAccessToken(null);

  try {
    await axios.create().post("/api/auth/logout", {}, { withCredentials: true });
  } catch (_) {
    // ignore
  }

  queryClient.clear();

  if (typeof window !== "undefined") {
    window.location.href = "/auth/login";
  }
}

export default api;