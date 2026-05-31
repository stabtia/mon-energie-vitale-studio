import Card from '../components/ui/Card';
import { HOOKS } from '../lib/constants';

export default function HooksGenerator() {
  return <div className='grid gap-3'>{HOOKS.map((h) => <Card key={h}>{h}</Card>)}</div>;
}
