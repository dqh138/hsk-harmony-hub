import React from 'react';

export function DialogueBubble({ speaker, avatar, hanzi, pinyin, meaning, self = false, style }) {
  const sub = self ? 'rgb(255 255 255 / .88)' : 'var(--ink-soft)';
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, flexDirection: self ? 'row-reverse' : 'row', fontFamily: 'var(--font-body)', ...style }}>
      <span aria-hidden="true" style={{ display: 'grid', placeItems: 'center', width: 44, height: 44, flexShrink: 0, borderRadius: 999, border: '2px solid var(--line)', background: self ? 'var(--pink-soft)' : '#fff', fontFamily: 'var(--font-hanzi-ui)', fontSize: 18, fontWeight: 700, color: 'var(--ink)', overflow: 'hidden' }}>
        {avatar ?? speaker.slice(0, 1)}
      </span>
      <div style={{ maxWidth: '78%', borderRadius: 12, padding: '10px 16px', border: '2px solid ' + (self ? 'var(--red)' : 'var(--line)'),
        borderBottomRightRadius: self ? 2 : 12, borderBottomLeftRadius: self ? 12 : 2,
        background: self ? 'var(--red)' : '#fff', color: self ? '#fff' : 'var(--ink)' }}>
        <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: sub }}>{speaker}</p>
        {pinyin && <p style={{ margin: 0, fontSize: 14, color: sub }}>{pinyin}</p>}
        <p lang="zh-CN" style={{ margin: 0, fontFamily: 'var(--font-hanzi)', fontSize: 24, lineHeight: 1.4 }}>{hanzi}</p>
        {meaning && <p style={{ margin: '2px 0 0', fontSize: 15, color: sub }}>{meaning}</p>}
      </div>
    </div>
  );
}
