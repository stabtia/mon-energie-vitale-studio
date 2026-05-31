import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { usePerformanceStore } from '../store/performanceStore';
import Card from '../components/ui/Card';

export default function Performance() {
  const metrics = usePerformanceStore((s) => s.metrics);
  return (
    <Card className='h-[380px]'>
      <h3 className='mb-3 font-semibold'>Évolution engagement</h3>
      <ResponsiveContainer width='100%' height='90%'>
        <LineChart data={metrics}>
          <CartesianGrid strokeDasharray='3 3' />
          <XAxis dataKey='date' />
          <YAxis />
          <Tooltip />
          <Line type='monotone' dataKey='engagement' stroke='#7A8D35' strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
}
