export default function StoryCanvas({ title, tip }) {
  return (
    <div id='story-canvas' className='mx-auto flex h-[640px] w-[360px] flex-col justify-between rounded-2xl bg-mev-clay p-6 text-mev-white'>
      <p className='text-xs uppercase tracking-[0.2em]'>Story Instagram</p>
      <h2 className='text-2xl font-bold'>{title || 'Accroche story'}</h2>
      <p className='text-sm'>{tip || 'Astuce rapide et actionnable.'}</p>
    </div>
  );
}
