import React from 'react';

const STATES = {
  idle: { bg: '#fff', border: 'var(--line)', lip: 'var(--line-strong)', key: 'var(--ink-soft)', keyBorder: 'var(--line)' },
  selected: { bg: 'var(--pink-soft)', border: 'var(--pink)', lip: 'var(--pink)', key: 'var(--red)', keyBorder: 'var(--pink)' },
  correct: { bg: 'var(--green-soft)', border: 'var(--green-bright)', lip: 'var(--green-bright)', key: 'var(--green)', keyBorder: 'var(--green-bright)' },
  wrong: { bg: 'var(--orange-soft)', border: 'var(--orange)', lip: 'var(--orange)', key: 'var(--orange)', keyBorder: 'var(--orange)' },
};

export function ChoiceTile({ index, children, sub, state = 'idle', disabled = false, onClick, hanzi = false, style }) {
  const s = STATES[state];
  const [down, setDown] = React.useState(false);
  return (
    <button type="button" disabled={disabled} onClick={onClick}
      onMouseDown={() => setDown(true)} onMouseUp={() => setDown(false)} onMouseLeave={() => setDown(false)}
      style={{ display: 'flex', alignItems: 'center', gap: 14, width: '100%', textAlign: 'left', padding: '14px 16px', borderRadius: 12,
        border: '2px solid ' + s.border, background: s.bg, boxShadow: down ? '0 0 0 ' + s.lip : '0 4px 0 ' + s.lip,
        transform: down ? 'translateY(4px)' : 'none', marginBottom: 4, cursor: disabled ? 'default' : 'pointer',
        fontFamily: 'var(--font-body)', color: 'var(--ink)', transition: 'transform var(--dur-press), box-shadow var(--dur-press), background var(--dur-fast)', ...style }}>
      {index != null && <span style={{ display: 'grid', placeItems: 'center', width: 30, height: 30, flexShrink: 0, borderRadius: 8, border: '2px solid ' + s.keyBorder, fontSize: 14, fontWeight: 800, color: s.key }}>{index}</span>}
      <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span lang={hanzi ? 'zh-CN' : undefined} style={{ fontFamily: hanzi ? 'var(--font-hanzi)' : 'var(--font-body)', fontSize: hanzi ? 28 : 17, fontWeight: hanzi ? 400 : 600, lineHeight: 1.3 }}>{children}</span>
        {sub && <span style={{ fontSize: 14, color: 'var(--ink-soft)' }}>{sub}</span>}
      </span>
    </button>
  );
}
