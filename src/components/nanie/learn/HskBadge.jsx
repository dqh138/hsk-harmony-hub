import React from 'react';

export function HskBadge({ level, size = 'md', style }) {
  const bg = level >= 1 && level <= 6 ? 'var(--hsk' + level + ')' : 'var(--ink-soft)';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap', borderRadius: 999, padding: size === 'sm' ? '2px 10px' : '4px 12px',
      fontSize: size === 'sm' ? 12 : 13, fontWeight: 800, lineHeight: 1.4, fontFamily: 'var(--font-body)', background: bg, color: '#fff', ...style }}>HSK {level}</span>
  );
}
