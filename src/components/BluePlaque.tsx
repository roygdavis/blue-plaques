import type { PlaqueData } from '../types';
import { getTemplateById } from '../data/achievements';
import './BluePlaque.css';

interface BluePlaqueProps {
  plaque: PlaqueData;
  /** Render at a smaller size for gallery thumbnails */
  size?: 'full' | 'mini';
}

export function BluePlaque({ plaque, size = 'full' }: BluePlaqueProps) {
  const template = getTemplateById(plaque.templateId);
  const displayName = plaque.name.trim().toUpperCase() || 'YOUR NAME';
  const dateRange =
    plaque.yearFrom && plaque.yearTo
      ? `${plaque.yearFrom}–${plaque.yearTo}`
      : plaque.yearFrom || plaque.yearTo || 'MMXXIV';

  const achievementText = template
    ? template.suffix
      ? `${template.text} ${template.suffix}`
      : template.text
    : '…';

  return (
    <div className={`plaque plaque--${size}`} aria-label={`Blue plaque for ${plaque.name}`}>
      <div className="plaque__disc">
        <div className="plaque__ring" />

        {/* Arced "MUNDANE MILESTONES" header — rendered via SVG text on a path */}
        <svg className="plaque__arc-svg" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <path
              id="top-arc"
              d="M 28,100 A 72,72 0 0,1 172,100"
            />
            <path
              id="bottom-arc"
              d="M 38,122 A 72,72 0 0,0 162,122"
            />
          </defs>
          <text className="plaque__arc-text plaque__arc-text--top">
            <textPath href="#top-arc" startOffset="50%" textAnchor="middle">
              MUNDANE MILESTONES
            </textPath>
          </text>
          <text className="plaque__arc-text plaque__arc-text--bottom">
            <textPath href="#bottom-arc" startOffset="50%" textAnchor="middle">
              SOCIETY FOR THE AGGRESSIVELY AVERAGE
            </textPath>
          </text>
        </svg>

        <div className="plaque__body">
          <div className="plaque__name">{displayName}</div>
          <div className="plaque__divider" aria-hidden="true" />
          <div className="plaque__achievement">{achievementText}</div>
          <div className="plaque__date">{dateRange}</div>
        </div>
      </div>
    </div>
  );
}
