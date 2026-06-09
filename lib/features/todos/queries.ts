import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createTodo,
  deleteTodo,
  getTodoById,
  getTodos,
  getTodosByUserId,
  softDeleteTodo,
  updateTodo,
  updateTodoStatus,
  assignTodoToUser,
} from "./services";
import { CreateTodoPayload, UpdateStatusPayload, UpdateTodoPayload } from "./types";

/* ==========================
   QUERY KEYS
========================== */
export const todoKeys = {
  all: ["todos"] as const,
  lists: () => [...todoKeys.all, "list"] as const,
  list: () => [...todoKeys.lists()] as const,
  byUser: (userId: string) => [...todoKeys.lists(), "user", userId] as const,
  details: () => [...todoKeys.all, "detail"] as const,
  detail: (id: string) => [...todoKeys.details(), id] as const,
};

/* ==========================
   GET ALL TODOS
========================== */
export const useTodos = () => {
  return useQuery({
    queryKey: todoKeys.list(),
    queryFn: getTodos,
  });
};

/* ==========================
   GET TODOS BY USER ID
========================== */
export const useTodosByUserId = (userId: string) => {
  return useQuery({
    queryKey: todoKeys.byUser(userId),
    queryFn: () => getTodosByUserId(userId),
    enabled: !!userId,
  });
};

/* ==========================
   GET SINGLE TODO
========================== */
export const useTodo = (id: string) => {
  return useQuery({
    queryKey: todoKeys.detail(id),
    queryFn: () => getTodoById(id),
    enabled: !!id,
  });
};

/* ==========================
   CREATE TODO
========================== */
export const useCreateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,
    onSuccess: (data) => {
      // Invalide toutes les listes globales
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
      // Invalide aussi spécifiquement la liste du worker à qui la tâche a été assignée
      if (data.workerId) {
        queryClient.invalidateQueries({ queryKey: todoKeys.byUser(data.workerId) });
      }
    },
  });
};

/* ==========================
   UPDATE TODO (Infos de base)
========================== */
export const useUpdateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateTodoPayload }) =>
      updateTodo(id, payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
      queryClient.invalidateQueries({ queryKey: todoKeys.detail(data.id) });
    },
  });
};

/* ==========================
   UPDATE TODO STATUS
========================== */
export const useUpdateTodoStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateStatusPayload }) =>
      updateTodoStatus(id, payload),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
      queryClient.invalidateQueries({ queryKey: todoKeys.detail(data.id) });
    },
  });
};

/* ==========================
   ASSIGN / REASSIGN TODO
========================== */
export const useAssignTodoToUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, userId }: { id: string; userId: string }) =>
      assignTodoToUser(id, userId),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
      queryClient.invalidateQueries({ queryKey: todoKeys.detail(data.id) });
    },
  });
};

/* ==========================
   SOFT DELETE TODO
========================== */
export const useSoftDeleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: softDeleteTodo,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
      queryClient.invalidateQueries({ queryKey: todoKeys.detail(id) });
    },
  });
};

/* ==========================
   HARD DELETE TODO
========================== */
export const useDeleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
    },
  });
};