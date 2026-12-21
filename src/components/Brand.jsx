import React from 'react';

export function DrovaLogo({ size = 'md' }) {
  const box = size === 'sm' ? 28 : 34;
  const font = size === 'sm' ? 17 : 20;

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <img
        src="/images/app-logo.png"
        alt="DROVA logo"
        style={{
          width: box,
          height: box,
          borderRadius: 9,
          objectFit: 'cover',
          display: 'block',
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontSize: font,
          fontWeight: 800,
          letterSpacing: '-0.03em',
          color: 'var(--text)',
          lineHeight: 1,
        }}
      >
        DROVA
      </span>
    </span>
  );
}
