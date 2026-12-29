import { RepoCity } from './city/RepoCity';
import './site.css';

// Scope the city's base styles before first paint.
document.documentElement.classList.add('site');

/** The 3D GitHub city on its own page. */
export default function CityPage() {
  return (
    <main>
      <p className="wrap city-back">
        <a className="btn btn--sm" href="./">
          ← Back to portfolio
        </a>
      </p>
      <RepoCity />
    </main>
  );
}
