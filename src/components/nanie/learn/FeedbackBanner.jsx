import React from 'react';

const Svg = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
// Lucide: check, sparkles, x
const ICONS = {
  correct: <Svg><path d="M20 6 9 17l-5-5" /></Svg>,
  close: <Svg><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /></Svg>,
  wrong: <Svg><path d="M18 6 6 18" /><path d="m6 6 12 12" /></Svg>,
};
const STYLE = {
  correct: { bg: 'var(--green-soft)', fg: 'var(--green)', label: 'Chính xác!' },
  close: { bg: 'var(--yellow-soft)', fg: 'var(--ink)', label: 'Gần đúng!' },
  wrong: { bg: 'var(--orange-soft)', fg: 'var(--orange)', label: 'Chưa đúng' },
};

export function FeedbackBanner({ kind = 'correct', title, children, action, sheet = false, style }) {
  const s = STYLE[kind];
  return (
    <div role="status" style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', background: s.bg, borderRadius: sheet ? 0 : 12, padding: sheet ? '20px 24px' : '14px 16px', fontFamily: 'var(--font-body)', ...style }}>
      <span style={{ display: 'grid', placeItems: 'center', width: sheet ? 56 : 40, height: sheet ? 56 : 40, flexShrink: 0, borderRadius: 999, background: '#fff', color: s.fg }}>{ICONS[kind]}</span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, minWidth: 180 }}>
        <p style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: sheet ? 24 : 19, fontWeight: 800, color: s.fg, lineHeight: 1.2 }}>{title ?? s.label}</p>
        {children && <div style={{ fontSize: 15, color: kind === 'close' ? 'var(--ink)' : s.fg }}>{children}</div>}
      </div>
      {action}
    </div>
  );
}
