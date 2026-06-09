import api from "@/lib/axios-config";
import { User } from "./types";

export const login = async (credentials: Record<string, string>): Promise<{ user: User }> => {
    const { data } = await api.post("/auth/login", credentials);
    return data;
};

export const logout = async (): Promise<void> => {
    await api.post("/auth/logout");
};