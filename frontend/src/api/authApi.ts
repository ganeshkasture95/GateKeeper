import axiosClient from './axiosClient';
import type { AuthResponse, LoginFormData, RegisterFormData } from '../types/auth';

export const registerUser = (data: RegisterFormData): Promise<void> =>
  axiosClient.post('/api/auth/register', data).then(() => undefined);

export const loginUser = (data: LoginFormData): Promise<AuthResponse> =>
  axiosClient.post<AuthResponse>('/api/auth/login', data).then((res) => res.data);
