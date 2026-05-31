import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export const cx = (...classes) => classes.filter(Boolean).join(' ');

export const formatDateFr = (value = new Date(), pattern = 'dd MMM yyyy') =>
  format(new Date(value), pattern, { locale: fr });

export const uid = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
