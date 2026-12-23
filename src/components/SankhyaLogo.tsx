import React from 'react';
import { ACADEMY_CONFIG } from '../config/academy';

interface SankhyaLogoProps {
  variant?: 'full' | 'mark';
  tone?: 'dark' | 'light';
  size?: number;
}

export const SankhyaLogo: React.FC<SankhyaLogoProps> = ({
  variant = 'full',
  tone = 'dark',
  size = 40,
}) => {
  const titleColor = tone === 'light' ? '#FAF6EE' : '#1A2421';
  const subColor = tone === 'light' ? '#C8D6D1' : '#586662';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: Math.round(size * 0.28),
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill="#1F4E46" />
        <rect
          x="10"
          y="12"
          width="44"
          height="40"
          rx="6"
          stroke="#FAF6EE"
          strokeWidth="3"
        />
        <line x1="10" y1="25" x2="54" y2="25" stroke="#C78A2E" strokeWidth="2.5" />
        <line
          x1="22"
          y1="13"
          x2="22"
          y2="51"
          stroke="#FAF6EE"
          strokeWidth="2"
          strokeOpacity="0.65"
        />
        <line
          x1="32"
          y1="13"
          x2="32"
          y2="51"
          stroke="#FAF6EE"
          strokeWidth="2"
          strokeOpacity="0.65"
        />
        <line
          x1="42"
          y1="13"
          x2="42"
          y2="51"
          stroke="#FAF6EE"
          strokeWidth="2"
          strokeOpacity="0.65"
        />
        <ellipse cx="22" cy="19" rx="4.2" ry="2.8" fill="#FAF6EE" />
        <ellipse cx="32" cy="21" rx="4.2" ry="2.8" fill="#E37B54" />
        <ellipse cx="42" cy="19" rx="4.2" ry="2.8" fill="#FAF6EE" />
        <ellipse cx="22" cy="43" rx="4.2" ry="2.8" fill="#FAF6EE" />
        <ellipse cx="32" cy="36" rx="4.2" ry="2.8" fill="#E37B54" />
        <ellipse cx="32" cy="43" rx="4.2" ry="2.8" fill="#FAF6EE" />
        <ellipse cx="42" cy="31" rx="4.2" ry="2.8" fill="#E37B54" />
        <ellipse cx="42" cy="38" rx="4.2" ry="2.8" fill="#E37B54" />
      </svg>

      {variant === 'full' && (
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: Math.round(size * 0.52),
              color: titleColor,
              letterSpacing: '-0.02em',
            }}
          >
            {ACADEMY_CONFIG.name}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: Math.max(10, Math.round(size * 0.24)),
              color: subColor,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              marginTop: 2,
            }}
          >
            Abacus &amp; Vedic Maths
          </span>
        </span>
      )}
    </span>
  );
};
