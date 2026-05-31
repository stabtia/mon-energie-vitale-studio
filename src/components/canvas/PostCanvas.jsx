export default function PostCanvas({ title, body }) {
  return (
    <div id='post-canvas' className='mx-auto flex h-[540px] w-[540px] flex-col justify-between rounded-2xl bg-mev-green p-8 text-mev-white'>
      <p className='text-xs uppercase tracking-[0.2em]'>@monenergievitale</p>
      <h2 className='text-3xl font-bold'>{title || 'Titre du post'}</h2>
      <p className='text-sm text-mev-white/90'>{body || 'Ton message bien-être ici.'}</p>
    </div>
  );
}
