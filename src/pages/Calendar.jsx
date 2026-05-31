import { useContentStore } from '../store/contentStore';
import { formatDateFr } from '../lib/utils';

export default function Calendar() {
  const contents = useContentStore((s) => s.contents);
  return (
    <div className='space-y-2'>
      {contents.map((c) => (
        <div className='rounded-xl bg-mev-white p-3' key={c.id}>
          <p className='font-medium'>{c.title}</p>
          <p className='text-xs text-mev-text/70'>{formatDateFr(c.createdAt)} • {c.status}</p>
        </div>
      ))}
    </div>
  );
}
