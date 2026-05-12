import { User } from '@/src/types/user';
import { apiGet } from './client';

export async function fetchUsers(): Promise<User[]> {
  return apiGet<User[]>('/users');
}

export async function fetchUserById(id: number): Promise<User> {
  return apiGet<User>(`/users/${id}`);
}
