import axiosClient from './axiosClient';

interface MessageResponse {
  message: string;
}

export const getPublicContent = (): Promise<MessageResponse> =>
  axiosClient.get<MessageResponse>('/api/public').then((res) => res.data);

export const getUserContent = (): Promise<MessageResponse> =>
  axiosClient.get<MessageResponse>('/api/user').then((res) => res.data);

export const getAdminContent = (): Promise<MessageResponse> =>
  axiosClient.get<MessageResponse>('/api/admin').then((res) => res.data);
