import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../lib/constants';

export default function Sidebar() {
  return (
    <aside className='hidden w-64 border-r border-mev-gold/20 bg-mev-white p-4 lg:block'>
      <h1 className='mb-4 text-lg font-bold text-mev-green'>Mon Énergie Vitale</h1>
      <nav className='space-y-1'>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `block rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-mev-green text-mev-white' : 'hover:bg-mev-green-light'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
