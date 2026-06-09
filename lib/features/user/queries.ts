import { useQuery } from "@tanstack/react-query";
import {
  getUserById,
  getUsers,
  getUsersBySearchName,
  getUsersBySupervisorId,
} from "./services";

/* ==========================
   QUERY KEYS
========================== */
export const userKeys = {
  all: ["users"] as const,
  lists: () => [...userKeys.all, "list"] as const,
  list: () => [...userKeys.lists()] as const,
  search: (name: string) => [...userKeys.lists(), "search", name] as const,
  bySupervisor: (supervisorId: string) => [...userKeys.lists(), "supervisor", supervisorId] as const,
  details: () => [...userKeys.all, "detail"] as const,
  detail: (id: string) => [...userKeys.details(), id] as const,
};

/* ==========================
   GET ALL USERS
========================== */
export const useUsers = () => {
  return useQuery({
    queryKey: userKeys.list(),
    queryFn: getUsers,
  });
};

/* ==========================
   GET USERS BY SEARCH NAME
========================== */
export const useUsersBySearchName = (name: string) => {
  return useQuery({
    queryKey: userKeys.search(name),
    queryFn: () => getUsersBySearchName(name),
    enabled: name.trim().length > 0, // Ne se déclenche que si une recherche est tapée
  });
};

/* ==========================
   GET USERS BY SUPERVISOR ID
========================== */
export const useUsersBySupervisorId = (supervisorId: string) => {
  return useQuery({
    queryKey: userKeys.bySupervisor(supervisorId),
    queryFn: () => getUsersBySupervisorId(supervisorId),
    enabled: !!supervisorId,
  });
};

/* ==========================
   GET SINGLE USER BY ID
========================== */
export const useUser = (id: string) => {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => getUserById(id),
    enabled: !!id,
  });
};