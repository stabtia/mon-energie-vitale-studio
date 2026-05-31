import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import StoryCanvas from '../components/canvas/StoryCanvas';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';
import { useExport } from '../hooks/useExport';

export default function StoryCreator() {
  const { register, watch } = useForm({ defaultValues: { title: '', tip: '' } });
  const { exportElementAsPng } = useExport();
  const ref = useRef(null);
  return (
    <div className='grid gap-4 lg:grid-cols-2'>
      <div className='space-y-3'>
        <Input placeholder='Accroche story' {...register('title')} />
        <Textarea rows={6} placeholder='Conseil' {...register('tip')} />
        <Button onClick={() => exportElementAsPng(ref.current, 'story-mev.png')}>Exporter PNG</Button>
      </div>
      <div ref={ref}><StoryCanvas title={watch('title')} tip={watch('tip')} /></div>
    </div>
  );
}
