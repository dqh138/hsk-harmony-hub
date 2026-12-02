import React from 'react';

export function Card({ variant = 'flat', interactive = false, selected = false, padding = 20, as = 'div', children, style, onClick, ...rest }) {
  const Tag = as;
  const [hover, setHover] = React.useState(false);
  const v = {
    flat: { background: '#fff', border: '2px solid var(--line)', boxShadow: 'none' },
    tile: { background: hover ? 'var(--paper)' : '#fff', border: '2px solid var(--line)', boxShadow: 'var(--lip-tile)' },
    sticker: { background: '#fff', border: '3px solid var(--cherry)', boxShadow: 'var(--lip-sticker)' },
    sunken: { background: 'var(--sunken)', border: '2px solid transparent', boxShadow: 'none' },
  }[variant];
  const sel = selected ? { background: 'var(--pink-soft)', border: '2px solid var(--pink)', boxShadow: '0 4px 0 var(--pink)' } : {};
  return (
    <Tag onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ borderRadius: 12, padding, color: 'var(--ink)', cursor: interactive || onClick ? 'pointer' : undefined, transition: 'background var(--dur-fast)', ...v, ...sel, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
