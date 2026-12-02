import React from 'react';

const SIZE = { sentence: 26, word: 44, hero: 96 };

export function HanziBlock({ hanzi, pinyin, hanViet, meaning, size = 'word', align = 'left', style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, textAlign: align, alignItems: align === 'center' ? 'center' : 'flex-start', ...style }}>
      {pinyin && <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: size === 'hero' ? 20 : 15, fontWeight: 500, color: 'var(--ink-soft)' }}>{pinyin}</p>}
      <p lang="zh-CN" style={{ margin: 0, fontFamily: 'var(--font-hanzi)', fontSize: SIZE[size], lineHeight: 1.2, color: 'var(--ink)' }}>{hanzi}</p>
      {(hanViet || meaning) && (
        <p style={{ margin: '4px 0 0', fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.5 }}>
          {hanViet && <span style={{ fontWeight: 700, color: 'var(--red)' }}>{hanViet}</span>}
          {hanViet && meaning && <span style={{ color: 'var(--ink-faint)' }}> · </span>}
          {meaning && <span style={{ color: 'var(--ink-soft)' }}>{meaning}</span>}
        </p>
      )}
    </div>
  );
}
