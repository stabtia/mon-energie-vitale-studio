import { useSettingsStore } from '../store/settingsStore';

export function useN8n() {
  const { n8nWebhookUrl, n8nApiKey } = useSettingsStore();

  const triggerWebhook = async (payload) => {
    if (!n8nWebhookUrl) throw new Error('Webhook n8n non configuré');
    const res = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(n8nApiKey ? { Authorization: `Bearer ${n8nApiKey}` } : {}),
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Erreur n8n (${res.status})`);
    return res.json().catch(() => ({ ok: true }));
  };

  return { triggerWebhook };
}
