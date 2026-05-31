import Card from '../components/ui/Card';
import ProgressBar from '../components/ui/ProgressBar';
import { useBudget } from '../hooks/useBudget';

export default function Budget() {
  const b = useBudget();
  return (
    <Card className='space-y-3'>
      <p className='text-sm text-mev-text/70'>Dépensé: {b.totalSpent}€ / {b.monthlyBudget}€</p>
      <ProgressBar value={b.usageRate} />
      <p className='text-sm'>Reste: {b.remaining}€</p>
    </Card>
  );
}
