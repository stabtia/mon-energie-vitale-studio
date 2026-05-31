import { useSettingsStore } from '../../store/settingsStore';
import StatusDot from '../ui/StatusDot';

export default function N8nStatus() {
  const { n8nWebhookUrl } = useSettingsStore();
  const status = n8nWebhookUrl ? 'ok' : 'idle';
  return <p className='flex items-center gap-2 text-sm'><StatusDot status={status} /> n8n {n8nWebhookUrl ? 'connecté' : 'non configuré'}</p>;
}
