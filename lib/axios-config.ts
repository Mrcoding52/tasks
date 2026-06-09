import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { queryClient } from "./query-client";

interface RetryAxiosRequestConfig extends AxiosRequestConfig {
  _retry?: boolean;
}

const api = axios.create({
  baseURL: "/api", // Pointe vers tes Route Handlers Next.js locales
  withCredentials: true, // Crucial pour envoyer automatiquement les cookies HttpOnly
  headers: {
    "Content-Type": "application/json",
  },
});

// ==========================
// REQUEST INTERCEPTOR
// ==========================
api.interceptors.request.use((config) => {
  return config;
});

// ==========================
// RESPONSE INTERCEPTOR
// ==========================
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryAxiosRequestConfig;

    if (!originalRequest) return Promise.reject(error);

    // On normalise l'URL pour éviter les problèmes de slashs
    const url = originalRequest.url || "";

    const isRefreshCall = url.includes("/auth/refresh");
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
        // On utilise l'instance axios de base pour ne pas boucler sur l'intercepteur
        // On tape bien sur la route locale Next.js
        await axios.post("/api/auth/refresh", {}, { withCredentials: true });
        
        // On rejoue la requête initiale modifiée
        return api(originalRequest);
      } catch (refreshError) {
        // Si le refresh échoue, le refresh token dans le cookie est mort -> Déconnexion directe
        await handleAuthFailure();
        return Promise.reject(refreshError);
      }
    }

    // ==========================
    // 🚫 2. GLOBAL FAIL SAFE (401 / 403)
    // ==========================
    // 🔥 AJOUT DE LA SÉCURITÉ : On n'exécute le fail-safe QUE si la requête a DÉJÀ subi un _retry.
    // Cela évite de déconnecter l'utilisateur avant même d'avoir tenté le refresh.
    if (
      (error.response?.status === 401 || error.response?.status === 403) &&
      !isAuthCall && 
      !isRefreshCall &&
      originalRequest._retry // <-- Sécurité cruciale ici
    ) {
      await handleAuthFailure();
    }

    return Promise.reject(error);
  },
);

// Flag pour éviter les redirections et appels de déconnexion multiples en parallèle
let isDisconnecting = false;

// ==========================
// 🧹 CLEAN AUTH STATE
// ==========================
async function handleAuthFailure() {
  if (isDisconnecting) return;
  isDisconnecting = true;

  try {
    // Appelle la route de déconnexion locale pour détruire les cookies.
    // On utilise axios de base pour éviter que le 401 du logout ne re-déclenche l'intercepteur.
    await axios.post("/api/auth/logout", {}, { withCredentials: true });
  } catch (_) {
    // ignore : Si le serveur est inaccessible ou déjà expiré, on passe à la suite
  }

  // Nettoyage du cache TanStack Query
  queryClient.clear();

  // Redirection côté client
  if (typeof window !== "undefined") {
    window.location.href = "/login";
  }
}

export default api;