import React from 'react';

function starPolygon(points, inner) {
  const p = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner * 50 : 50, a = (Math.PI * i) / points - Math.PI / 2;
    p.push((50 + r * Math.cos(a)).toFixed(1) + '% ' + (50 + r * Math.sin(a)).toFixed(1) + '%');
  }
  return 'polygon(' + p.join(',') + ')';
}
const STAR = starPolygon(14, 0.78);
const isHan = (s) => typeof s === 'string' && /[\u4e00-\u9fff]/.test(s);

export function Sticker({ variant = 'burst', rotate, size = 120, color = 'yellow', children, style }) {
  const fill = { yellow: 'var(--yellow)', pink: 'var(--pink)', red: 'var(--red)', white: '#fff' }[color] || color;
  const ink = color === 'red' ? '#fff' : 'var(--cherry)';
  const font = isHan(children) ? 'var(--font-hanzi-display)' : 'var(--font-display)';
  if (variant === 'burst') {
    return (
      <span style={{ position: 'relative', display: 'inline-grid', placeItems: 'center', width: size, height: size, transform: 'rotate(' + (rotate ?? -8) + 'deg)', ...style }}>
        <span style={{ position: 'absolute', inset: 0, background: 'var(--cherry)', clipPath: STAR }} />
        <span style={{ position: 'absolute', inset: 4, background: fill, clipPath: STAR }} />
        <span style={{ position: 'relative', fontFamily: font, fontWeight: 800, fontSize: Math.round(size * 0.22), lineHeight: 1, color: ink, textAlign: 'center' }}>{children}</span>
      </span>
    );
  }
  if (variant === 'tilt') {
    return <span style={{ display: 'inline-block', whiteSpace: 'nowrap', transform: 'rotate(' + (rotate ?? 6) + 'deg)', borderRadius: 999, border: '2px solid var(--cherry)', background: fill === 'var(--yellow)' ? 'var(--pink)' : fill, padding: '6px 18px', fontFamily: font, fontWeight: 800, fontSize: 18, color: ink, ...style }}>{children}</span>;
  }
  if (variant === 'seal') {
    return <span lang="zh-CN" style={{ display: 'inline-grid', placeItems: 'center', minWidth: 56, padding: '6px 10px', transform: 'rotate(' + (rotate ?? -6) + 'deg)', borderRadius: 12, border: '3px solid var(--cherry)', background: 'var(--red)', color: '#fff', fontFamily: 'var(--font-hanzi-display)', fontSize: 26, lineHeight: 1.1, boxShadow: '0 4px 0 var(--cherry)', ...style }}>{children}</span>;
  }
  return (
    <span style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', transform: rotate ? 'rotate(' + rotate + 'deg)' : undefined, border: '3px solid var(--cherry)', background: '#fff', color: 'var(--ink)', borderRadius: 12, padding: '12px 18px', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 16, boxShadow: 'var(--lip-sticker)', ...style }}>
      {children}
      <span aria-hidden="true" style={{ position: 'absolute', left: 24, bottom: -11, width: 16, height: 16, background: '#fff', borderRight: '3px solid var(--cherry)', borderBottom: '3px solid var(--cherry)', transform: 'rotate(45deg)' }} />
    </span>
  );
}
