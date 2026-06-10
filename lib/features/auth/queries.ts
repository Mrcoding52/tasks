'use client';

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { login, logout, getMe } from "./services";
import { setAccessToken } from "@/lib/axios-config"; // Import de ta fonction de mémoire vive volatile

/* ==========================
   QUERY KEYS CENTRALISÉS
========================== */
export const authKeys = {
  profile: ["auth-profile"] as const,
};

/* ==========================
   HOOK GLOBAL : useAuth
========================== */
export const useAuth = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  // 👤 1. GESTION DE LA SESSION (Récupération de l'utilisateur connecté)
  const { 
    data: user, 
    isLoading, 
    isError, 
    status 
  } = useQuery({
    queryKey: authKeys.profile,
    queryFn: getMe,
    retry: false, // Pas d'acharnement si le jeton ou le cookie est absent/invalide
    staleTime: 1000 * 60 * 15, // Conserver la session fraîche pendant 15 minutes en cache
  });

  // Raccourcis de rôles et états pratiques utilisables partout dans tes composants
  const isManager = user?.role === 'manager';
  const isWorker = user?.role === 'worker';

  return {
    user,
    isManager,
    isWorker,
    isAuthenticated: !!user,
    isLoading: isLoading && status !== 'pending', // Évite un état de chargement infini si non connecté
    isError,
  };
};

/* ==========================
   MUTATION : LOGIN
========================== */
export const useLoginMutation = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,

    onSuccess: (data) => {
      console.log("Utilisateur connecté avec succès :", data.user);

      // 🎯 STOCKAGE VOLATILE : Alimente l'instance Axios globale avec le Token tout neuf
      if (data.accessToken) {
        setAccessToken(data.accessToken);
      }

      // On met à jour le cache de TanStack Query pour le profil de l'utilisateur
      queryClient.setQueryData(authKeys.profile, data.user);

      // On force une invalidation pour notifier tous les composants abonnés
      queryClient.invalidateQueries({ queryKey: authKeys.profile });

      // Redirection vers le dashboard
      router.push("/dashboard");
    },

    onError: (error) => {
      console.error("Erreur de connexion", error);
    }
  });
};

/* ==========================
   MUTATION : LOGOUT
========================== */
export const useLogoutMutation = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,

    onSuccess: () => {
      console.log("Utilisateur déconnecté avec succès.");

      // 🎯 NETTOYAGE VOLATILE : Reset de la mémoire Axios
      setAccessToken(null);

      // On nettoie TOUT le cache TanStack Query (sécurité anti-fuite de données)
      queryClient.clear();

      // Redirection immédiate vers la page de connexion
      router.push("/auth/login");
    },

    onError: (error) => {
      console.error("Erreur lors de la déconnexion :", error);

      setAccessToken(null);
      queryClient.clear();
      router.push("/auth/login");
    },
  });
};