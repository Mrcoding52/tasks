import api from "@/lib/axios-config";
import { User } from "./types";
import axios from "axios";

// 🎯 On utilise l'instance 'axios' standard pour forcer l'appel sur le serveur Next.js local
export const login = async (credentials: Record<string, string>): Promise<{ user: User; accessToken: string }> => {
    // Ne t'inquiète pas, l'intercepteur de réponse dans api.ts interceptera quand même 
    // ce retour pour stocker le token en mémoire car il écoute de manière globale !
    const { data } = await axios.post("/api/auth/login", credentials);
    return data;
};

export const logout = async (): Promise<void> => {
    await axios.post("/api/auth/logout");
};

export const getMe = async (): Promise<User> => {
    // Cette route tape sur ton NestJS et passera par l'intercepteur pour injecter le Bearer token
    const { data } = await api.get("/auth/me"); 
    return data;
};