import Card from '../ui/Card';

export default function ContentDetail({ content }) {
  if (!content) return <Card>Sélectionne un contenu dans la bibliothèque.</Card>;
  return (
    <Card>
      <h3 className='mb-2 text-lg font-semibold'>{content.title}</h3>
      <p className='mb-2 text-sm text-mev-text/70'>{content.theme} • {content.format} • {content.objective}</p>
      <p className='whitespace-pre-line text-sm'>{content.script}</p>
    </Card>
  );
}
