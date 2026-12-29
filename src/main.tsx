import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';

/**
 * Three front doors, one codebase:
 *   /            → the portfolio home page (default)
 *   /?city       → GitHub as a 3D city
 *   /?drive      → the drivable 3D island
 *   /?classic    → the original scroll-driven portfolio
 * Each is its own lazy chunk, so none pays for the others.
 */
const params = new URLSearchParams(window.location.search);

const Home = lazy(() => import('./home/Home'));
const CityPage = lazy(() => import('./site/CityPage'));
const ClassicApp = lazy(() => import('./App'));
const DriveApp = lazy(() => import('./drive/DriveApp'));

const Door = params.has('drive') ? DriveApp : params.has('classic') ? ClassicApp : params.has('city') ? CityPage : Home;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={null}>
      <Door />
    </Suspense>
  </StrictMode>,
);
