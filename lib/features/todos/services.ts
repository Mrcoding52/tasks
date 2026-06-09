import api from "@/lib/axios-config"; // Ton instance Axios configurée avec /api
import { 
  CreateTodoPayload, 
  Todo, 
  UpdateStatusPayload, 
  UpdateTodoPayload 
} from "./types";

/* ==========================
   GET ALL TODOS
========================== */
export const getTodos = async (): Promise<Todo[]> => {
  const { data } = await api.get<Todo[]>("/todos");
  return data;
};

/* ==========================
   GET TODOS BY USER ID (Worker)
========================== */
export const getTodosByUserId = async (id: string): Promise<Todo[]> => {
  const { data } = await api.get<Todo[]>(`/todos/users/${id}`);
  return data;
};

/* ==========================
   GET SINGLE TODO
========================== */
export const getTodoById = async (id: string): Promise<Todo> => {
  const { data } = await api.get<Todo>(`/todos/${id}`);
  return data;
};

/* ==========================
   CREATE TODO (Manager)
========================== */
export const createTodo = async (payload: CreateTodoPayload): Promise<Todo> => {
  const { data } = await api.post<Todo>("/todos", payload);
  return data;
};

/* ==========================
   UPDATE TODO (Infos de base)
========================== */
export const updateTodo = async (id: string, payload: UpdateTodoPayload): Promise<Todo> => {
  const { data } = await api.patch<Todo>(`/todos/${id}`, payload);
  return data;
};

/* ==========================
   UPDATE TODO STATUS (Worker / Manager)
========================== */
export const updateTodoStatus = async (id: string, payload: UpdateStatusPayload): Promise<Todo> => {
  const { data } = await api.patch<Todo>(`/todos/${id}/status`, payload);
  return data;
};

/* ==========================
   REASSIGN TODO (Manager)
========================== */
export const assignTodoToUser = async (id: string, userId: string): Promise<Todo> => {
  const { data } = await api.patch<Todo>(`/todos/${id}/assign/${userId}`);
  return data;
};

/* ==========================
   SOFT DELETE TODO
========================== */
export const softDeleteTodo = async (id: string): Promise<void> => {
  await api.delete(`/todos/${id}/soft`);
};

/* ==========================
   HARD DELETE TODO
========================== */
export const deleteTodo = async (id: string): Promise<void> => {
  await api.delete(`/todos/${id}`);
};