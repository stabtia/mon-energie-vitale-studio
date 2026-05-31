export default function Select({ children, ...props }) {
  return <select className='w-full rounded-xl border border-mev-gold/30 bg-mev-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-mev-green/40' {...props}>{children}</select>;
}
