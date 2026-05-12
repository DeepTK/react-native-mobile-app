import { Post } from '@/src/types/post';
import { apiGet } from './client';

export async function fetchPosts(limit?: number): Promise<Post[]> {
  const posts = await apiGet<Post[]>('/posts');
  return typeof limit === 'number' ? posts.slice(0, limit) : posts;
}

export async function fetchPostById(id: number): Promise<Post> {
  return apiGet<Post>(`/posts/${id}`);
}
