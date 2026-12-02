import React from 'react';
import { VILLAGE } from './Illustration.jsx';

const HORIZON = [['nui', 1.0, 0], ['luy-tre', 0.92, 0], ['dinh', 0.82, 0], ['song', 0.7, 0], ['chua', 0.9, 0], ['nha-tranh', 0.78, 0], ['luy-tre', 0.8, 1], ['nui', 0.88, 1]];
const TILE = [['dinh', 6, 8, 0.9], ['nui', 58, 2, 0.8], ['luy-tre', 32, 46, 0.85], ['chua', 78, 50, 0.9], ['song', 4, 62, 0.75], ['nha-tranh', 50, 74, 0.8]];

export function VillageBackdrop({ variant = 'pattern', base = 'assets/village/', size = 110, opacity = 1, tileWidth = 640, tileHeight = 420, align = 'bottom', style, children }) {
  const ref = React.useRef(null);
  const [box, setBox] = React.useState({ w: 1200, h: 600 });
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el); return () => ro.disconnect();
  }, []);
  const img = (name, h, flip, key, pos) => {
    const a = VILLAGE[name];
    return <img key={key} src={base + a.file} alt="" aria-hidden="true" draggable={false}
      style={{ position: 'absolute', height: h, width: 'auto', transform: flip ? 'scaleX(-1)' : undefined, pointerEvents: 'none', userSelect: 'none', ...pos }} />;
  };
  let layer = [];
  if (variant === 'horizon') {
    // repeat the row until it fills the width
    const items = []; let x = -size * 0.2, i = 0;
    while (x < box.w + size) {
      const [n, s, f] = HORIZON[i % HORIZON.length]; const h = size * s; const w = h * VILLAGE[n].ratio;
      items.push(img(n, h, f, 'h' + i, { left: x, [align]: 0 })); x += w * 0.78; i++;
    }
    layer = items;
  } else {
    const cols = Math.ceil(box.w / tileWidth) + 1, rows = Math.ceil(box.h / tileHeight) + 1;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const off = r % 2 ? tileWidth / 2 : 0;
      TILE.forEach(([n, px, py, s], k) => layer.push(img(n, size * s, (r + c + k) % 2 === 1, r + '-' + c + '-' + k,
        { left: c * tileWidth - off + (px / 100) * tileWidth, top: r * tileHeight + (py / 100) * tileHeight })));
    }
  }
  return (
    <div ref={ref} style={{ position: 'relative', overflow: 'hidden', ...style }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, opacity, pointerEvents: 'none' }}>{layer}</div>
      {children != null && <div style={{ position: 'relative' }}>{children}</div>}
    </div>
  );
}
