import React, { useState } from 'react';

const SAMPLE_NUMBERS = [35, 65, 85, 95, 115];

export const VedicSpeedLab: React.FC = () => {
  const [selected, setSelected] = useState<number>(65);
  const prefix = Math.floor(selected / 10);
  const nextPrefix = prefix + 1;
  const leftPart = prefix * nextPrefix;
  const result = selected * selected;

  return (
    <div className="vedic-lab">
      <div>
        <div className="eyebrow eyebrow-light">Vedic Sutra in Action · Ages 12+</div>
        <h3>Square any number ending in 5 in under 3 seconds</h3>
        <p>
          Using the sutra <em>Ekadhikena Purvena</em> (“By one more than the previous one”),
          competitive exam students solve squares mentally without touching rough paper. Pick a
          number to see the 2-step pattern:
        </p>
        <div className="vedic-choices" role="group" aria-label="Choose a number to square">
          {SAMPLE_NUMBERS.map((num) => (
            <button
              key={num}
              type="button"
              className={`vedic-chip ${selected === num ? 'active' : ''}`}
              onClick={() => setSelected(num)}
            >
              {num}²
            </button>
          ))}
        </div>
      </div>

      <div className="vedic-board" aria-live="polite">
        <div
          style={{
            fontSize: '0.78rem',
            color: '#e6b96e',
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            marginBottom: 10,
          }}
        >
          Mental Breakdown for {selected} × {selected}
        </div>
        <div className="vedic-step">
          <span style={{ color: '#c8d6d1' }}>1. Take the prefix digit(s)</span>
          <strong style={{ color: '#ffffff' }}>{prefix}</strong>
        </div>
        <div className="vedic-step">
          <span style={{ color: '#c8d6d1' }}>
            2. Multiply by one more ({prefix} × {nextPrefix})
          </span>
          <strong style={{ color: '#e6b96e' }}>{leftPart}</strong>
        </div>
        <div className="vedic-step">
          <span style={{ color: '#c8d6d1' }}>3. Always append 5 × 5</span>
          <strong style={{ color: '#e37b54' }}>25</strong>
        </div>
        <div
          className="vedic-step"
          style={{
            marginTop: 8,
            paddingTop: 14,
            borderTop: '1px solid rgba(250, 246, 238, 0.28)',
            fontSize: '1.15rem',
          }}
        >
          <span>Instant Answer</span>
          <strong style={{ color: '#ffffff' }}>
            {selected}² = {result.toLocaleString('en-IN')}
          </strong>
        </div>
      </div>
    </div>
  );
};
