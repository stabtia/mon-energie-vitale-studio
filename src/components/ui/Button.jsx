import { cx } from '../../lib/utils';

export default function Button({ className, variant = 'primary', ...props }) {
  const variants = {
    primary: 'bg-mev-green text-mev-white hover:opacity-90',
    secondary: 'bg-mev-clay text-mev-white hover:opacity-90',
    ghost: 'bg-mev-white text-mev-text border border-mev-gold/40',
  };
  return <button className={cx('rounded-xl px-4 py-2 text-sm font-medium', variants[variant], className)} {...props} />;
}
