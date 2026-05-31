export default function Modal({ open, title, children, onClose }) {
  if (!open) return null;
  return (
    <div className='fixed inset-0 z-50 grid place-items-center bg-black/30 p-4'>
      <div className='w-full max-w-lg rounded-2xl bg-mev-white p-5'>
        <div className='mb-3 flex items-center justify-between'>
          <h3 className='font-semibold'>{title}</h3>
          <button onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
