export default function CarouselSlide({ index, text }) {
  return (
    <div className='flex aspect-square w-full max-w-xs items-center justify-center rounded-2xl bg-mev-gold-light p-6 text-center'>
      <div>
        <p className='mb-2 text-xs font-semibold uppercase'>Slide {index}</p>
        <p className='text-sm'>{text}</p>
      </div>
    </div>
  );
}
