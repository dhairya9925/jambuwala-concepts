import React, { useMemo, useState } from 'react';
import { THERAPEUTIC_DATA } from '../data/pharmaData.js';

export default function CatalogModal({ open, onClose, onOpenInquiry }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => ['All', ...THERAPEUTIC_DATA.map((g) => g.category)], []);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = [];
    THERAPEUTIC_DATA.forEach((group) => {
      if (category !== 'All' && group.category !== category) return;
      group.products.forEach((name) => {
        if (!q || name.toLowerCase().includes(q) || group.category.toLowerCase().includes(q)) {
          out.push({ category: group.category, name });
        }
      });
    });
    return out;
  }, [category, query]);

  if (!open) return null;

  return (
    <div
      className="orb-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Product Catalog"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="orb-modal-panel orb-modal-max-5xl">
        <div className="orb-modal-header">
          <div>
            <span className="orb-modal-eyebrow">12 Therapeutic Categories</span>
            <h3 className="orb-modal-title">Product Formulations Catalog</h3>
          </div>
          <button type="button" className="orb-modal-close" onClick={onClose} aria-label="Close Catalog">
            ✕
          </button>
        </div>

        <div className="orb-modal-toolbar">
          <input
            type="search"
            className="orb-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search molecule or category (e.g. Azithromycin, Pantoprazole, Cardiac)..."
          />
          <div className="orb-pill-row">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`orb-cat-pill${cat === category ? ' is-active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="orb-catalog-grid">
          {items.length === 0 ? (
            <div className="orb-empty-msg">
              No formulations matched &ldquo;{query}&rdquo;. Contact us for custom CDMO molecule development.
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.category}-${item.name}`} className="orb-catalog-card">
                <span className="orb-catalog-cat">{item.category}</span>
                <p className="orb-catalog-name">{item.name}</p>
              </div>
            ))
          )}
        </div>

        <div className="orb-modal-footer">
          <span>
            Showing {items.length} formulation{items.length === 1 ? '' : 's'}
          </span>
          <button
            type="button"
            className="exp-card-link orb-link-red"
            onClick={() => {
              onClose();
              onOpenInquiry();
            }}
          >
            Request Custom Formulation →
          </button>
        </div>
      </div>
    </div>
  );
}

