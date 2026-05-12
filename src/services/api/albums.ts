import { Album } from '@/src/types/album';
import { apiGet } from './client';

export async function fetchAlbums(limit?: number): Promise<Album[]> {
  const albums = await apiGet<Album[]>('/albums');
  return typeof limit === 'number' ? albums.slice(0, limit) : albums;
}

export async function fetchAlbumById(id: number): Promise<Album> {
  return apiGet<Album>(`/albums/${id}`);
}
