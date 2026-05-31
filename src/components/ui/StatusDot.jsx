export default function StatusDot({ status = 'idle' }) {
  const colors = { idle: 'bg-zinc-400', ok: 'bg-green-500', error: 'bg-red-500', running: 'bg-amber-500' };
  return <span className={`inline-block h-2.5 w-2.5 rounded-full ${colors[status] || colors.idle}`} />;
}
