import { useState } from 'react';
import Button from '../ui/Button';
import { useN8n } from '../../hooks/useN8n';

export default function WebhookButton({ payload }) {
  const { triggerWebhook } = useN8n();
  const [loading, setLoading] = useState(false);

  const onSend = async () => {
    try {
      setLoading(true);
      await triggerWebhook(payload);
      alert('Webhook envoyé');
    } catch (e) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  return <Button onClick={onSend}>{loading ? 'Envoi...' : 'Envoyer vers n8n'}</Button>;
}
