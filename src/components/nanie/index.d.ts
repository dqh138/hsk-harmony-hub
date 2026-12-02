import * as React from 'react';

// Button
/** Duolingo-style chunky button: solid fill, 12px radius, 4px solid lip that collapses on press. One primary per screen. */
export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
  /** primary = red w/ cherry lip · secondary = white w/ line lip · success / error = feedback sheet actions · ghost = text only */
  variant?: 'primary' | 'secondary' | 'success' | 'error' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  /** renders an <a> with the same look (real link for navigation/SEO) */
  href?: string;
}
export declare function Button(props: ButtonProps): JSX.Element;

// Card
/** 12px surface. flat = calm study block · tile = clickable (4px lip) · sticker = cherry-outlined, festive zones only · sunken = inset area. */
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  variant?: 'flat' | 'tile' | 'sticker' | 'sunken';
  interactive?: boolean;
  /** pink-soft fill + pink border/lip (active nav, chosen option) */
  selected?: boolean;
  padding?: number | string;
  as?: keyof JSX.IntrinsicElements;
  children?: React.ReactNode;
}
export declare function Card(props: CardProps): JSX.Element;

// ProgressBar
/** Chunky pill progress (16px default) with a glossy highlight stripe. */
export interface ProgressBarProps {
  value?: number;
  max?: number;
  label?: string;
  detail?: string;
  height?: number;
  color?: string;
  style?: React.CSSProperties;
}
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;

// Sticker
/**
 * Fictional-style decoration. ONLY on home, reward and 5/5 screens — never inside lessons, listening, exams.
 * burst = cherry-outlined starburst · tilt = pill label rotated · bubble = speech bubble · seal = red 印章 stamp
 */
export interface StickerProps {
  variant?: 'burst' | 'tilt' | 'bubble' | 'seal';
  /** degrees, −10…10 */
  rotate?: number;
  /** burst diameter px (default 120) */
  size?: number;
  color?: 'yellow' | 'pink' | 'red' | 'white';
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Sticker(props: StickerProps): JSX.Element;

// Illustration
/** Village sticker illustration (Northern Vietnam village, chibi sticker style, cherry-brown outline). Use as icon or decoration. */
export interface IllustrationProps {
  name?: 'dinh' | 'chua' | 'nha-tranh' | 'song' | 'nui' | 'luy-tre';
  /** height in px; width follows the asset ratio */
  size?: number;
  /** path to assets/village/ relative to the page, e.g. "../../assets/village/" */
  base?: string;
  flip?: boolean;
  alt?: string;
  style?: React.CSSProperties;
}
export declare function Illustration(props: IllustrationProps): JSX.Element;
export declare const VILLAGE: Record<string, { file: string; label: string; ratio: number }>;

// VillageBackdrop
/**
 * Background made from the village stickers — scaled and repeated to fit any box.
 * pattern = staggered repeating tile (use low opacity behind content) · horizon = a row of landmarks along one edge.
 * Festive zones only (home, rewards, empty states) — never behind lesson content.
 */
export interface VillageBackdropProps {
  variant?: 'pattern' | 'horizon';
  /** path to assets/village/ relative to the page */
  base?: string;
  /** base sticker height px */
  size?: number;
  /** 0–1, applies to the illustration layer only */
  opacity?: number;
  tileWidth?: number;
  tileHeight?: number;
  /** horizon: which edge the row sits on */
  align?: 'bottom' | 'top';
  style?: React.CSSProperties;
  children?: React.ReactNode;
}
export declare function VillageBackdrop(props: VillageBackdropProps): JSX.Element;

// ChoiceTile
/** Answer option in a lesson (multiple choice). Pink when selected, green/orange after checking. */
export interface ChoiceTileProps {
  /** keyboard hint 1–4 */
  index?: number;
  children: React.ReactNode;
  /** secondary line, e.g. pinyin */
  sub?: string;
  state?: 'idle' | 'selected' | 'correct' | 'wrong';
  /** render children as study hanzi (LXGW WenKai, 28px) */
  hanzi?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}
export declare function ChoiceTile(props: ChoiceTileProps): JSX.Element;

// DialogueBubble
/** Role-play bubble. Character left (white, line border); learner right (red). Calm — no stickers. */
export interface DialogueBubbleProps {
  speaker: string;
  avatar?: React.ReactNode;
  hanzi: string;
  pinyin?: string;
  meaning?: string;
  self?: boolean;
  style?: React.CSSProperties;
}
export declare function DialogueBubble(props: DialogueBubbleProps): JSX.Element;

// FeedbackBanner
/** Answer feedback. Always icon + text. "wrong" is orange, never brand red. sheet = full-width bottom bar in a lesson. */
export interface FeedbackBannerProps {
  kind?: 'correct' | 'close' | 'wrong';
  /** default: Chính xác! / Gần đúng! / Chưa đúng */
  title?: string;
  children?: React.ReactNode;
  /** e.g. <Button variant="success">Tiếp tục</Button> */
  action?: React.ReactNode;
  sheet?: boolean;
  style?: React.CSSProperties;
}
export declare function FeedbackBanner(props: FeedbackBannerProps): JSX.Element;

// HanziBlock
/** pinyin → 汉字 (LXGW WenKai) → Hán Việt · nghĩa. Calm: no effects. */
export interface HanziBlockProps {
  hanzi: string;
  pinyin?: string;
  hanViet?: string;
  meaning?: string;
  /** sentence 26 · word 44 · hero 96 */
  size?: 'sentence' | 'word' | 'hero';
  align?: 'left' | 'center';
  style?: React.CSSProperties;
}
export declare function HanziBlock(props: HanziBlockProps): JSX.Element;

// HskBadge
/** HSK level pill — --hskN fill, white bold text. */
export interface HskBadgeProps { level: number; size?: 'sm' | 'md'; style?: React.CSSProperties; }
export declare function HskBadge(props: HskBadgeProps): JSX.Element;

// StampRow
export type StampKey = 'recognize' | 'listen' | 'speak' | 'root' | 'retain';
/** 5 印章 per word: 认 听 说 拆 记. Earned = red seal, cherry rim, −6°. Not yet = dashed. */
export interface StampRowProps {
  earned?: StampKey[];
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
  /** slam-in animation for earned stamps (reward screen) */
  animate?: boolean;
  style?: React.CSSProperties;
}
export declare function StampRow(props: StampRowProps): JSX.Element;
export declare const STAMPS: { key: StampKey; hanzi: string; label: string; hint: string }[];

// WordCard
export interface Collocation { phrase: string; meaning: string; share?: number; }
/** Vocabulary tile: HanziBlock, HSK badge, 5-stamp row, "Hay đi với" collocations. */
export interface WordCardProps {
  hanzi: string;
  pinyin: string;
  hanViet?: string;
  meaning: string;
  level: number;
  earned?: StampKey[];
  collocations?: Collocation[];
  onClick?: () => void;
  style?: React.CSSProperties;
}
export declare function WordCard(props: WordCardProps): JSX.Element;
