import CarouselSlide from '../components/canvas/CarouselSlide';
import Card from '../components/ui/Card';

export default function CarouselCreator() {
  const slides = ['Problème', 'Erreur #1', 'Erreur #2', 'Méthode', 'Plan', 'Résultat', 'CTA'];
  return <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>{slides.map((s, i) => <Card key={s}><CarouselSlide index={i + 1} text={s} /></Card>)}</div>;
}
