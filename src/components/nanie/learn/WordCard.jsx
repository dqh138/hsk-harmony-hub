import React from 'react';
import { HanziBlock } from './HanziBlock.jsx';
import { HskBadge } from './HskBadge.jsx';
import { StampRow } from './StampRow.jsx';

export function WordCard({ hanzi, pinyin, hanViet, meaning, level, earned = [], collocations = [], onClick, style }) {
  const [hover, setHover] = React.useState(false);
  return (
    <article onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ borderRadius: 12, border: '2px solid var(--line)', background: hover && onClick ? 'var(--paper)' : '#fff', padding: 20, boxShadow: 'var(--lip-tile)', fontFamily: 'var(--font-body)', cursor: onClick ? 'pointer' : undefined, ...style }}>
      <header style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <HanziBlock hanzi={hanzi} pinyin={pinyin} hanViet={hanViet} meaning={meaning} />
        <HskBadge level={level} size="sm" />
      </header>
      <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, borderTop: '2px solid var(--sunken)', paddingTop: 14 }}>
        <StampRow earned={earned} size="sm" />
        <span style={{ fontSize: 14, fontWeight: 800, color: earned.length === 5 ? 'var(--red)' : 'var(--ink-soft)' }}>{earned.length}/5</span>
      </div>
      {collocations.length > 0 && (
        <section style={{ marginTop: 14 }}>
          <h4 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 800, color: 'var(--ink)' }}>Hay đi với</h4>
          <ul style={{ margin: '6px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {collocations.map((c) => (
              <li key={c.phrase} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 14 }}>
                <span lang="zh-CN" style={{ fontFamily: 'var(--font-hanzi)', fontSize: 18, color: 'var(--ink)' }}>{c.phrase}</span>
                <span style={{ flex: 1, color: 'var(--ink-soft)' }}>{c.meaning}</span>
                {c.share != null && (
                  <span style={{ width: 72 }} aria-label={c.share + '%'}>
                    <span style={{ display: 'block', height: 8, borderRadius: 999, background: 'var(--sunken)' }}>
                      <span style={{ display: 'block', height: '100%', width: c.share + '%', borderRadius: 999, background: 'var(--pink)' }} />
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
