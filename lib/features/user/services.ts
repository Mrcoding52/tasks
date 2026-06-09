import api from "@/lib/axios-config"; // Ton instance Axios configurée avec /api
import { User } from "./types";

/* ==========================
   GET ALL USERS
========================== */
export const getUsers = async (): Promise<User[]> => {
  const { data } = await api.get<User[]>("/users");
  return data;
};

/* ==========================
   GET USERS BY SEARCH NAME
========================== */
export const getUsersBySearchName = async (name: string): Promise<User[]> => {
  const { data } = await api.get<User[]>("/users/search/name", {
    params: { q: name }, // Ajuste la clé de query-param selon ton API NestJS (ex: q, name, ou search)
  });
  return data;
};

/* ==========================
   GET USERS BY SUPERVISOR (MANAGER) ID
========================== */
export const getUsersBySupervisorId = async (supervisorId: string): Promise<User[]> => {
  const { data } = await api.get<User[]>(`/users/supervisor/${supervisorId}`);
  return data;
};

/* ==========================
   GET SINGLE USER BY ID
========================== */
export const getUserById = async (id: string): Promise<User> => {
  const { data } = await api.get<User>(`/users/${id}`);
  return data;
};