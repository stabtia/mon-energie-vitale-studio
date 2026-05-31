import { useForm } from 'react-hook-form';
import { useAvatarStore } from '../store/avatarStore';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';

export default function AvatarVideo() {
  const { videos, addVideo } = useAvatarStore();
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = (data) => {
    addVideo({ ...data, status: 'queued' });
    reset();
  };

  return (
    <div className='space-y-4'>
      <form className='space-y-3' onSubmit={handleSubmit(onSubmit)}>
        <Input placeholder='Titre vidéo' {...register('title')} />
        <Input type='number' step='0.01' placeholder='Coût estimé (€)' {...register('costEstimate')} />
        <Textarea rows={4} placeholder='Script avatar' {...register('script')} />
        <Button type='submit'>Créer une demande avatar</Button>
      </form>
      <div className='space-y-2'>
        {videos.map((v) => <div key={v.id} className='rounded-xl bg-mev-white p-3 text-sm'>{v.title} • {v.status}</div>)}
      </div>
    </div>
  );
}
