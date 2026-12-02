import React from 'react';

export function ProgressBar({ value = 0, max = 100, label, detail, height = 16, color = 'var(--red)', style }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, ...style }}>
      {(label || detail) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 14, fontFamily: 'var(--font-body)' }}>
          {label && <span style={{ fontWeight: 700, color: 'var(--ink)' }}>{label}</span>}
          {detail && <span style={{ fontWeight: 600, color: 'var(--ink-soft)' }}>{detail}</span>}
        </div>
      )}
      <div role="progressbar" aria-valuenow={value} aria-valuemax={max} style={{ height, borderRadius: 999, background: 'var(--sunken)', overflow: 'hidden' }}>
        <div style={{ position: 'relative', width: pct + '%', minWidth: pct > 0 ? height : 0, height: '100%', borderRadius: 999, background: color, transition: 'width 400ms var(--ease-out)' }}>
          <span style={{ position: 'absolute', left: height / 2, right: height / 2, top: Math.round(height * 0.22), height: Math.max(3, Math.round(height * 0.22)), borderRadius: 999, background: 'rgb(255 255 255 / .3)' }} />
        </div>
      </div>
    </div>
  );
}
