export default function ProgressBar({ value }) {
  return (
    <div className='h-2 w-full rounded-full bg-mev-gold-light'>
      <div className='h-2 rounded-full bg-mev-green' style={{ width: `${value}%` }} />
    </div>
  );
}
