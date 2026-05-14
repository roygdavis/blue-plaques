import type { PlaqueData } from '../types';
import { getTemplateById } from '../data/achievements';
import { BluePlaque } from './BluePlaque';
import './Gallery.css';

interface GalleryProps {
  plaques: PlaqueData[];
  onDelete: (id: string) => void;
}

export function Gallery({ plaques, onDelete }: GalleryProps) {
  if (plaques.length === 0) {
    return (
      <div className="gallery-empty">
        <p className="gallery-empty__title">The Gallery Awaits</p>
        <p className="gallery-empty__sub">
          No mediocrity has been immortalised yet. Use the <strong>Create</strong> tab to cast
          the first plaque.
        </p>
      </div>
    );
  }

  return (
    <div className="gallery">
      <h2 className="gallery-heading">Gallery of Mediocrity</h2>
      <p className="gallery-subheading">{plaques.length} achievement{plaques.length !== 1 ? 's' : ''} preserved for posterity</p>
      <div className="gallery-grid">
        {plaques.map((plaque) => {
          const template = getTemplateById(plaque.templateId);
          return (
            <div key={plaque.id} className="gallery-item">
              <BluePlaque plaque={plaque} size="mini" />
              <div className="gallery-item__meta">
                <span className="gallery-item__name">{plaque.name}</span>
                {template && (
                  <span className="gallery-item__category">{template.category}</span>
                )}
              </div>
              <button
                className="gallery-item__delete"
                onClick={() => onDelete(plaque.id)}
                title="Remove from gallery"
                aria-label={`Remove ${plaque.name} from gallery`}
              >
                ×
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
