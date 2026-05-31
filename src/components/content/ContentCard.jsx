import Card from '../ui/Card';
import Badge from '../ui/Badge';

export default function ContentCard({ content, onClick }) {
  return (
    <Card className='cursor-pointer hover:border-mev-green/40' onClick={onClick}>
      <div className='mb-2 flex items-center justify-between'>
        <h3 className='font-semibold'>{content.title}</h3>
        <Badge>{content.status}</Badge>
      </div>
      <p className='text-sm text-mev-text/70'>{content.theme} • {content.format}</p>
    </Card>
  );
}
