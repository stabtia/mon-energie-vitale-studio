import { useMemo } from 'react';
import { useAvatarStore } from '../store/avatarStore';
import { useSettingsStore } from '../store/settingsStore';

export function useBudget() {
  const { monthlyBudget } = useSettingsStore();
  const { videos } = useAvatarStore();

  const totalSpent = useMemo(
    () => videos.reduce((acc, v) => acc + Number(v.costEstimate || 0), 0),
    [videos],
  );

  return {
    monthlyBudget,
    totalSpent,
    remaining: Math.max(0, monthlyBudget - totalSpent),
    usageRate: monthlyBudget ? Math.min(100, Math.round((totalSpent / monthlyBudget) * 100)) : 0,
  };
}
