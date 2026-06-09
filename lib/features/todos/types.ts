export type TodoStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled' | 'overdue';

export interface CreateTodoPayload {
  title: string;
  description?: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  assignToUserId: string;
}

export interface UpdateTodoPayload {
  title?: string;
  description?: string;
  startDate?: string;
  startTime?: string;
  endDate?: string;
  endTime?: string;
}

export interface UpdateStatusPayload {
  status: TodoStatus;
}

export interface Todo {
  id: string; // Injecté par le backend
  ownerId: string;
  title: string;
  description?: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  status: TodoStatus;
  workerId: string;
  createdAt: string;
  updatedAt: string;
}