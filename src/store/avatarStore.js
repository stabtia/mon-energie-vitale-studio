import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { uid } from '../lib/utils';

export const useAvatarStore = create(
  persist(
    (set) => ({
      videos: [],
      addVideo: (video) =>
        set((s) => ({ videos: [{ id: uid(), createdAt: new Date().toISOString(), ...video }, ...s.videos] })),
      updateVideoStatus: (id, status) =>
        set((s) => ({ videos: s.videos.map((v) => (v.id === id ? { ...v, status } : v)) })),
    }),
    {
      name: 'mev-avatar-v1',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
