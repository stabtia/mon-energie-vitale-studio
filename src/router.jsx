import { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import App from './App';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Studio = lazy(() => import('./pages/Studio'));
const Benchmark = lazy(() => import('./pages/Benchmark'));
const HooksGenerator = lazy(() => import('./pages/HooksGenerator'));
const AvatarVideo = lazy(() => import('./pages/AvatarVideo'));
const PostCreator = lazy(() => import('./pages/PostCreator'));
const StoryCreator = lazy(() => import('./pages/StoryCreator'));
const CarouselCreator = lazy(() => import('./pages/CarouselCreator'));
const Calendar = lazy(() => import('./pages/Calendar'));
const Library = lazy(() => import('./pages/Library'));
const Performance = lazy(() => import('./pages/Performance'));
const Budget = lazy(() => import('./pages/Budget'));
const Settings = lazy(() => import('./pages/Settings'));

const withSuspense = (element) => (
  <Suspense fallback={<div className='rounded-xl bg-mev-white p-4 text-sm'>Chargement de la page...</div>}>
    {element}
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: withSuspense(<Dashboard />) },
      { path: 'studio', element: withSuspense(<Studio />) },
      { path: 'benchmark', element: withSuspense(<Benchmark />) },
      { path: 'hooks-generator', element: withSuspense(<HooksGenerator />) },
      { path: 'avatar-video', element: withSuspense(<AvatarVideo />) },
      { path: 'post-creator', element: withSuspense(<PostCreator />) },
      { path: 'story-creator', element: withSuspense(<StoryCreator />) },
      { path: 'carousel-creator', element: withSuspense(<CarouselCreator />) },
      { path: 'calendar', element: withSuspense(<Calendar />) },
      { path: 'library', element: withSuspense(<Library />) },
      { path: 'performance', element: withSuspense(<Performance />) },
      { path: 'budget', element: withSuspense(<Budget />) },
      { path: 'settings', element: withSuspense(<Settings />) },
    ],
  },
]);
