import { NavLink } from 'react-router-dom';

const items = [
  { to: '/', label: 'Accueil' },
  { to: '/studio', label: 'Studio' },
  { to: '/calendar', label: 'Agenda' },
  { to: '/performance', label: 'Stats' },
  { to: '/settings', label: 'Config' },
];

export default function MobileNav() {
  return (
    <nav className='fixed bottom-0 left-0 right-0 z-40 border-t border-mev-gold/20 bg-mev-white p-2 lg:hidden'>
      <div className='grid grid-cols-5 gap-1'>
        {items.map((i) => (
          <NavLink key={i.to} to={i.to} className='rounded-md px-2 py-1 text-center text-xs hover:bg-mev-green-light'>
            {i.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
