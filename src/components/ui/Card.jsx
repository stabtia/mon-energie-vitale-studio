export default function Card({ children, className = '' }) {
  return <div className={`rounded-2xl border border-mev-gold/20 bg-mev-white p-4 shadow-sm ${className}`}>{children}</div>;
}
