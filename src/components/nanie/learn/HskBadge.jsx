import React from 'react';

// Cấp HSK 3.0: 1–6, và 7 là nhóm gộp cấp 7–9.
export function HskBadge({ level, size = 'md', style }) {
  const bg = level >= 1 && level <= 7 ? 'var(--hsk' + level + ')' : 'var(--ink-soft)';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap', borderRadius: 999, padding: size === 'sm' ? '2px 10px' : '4px 12px',
      fontSize: size === 'sm' ? 12 : 13, fontWeight: 800, lineHeight: 1.4, fontFamily: 'var(--font-body)', background: bg, color: '#fff', ...style }}>HSK {level === 7 ? '7–9' : level}</span>
  );
}
