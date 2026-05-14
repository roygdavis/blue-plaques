import { useState } from 'react';
import type { PlaqueData } from './types';
import { PlaqueForm } from './components/PlaqueForm';
import { Gallery } from './components/Gallery';
import { getGallery, addToGallery, removeFromGallery } from './hooks/useGallery';
import './App.css';

type Tab = 'create' | 'gallery';

function App() {
  const [tab, setTab] = useState<Tab>('create');
  const [plaques, setPlaques] = useState<PlaqueData[]>(() => getGallery());

  function handleSubmit(plaque: PlaqueData) {
    const updated = addToGallery(plaque);
    setPlaques(updated);
  }

  function handleDelete(id: string) {
    const updated = removeFromGallery(id);
    setPlaques(updated);
  }

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-header__title-group">
            <span className="app-header__medallion" aria-hidden="true">🔵</span>
            <div>
              <h1 className="app-header__title">Mundane Milestones</h1>
              <p className="app-header__tagline">
                History isn't just made by Great Men; it's made by people who finally found the
                'Scan to Email' button.
              </p>
            </div>
          </div>

          <nav className="app-tabs" role="tablist">
            <button
              role="tab"
              aria-selected={tab === 'create'}
              className={`app-tab${tab === 'create' ? ' app-tab--active' : ''}`}
              onClick={() => setTab('create')}
            >
              Create a Plaque
            </button>
            <button
              role="tab"
              aria-selected={tab === 'gallery'}
              className={`app-tab${tab === 'gallery' ? ' app-tab--active' : ''}`}
              onClick={() => setTab('gallery')}
            >
              Gallery of Mediocrity
              {plaques.length > 0 && (
                <span className="app-tab__badge">{plaques.length}</span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* ── Content ── */}
      <main className="app-main">
        {tab === 'create' && <PlaqueForm onSubmit={handleSubmit} />}
        {tab === 'gallery' && <Gallery plaques={plaques} onDelete={handleDelete} />}
      </main>

      <footer className="app-footer">
        <p>
          <em>
            "In recognition of the unremarkable things that happen to ordinary people, every
            single day, without ceremony." — The Society for the Aggressively Average
          </em>
        </p>
      </footer>
    </div>
  );
}

export default App;
