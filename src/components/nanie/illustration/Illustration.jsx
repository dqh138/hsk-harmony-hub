import React from 'react';

export const VILLAGE = {
  dinh: { file: 'village-dinh.webp', label: 'Đình làng', ratio: 900 / 722 },
  chua: { file: 'village-chua.webp', label: 'Chùa', ratio: 900 / 886 },
  'nha-tranh': { file: 'village-nha-tranh.webp', label: 'Nhà tranh', ratio: 900 / 821 },
  song: { file: 'village-song.webp', label: 'Sông, cầu tre', ratio: 900 / 769 },
  nui: { file: 'village-nui.webp', label: 'Núi đá vôi', ratio: 900 / 878 },
  'luy-tre': { file: 'village-luy-tre.webp', label: 'Lũy tre', ratio: 812 / 900 },
};

export function Illustration({ name = 'dinh', size = 120, base = 'assets/village/', flip = false, alt, style }) {
  const a = VILLAGE[name] || VILLAGE.dinh;
  return (
    <img src={base + a.file} alt={alt ?? a.label} width={Math.round(size * a.ratio)} height={size} draggable={false}
      style={{ display: 'block', width: 'auto', height: size, transform: flip ? 'scaleX(-1)' : undefined, userSelect: 'none', ...style }} />
  );
}
