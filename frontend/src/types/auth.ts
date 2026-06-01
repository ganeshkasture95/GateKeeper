export type Role = 'USER' | 'ADMIN';

export interface AuthResponse {
  token: string;
  role: Role;
  name: string;
}

export interface AuthState {
  token: string | null;
  role: Role | null;
  name: string | null;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface LoginFormData {
  email: string;
  password: string;
}
