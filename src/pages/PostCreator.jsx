import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import PostCanvas from '../components/canvas/PostCanvas';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';
import { useExport } from '../hooks/useExport';

export default function PostCreator() {
  const { register, watch } = useForm({ defaultValues: { title: '', body: '' } });
  const { exportElementAsPng } = useExport();
  const ref = useRef(null);
  return (
    <div className='grid gap-4 lg:grid-cols-2'>
      <div className='space-y-3'>
        <Input placeholder='Titre du post' {...register('title')} />
        <Textarea rows={6} placeholder='Texte du post' {...register('body')} />
        <Button onClick={() => exportElementAsPng(ref.current, 'post-mev.png')}>Exporter PNG</Button>
      </div>
      <div ref={ref}><PostCanvas title={watch('title')} body={watch('body')} /></div>
    </div>
  );
}
