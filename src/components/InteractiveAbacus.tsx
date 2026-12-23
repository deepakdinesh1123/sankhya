import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface ColumnState {
  heaven: boolean; // true = engaged (value 5)
  earth: number; // 0..4 beads engaged toward the beam
}

const INITIAL_COLUMNS: ColumnState[] = [
  { heaven: false, earth: 0 }, // Thousands
  { heaven: false, earth: 3 }, // Hundreds -> 300!
  { heaven: false, earth: 0 }, // Tens
  { heaven: false, earth: 0 }, // Ones
];

const PLACE_LABELS = ['1000s', '100s', '10s', '1s'];

export const InteractiveAbacus: React.FC = () => {
  const [columns, setColumns] = useState<ColumnState[]>(INITIAL_COLUMNS);

  const total = columns.reduce((sum, col, idx) => {
    const placeValue = Math.pow(10, 3 - idx);
    const digit = (col.heaven ? 5 : 0) + col.earth;
    return sum + digit * placeValue;
  }, 0);

  const toggleHeaven = (colIdx: number) => {
    setColumns((prev) =>
      prev.map((col, idx) => (idx === colIdx ? { ...col, heaven: !col.heaven } : col)),
    );
  };

  const clickEarthBead = (colIdx: number, beadIndex: number) => {
    // beadIndex: 0 is topmost earth bead, 3 is bottommost
    setColumns((prev) =>
      prev.map((col, idx) => {
        if (idx !== colIdx) return col;
        const targetCount = beadIndex + 1;
        const nextEarth = col.earth === targetCount ? beadIndex : targetCount;
        return { ...col, earth: nextEarth };
      }),
    );
  };

  const resetToZero = () => {
    setColumns([
      { heaven: false, earth: 0 },
      { heaven: false, earth: 0 },
      { heaven: false, earth: 0 },
      { heaven: false, earth: 0 },
    ]);
  };

  return (
    <div className="abacus-card" aria-label="Interactive Soroban Abacus demonstration">
      <div className="abacus-card-header">
        <div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: 'var(--ink-muted)',
            }}
          >
            Try the Soroban · Tap any bead
          </div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 600,
              fontSize: '1.05rem',
              marginTop: 2,
            }}
          >
            Tactile Focus vs. Passive Scrolling
          </div>
        </div>
        <div className="abacus-readout" aria-live="polite">
          {String(total).padStart(4, '0')}
        </div>
      </div>

      <div className="soroban-frame">
        {/* Heaven beads row */}
        <div className="soroban-columns">
          {columns.map((col, colIdx) => (
            <div key={`h-${colIdx}`} className="soroban-col">
              <div className="soroban-rod" />
              <div className={`soroban-heaven ${col.heaven ? 'active' : ''}`}>
                <button
                  type="button"
                  className={`soroban-bead ${col.heaven ? 'engaged' : ''}`}
                  onClick={() => toggleHeaven(colIdx)}
                  aria-label={`${PLACE_LABELS[colIdx]} heaven bead (value 5), ${col.heaven ? 'active' : 'inactive'}`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Reckoning beam */}
        <div className="soroban-beam" />

        {/* Earth beads row */}
        <div className="soroban-columns">
          {columns.map((col, colIdx) => (
            <div key={`e-${colIdx}`} className="soroban-col">
              <div className="soroban-rod" />
              <div className="soroban-earth">
                {[0, 1, 2, 3].map((beadIdx) => {
                  const isEngaged = beadIdx < col.earth;
                  return (
                    <button
                      key={beadIdx}
                      type="button"
                      className={`soroban-bead ${isEngaged ? 'engaged' : ''}`}
                      style={{
                        transform: isEngaged ? 'translateY(-4px)' : 'translateY(8px)',
                      }}
                      onClick={() => clickEarthBead(colIdx, beadIdx)}
                      aria-label={`${PLACE_LABELS[colIdx]} earth bead ${beadIdx + 1}, ${isEngaged ? 'active' : 'inactive'}`}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="soroban-col-labels">
        {PLACE_LABELS.map((label, idx) => {
          const digit = (columns[idx].heaven ? 5 : 0) + columns[idx].earth;
          return (
            <span key={label}>
              {label} · <strong style={{ color: 'var(--ink-primary)' }}>{digit}</strong>
            </span>
          );
        })}
      </div>

      <div className="abacus-footer-note">
        <span>
          Children first move real beads, then visualize them mentally — training sustained attention.
        </span>
        <button type="button" className="reset-link" onClick={resetToZero}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <RotateCcw size={14} /> Clear
          </span>
        </button>
      </div>
    </div>
  );
};
