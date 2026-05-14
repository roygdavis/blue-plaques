import { useState } from 'react';
import type { PlaqueData, AchievementCategory } from '../types';
import {
  ACHIEVEMENT_TEMPLATES,
  ACHIEVEMENT_CATEGORIES,
} from '../data/achievements';
import { BluePlaque } from './BluePlaque';
import './PlaqueForm.css';

interface PlaqueFormProps {
  onSubmit: (plaque: PlaqueData) => void;
}

const CURRENT_YEAR = new Date().getFullYear().toString();

export function PlaqueForm({ onSubmit }: PlaqueFormProps) {
  const [name, setName] = useState('');
  const [yearFrom, setYearFrom] = useState(CURRENT_YEAR);
  const [yearTo, setYearTo] = useState(CURRENT_YEAR);
  const [category, setCategory] = useState<AchievementCategory>(ACHIEVEMENT_CATEGORIES[0]);
  const [templateId, setTemplateId] = useState(
    ACHIEVEMENT_TEMPLATES.find((t) => t.category === ACHIEVEMENT_CATEGORIES[0])?.id ?? ''
  );
  const [submitted, setSubmitted] = useState(false);

  const filteredTemplates = ACHIEVEMENT_TEMPLATES.filter((t) => t.category === category);

  const previewPlaque: PlaqueData = {
    id: 'preview',
    name,
    yearFrom,
    yearTo,
    templateId,
    createdAt: Date.now(),
  };

  function handleCategoryChange(cat: AchievementCategory) {
    setCategory(cat);
    const first = ACHIEVEMENT_TEMPLATES.find((t) => t.category === cat);
    if (first) setTemplateId(first.id);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !templateId) return;
    const plaque: PlaqueData = {
      id: crypto.randomUUID(),
      name: name.trim(),
      yearFrom,
      yearTo,
      templateId,
      createdAt: Date.now(),
    };
    onSubmit(plaque);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  }

  return (
    <div className="form-layout">
      {/* ── Left: form ── */}
      <form className="plaque-form" onSubmit={handleSubmit} noValidate>
        <h2 className="form-heading">Immortalise the Ordinary</h2>

        <label className="field">
          <span className="field__label">Full Name *</span>
          <input
            className="field__input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Kevin Smith"
            maxLength={60}
            required
          />
        </label>

        <div className="field-row">
          <label className="field">
            <span className="field__label">From Year</span>
            <input
              className="field__input"
              type="number"
              value={yearFrom}
              onChange={(e) => setYearFrom(e.target.value)}
              min="1900"
              max="2099"
              step="1"
            />
          </label>
          <label className="field">
            <span className="field__label">To Year</span>
            <input
              className="field__input"
              type="number"
              value={yearTo}
              onChange={(e) => setYearTo(e.target.value)}
              min="1900"
              max="2099"
              step="1"
            />
          </label>
        </div>

        <fieldset className="field">
          <legend className="field__label">Category</legend>
          <div className="category-pills">
            {ACHIEVEMENT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill${cat === category ? ' pill--active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="field">
          <span className="field__label">Achievement *</span>
          <div className="template-list">
            {filteredTemplates.map((t) => (
              <label key={t.id} className={`template-option${t.id === templateId ? ' template-option--selected' : ''}`}>
                <input
                  type="radio"
                  name="achievement"
                  value={t.id}
                  checked={t.id === templateId}
                  onChange={() => setTemplateId(t.id)}
                />
                <span className="template-option__text">
                  {t.text}
                  {t.suffix && <em className="template-option__suffix"> {t.suffix}</em>}
                </span>
              </label>
            ))}
          </div>
        </label>

        <button
          className={`submit-btn${submitted ? ' submit-btn--success' : ''}`}
          type="submit"
          disabled={!name.trim() || !templateId}
        >
          {submitted ? '✓ Added to the Gallery!' : 'Cast in Blue — Add to Gallery'}
        </button>
      </form>

      {/* ── Right: live preview ── */}
      <div className="form-preview">
        <p className="form-preview__label">Live Preview</p>
        <BluePlaque plaque={previewPlaque} size="full" />
      </div>
    </div>
  );
}
