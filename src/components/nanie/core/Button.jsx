import React from 'react';

const SIZES = {
  sm: { padding: '8px 16px', fontSize: 14, minHeight: 40 },
  md: { padding: '12px 24px', fontSize: 16, minHeight: 48 },
  lg: { padding: '14px 32px', fontSize: 17, minHeight: 54 },
  icon: { padding: 0, width: 48, height: 48, fontSize: 16 },
};
const VARIANTS = {
  primary: { bg: 'var(--red)', bgHover: 'var(--red-hover)', color: '#fff', border: 'transparent', lip: 'var(--cherry)' },
  secondary: { bg: '#fff', bgHover: 'var(--paper)', color: 'var(--ink)', border: 'var(--line)', lip: 'var(--line-strong)' },
  success: { bg: 'var(--green)', bgHover: '#1E8C3B', color: '#fff', border: 'transparent', lip: 'var(--green-lip)' },
  error: { bg: 'var(--orange)', bgHover: '#CF4A12', color: '#fff', border: 'transparent', lip: 'var(--orange-lip)' },
  ghost: { bg: 'transparent', bgHover: 'var(--sunken)', color: 'var(--red)', border: 'transparent', lip: null },
};

export function Button({ variant = 'primary', size = 'md', disabled = false, fullWidth = false, iconLeft, iconRight, children, style, onClick, type = 'button', href, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const [down, setDown] = React.useState(false);
  const v = VARIANTS[variant] || VARIANTS.primary;
  const off = disabled;
  const lip = !off && v.lip;
  // NanieHSK app addition: with href it renders a real <a> styled the same way.
  const Tag = href && !disabled ? 'a' : 'button';
  const tagProps = Tag === 'a' ? { href } : { type, disabled };
  return (
    <Tag {...tagProps} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => { setHover(false); setDown(false); }}
      onMouseDown={() => setDown(true)} onMouseUp={() => setDown(false)}
      style={{
        display: fullWidth ? 'flex' : 'inline-flex', width: fullWidth ? '100%' : undefined,
        alignItems: 'center', justifyContent: 'center', gap: 8, whiteSpace: 'nowrap',
        textDecoration: 'none', boxSizing: 'border-box',
        fontFamily: 'var(--font-body)', fontWeight: 700, lineHeight: 1.2, letterSpacing: '0.01em',
        borderRadius: 12, border: '2px solid ' + (off ? 'var(--line)' : v.border),
        background: off ? 'var(--sunken)' : (hover ? v.bgHover : v.bg), color: off ? 'var(--ink-faint)' : v.color,
        cursor: off ? 'not-allowed' : 'pointer',
        boxShadow: lip ? (down ? '0 0 0 ' + v.lip : '0 4px 0 ' + v.lip) : 'none',
        transform: lip && down ? 'translateY(4px)' : 'none',
        marginBottom: lip ? 4 : 0,
        transition: 'transform var(--dur-press) ease-out, box-shadow var(--dur-press) ease-out, background var(--dur-fast)',
        ...SIZES[size], ...style,
      }} {...rest}>
      {iconLeft}{children}{iconRight}
    </Tag>
  );
}
