import Card from '../components/ui/Card';
import { useContentStore } from '../store/contentStore';
import { useBudget } from '../hooks/useBudget';
import N8nStatus from '../components/n8n/N8nStatus';

export default function Dashboard() {
  const contents = useContentStore((s) => s.contents);
  const budget = useBudget();
  return (
    <div className='grid gap-4 md:grid-cols-3'>
      <Card><p className='text-sm text-mev-text/70'>Contenus</p><p className='text-2xl font-bold'>{contents.length}</p></Card>
      <Card><p className='text-sm text-mev-text/70'>Budget restant</p><p className='text-2xl font-bold'>{budget.remaining}€</p></Card>
      <Card><N8nStatus /></Card>
    </div>
  );
}
