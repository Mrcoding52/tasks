export type UserRole = 'worker' | 'manager';

export interface User {
  email: string;
  username: string;
  firstname: string;
  lastname: string;
  fullname: string;
  signUpDate: string;
  role: UserRole;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// Ce que ton vrai backend retourne
export interface LoginResponse extends AuthTokens {
  user: User;
}

// Ce que ton client React (Axios) recevra après filtrage des tokens par le BFF
export interface ClientAuthResponse {
  user: User;
}


export interface RegisterPayload {
  email: string;
  firstname: string;
  lastname: string;
  password: string;
  token: string; // Le token d'invitation issu de l'URL
}