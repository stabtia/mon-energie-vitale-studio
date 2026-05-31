import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useSettingsStore = create(
  persist(
    (set) => ({
      n8nWebhookUrl: '',
      n8nApiKey: '',
      monthlyBudget: 800,
      currency: 'EUR',
      setSetting: (key, value) => set({ [key]: value }),
    }),
    {
      name: 'mev-settings-v1',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
