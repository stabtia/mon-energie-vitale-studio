import { Outlet } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import MobileNav from './components/layout/MobileNav';

export default function App() {
  return (
    <div className='min-h-screen bg-mev-bg'>
      <div className='flex'>
        <Sidebar />
        <main className='min-h-screen flex-1 pb-16 lg:pb-0'>
          <TopBar />
          <div className='mx-auto max-w-7xl p-4'>
            <Outlet />
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
