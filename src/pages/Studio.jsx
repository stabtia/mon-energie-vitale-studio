import { useForm } from 'react-hook-form';
import { FORMATS, THEMES, OBJECTIFS } from '../lib/constants';
import { useContentStore } from '../store/contentStore';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';

export default function Studio() {
  const addContent = useContentStore((s) => s.addContent);
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    addContent({ ...data, status: 'draft' });
    reset();
  };

  return (
    <form className='space-y-3' onSubmit={handleSubmit(onSubmit)}>
      <Input placeholder='Titre' {...register('title', { required: true })} />
      <Select {...register('format')}>{FORMATS.map((f) => <option key={f}>{f}</option>)}</Select>
      <Select {...register('theme')}>{THEMES.map((t) => <option key={t}>{t}</option>)}</Select>
      <Select {...register('objective')}>{OBJECTIFS.map((o) => <option key={o}>{o}</option>)}</Select>
      <Textarea rows={5} placeholder='Script / idée' {...register('script')} />
      <Button type='submit'>Ajouter le contenu</Button>
    </form>
  );
}
