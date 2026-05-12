import { create } from 'zustand';
import { STORAGE_KEYS } from '@/src/constants/storageKeys';
import { getItem, setItem } from '@/src/services/storage/asyncStorage';

type MediaState = {
  images: string[];
  hydrate: () => Promise<void>;
  addImage: (uri: string) => Promise<void>;
  clearImages: () => Promise<void>;
};

export const useMediaStore = create<MediaState>((set, get) => ({
  images: [],
  hydrate: async () => {
    const images = await getItem<string[]>(STORAGE_KEYS.capturedImages, []);
    set({ images });
  },
  addImage: async (uri: string) => {
    const next = [uri, ...get().images].slice(0, 8);
    set({ images: next });
    await setItem(STORAGE_KEYS.capturedImages, next);
  },
  clearImages: async () => {
    set({ images: [] });
    await setItem(STORAGE_KEYS.capturedImages, []);
  },
}));
