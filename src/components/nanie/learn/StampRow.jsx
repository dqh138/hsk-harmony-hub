import React from 'react';

export const STAMPS = [
  { key: 'recognize', hanzi: '认', label: 'Nhận', hint: 'Đọc thấy trong câu là hiểu' },
  { key: 'listen', hanzi: '听', label: 'Nghe', hint: 'Nghe ra và viết đúng chữ' },
  { key: 'speak', hanzi: '说', label: 'Nói', hint: 'Dùng được khi nói, phát âm đạt' },
  { key: 'root', hanzi: '拆', label: 'Hiểu gốc', hint: 'Hiểu cấu tạo qua Hán Việt' },
  { key: 'retain', hanzi: '记', label: 'Nhớ lâu', hint: 'Vẫn nhớ sau nhiều ngày' },
];

export function StampRow({ earned = [], size = 'md', showLabels = false, animate = false, style }) {
  const done = new Set(earned);
  const dim = { sm: 30, md: 44, lg: 60 }[size];
  return (
    <ul aria-label={'Đã đạt ' + done.size + '/5 con dấu'} style={{ display: 'flex', alignItems: 'flex-start', gap: size === 'lg' ? 14 : 8, margin: 0, padding: 0, listStyle: 'none', ...style }}>
      {STAMPS.map((s, i) => {
        const on = done.has(s.key);
        return (
          <li key={s.key} title={s.label + ': ' + s.hint} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <span lang="zh-CN" style={{
              display: 'grid', placeItems: 'center', width: dim, height: dim, borderRadius: size === 'sm' ? 8 : 12,
              fontFamily: 'var(--font-hanzi)', fontSize: Math.round(dim * 0.52),
              border: on ? '2px solid var(--cherry)' : '2px dashed var(--line-strong)',
              background: on ? 'var(--red)' : '#fff', color: on ? '#fff' : 'var(--ink-faint)',
              transform: on ? 'rotate(-6deg)' : 'none', boxShadow: on ? '0 3px 0 var(--cherry)' : 'none',
              animation: on && animate ? 'nanie-stamp var(--dur-stamp) var(--ease-bounce) ' + (i * 120) + 'ms both' : undefined,
            }}>{s.hanzi}</span>
            {showLabels && <span style={{ fontSize: 13, fontWeight: 600, color: on ? 'var(--ink)' : 'var(--ink-soft)', fontFamily: 'var(--font-body)' }}>{s.label}</span>}
          </li>
        );
      })}
    </ul>
  );
}
