import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { FORMATS, THEMES } from '../lib/constants';
import { uid } from '../lib/utils';

export const useContentStore = create(
  persist(
    (set, get) => ({
      selectedId: null,
      contents: [
        {
          id: uid(),
          title: 'Routine matinale anti-fringales',
          format: FORMATS[0],
          theme: THEMES[0],
          objective: 'engagement',
          status: 'draft',
          script: 'Commence ta journée avec protéines + hydratation.',
          createdAt: new Date().toISOString(),
        },
      ],
      addContent: (item) =>
        set((s) => ({
          contents: [{ id: uid(), createdAt: new Date().toISOString(), ...item }, ...s.contents],
        })),
      updateContent: (id, patch) =>
        set((s) => ({
          contents: s.contents.map((c) => (c.id === id ? { ...c, ...patch } : c)),
        })),
      removeContent: (id) =>
        set((s) => ({
          contents: s.contents.filter((c) => c.id !== id),
          selectedId: s.selectedId === id ? null : s.selectedId,
        })),
      setSelectedId: (selectedId) => set({ selectedId }),
      selectedContent: () => get().contents.find((c) => c.id === get().selectedId) || null,
    }),
    {
      name: 'mev-content-v1',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
