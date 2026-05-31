import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const seed = [
  { date: '2026-05-24', impressions: 1200, engagement: 88, leads: 6 },
  { date: '2026-05-25', impressions: 1320, engagement: 91, leads: 7 },
  { date: '2026-05-26', impressions: 1400, engagement: 95, leads: 8 },
  { date: '2026-05-27', impressions: 1600, engagement: 112, leads: 9 },
  { date: '2026-05-28', impressions: 1700, engagement: 119, leads: 11 },
  { date: '2026-05-29', impressions: 1820, engagement: 126, leads: 12 },
  { date: '2026-05-30', impressions: 1940, engagement: 138, leads: 14 },
];

export const usePerformanceStore = create(
  persist(
    (set) => ({
      metrics: seed,
      addMetric: (metric) => set((s) => ({ metrics: [...s.metrics, metric] })),
      setMetrics: (metrics) => set({ metrics }),
    }),
    {
      name: 'mev-performance-v1',
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
