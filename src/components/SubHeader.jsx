import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function SubHeader({ title, subtitle, onBack }) {
  return (
    <div className="sub-header-bar">
      <div className="sub-header-left">
        <button type="button" className="back-btn" onClick={onBack} aria-label="Back">
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.15 }}>{title}</h1>
          {subtitle && <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 2 }}>{subtitle}</p>}
        </div>
      </div>
      <span className="concept-chip">Concept prototype</span>
    </div>
  );
}
