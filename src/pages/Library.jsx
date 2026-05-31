import { useContentStore } from '../store/contentStore';
import ContentCard from '../components/content/ContentCard';
import ContentDetail from '../components/content/ContentDetail';

export default function Library() {
  const { contents, selectedId, setSelectedId } = useContentStore();
  const selected = contents.find((c) => c.id === selectedId);
  return (
    <div className='grid gap-4 lg:grid-cols-2'>
      <div className='space-y-3'>{contents.map((c) => <ContentCard key={c.id} content={c} onClick={() => setSelectedId(c.id)} />)}</div>
      <ContentDetail content={selected} />
    </div>
  );
}
