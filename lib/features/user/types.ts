export type UserRole = 'worker' | 'manager';

export interface User {
  id: string; // Injecté par le backend
  email: string;
  username: string;
  firstname: string;
  lastname: string;
  fullname: string;
  signUpDate: string;
  role: UserRole;
}