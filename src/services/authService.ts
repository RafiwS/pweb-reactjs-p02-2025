import apiClient from '../lib/axios';
import { AuthResponse } from '../types/api';

type RegisterInput = Omit<AuthResponse['data']['user'], 'id' | 'createdAt' | 'updatedAt'> & { password: string };
type LoginInput = Pick<RegisterInput, 'password'> & {
  usernameOrEmail: string;
};

export const registerUser = async (data: RegisterInput) => {
  return apiClient.post('/auth/register', {
    username: data.username,
    email: data.email,
    password: data.password,
  });
};

export const loginUser = async (data: LoginInput): Promise<AuthResponse> => {
  const response = await apiClient.post('/auth/login', {
    email: data.usernameOrEmail.includes('@') ? data.usernameOrEmail : undefined,
    username: !data.usernameOrEmail.includes('@') ? data.usernameOrEmail : undefined,
    password: data.password,
  });
  return response.data;
};

export const getMyProfile = async () => {
  const response = await apiClient.get('/auth/me');
  return response.data;
};
