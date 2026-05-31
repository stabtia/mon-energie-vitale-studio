import { useForm } from 'react-hook-form';
import { useSettingsStore } from '../store/settingsStore';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function Settings() {
  const { n8nWebhookUrl, n8nApiKey, monthlyBudget, setSetting } = useSettingsStore();
  const { register, handleSubmit } = useForm({ defaultValues: { n8nWebhookUrl, n8nApiKey, monthlyBudget } });
  const onSubmit = (data) => Object.entries(data).forEach(([k, v]) => setSetting(k, k === 'monthlyBudget' ? Number(v) : v));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-3'>
      <Input placeholder='Webhook URL n8n' {...register('n8nWebhookUrl')} />
      <Input placeholder='API key n8n (optionnel)' {...register('n8nApiKey')} />
      <Input type='number' placeholder='Budget mensuel' {...register('monthlyBudget')} />
      <Button type='submit'>Enregistrer</Button>
    </form>
  );
}
