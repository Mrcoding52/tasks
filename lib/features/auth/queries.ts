import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { login } from "./services";

export const useLoginMutation = () => {
  const router = useRouter();
  // 1. On appelle impérativement useQueryClient() pour lier le hook au contexte global
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    
    onSuccess: (data) => {
      console.log("Utilisateur connecté avec succès :", data.user);
      
      // 2. On met à jour le cache de TanStack Query pour le profil de l'utilisateur
      // Ajuste la clé si tu as un objet queryKeys centralisé (ex: queryKeys.auth.profile)
      queryClient.setQueryData(["auth-profile"], data.user);

      // 3. Redirection vers le dashboard (les cookies de tokens sont déjà posés par le BFF)
      router.push("/dashboard");
    },
    
    onError: (error) => {
      console.error("Erreur de connexion", error);
    }
  });
};