import { formatDateFr } from '../../lib/utils';

export default function TopBar() {
  return (
    <header className='flex items-center justify-between border-b border-mev-gold/20 bg-mev-white px-4 py-3'>
      <p className='text-sm text-mev-text/70'>@monenergievitale • Growth & Avatar Studio</p>
      <p className='text-sm font-medium'>{formatDateFr(new Date())}</p>
    </header>
  );
}
