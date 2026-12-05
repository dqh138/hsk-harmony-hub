import { useId, useState } from "react";
import { speakHanzi } from "@/lib/speech";
import { useColloc } from "./Colloc";

/*
  Biểu đồ trang Ghép từ (kiểu "cây + thẻ"): chữ ở trên, hàng nút lọc theo âm đọc và nhóm nghĩa (kèm %),
  bên dưới là thẻ từng nhóm nghĩa liệt kê từ ghép, % và thanh tỷ lệ. Chữ nhiều âm thì tổng quan theo âm trước.
*/

export interface Word { w: string; py: string; vi: string; pct: number; hsk: number | null }
export interface Group { label: string; pct: number; words: Word[]; /** vị trí nhóm trong dữ liệu gốc, để giữ màu khi lọc */ ci?: number }
export interface CharData { c: string; py: string; hsk: number | null; groups: Group[]; src: string }

export const COLORS = ["#D31E2A", "#2F6AA3", "#C98A12", "#3A8A5F", "#7B4FA0", "#B5547A"];
export const OTHER = "#9A8783";
const INK = "#3A1215";
/** màu cho từng âm (thứ tự theo % giảm dần) */
const READ_COLORS = ["#D31E2A", "#2F6AA3", "#C98A12", "#3A8A5F", "#7B4FA0"];
export const readColor = (i: number) => READ_COLORS[i % READ_COLORS.length];
export const isOther = (g: Group) => /^(nghĩa )?khác$/i.test(g.label.trim());

export const fmt = (p: number) => (p >= 10 ? Math.round(p) : p.toFixed(1)) + "%";

/* ---------- Âm đọc của chữ nhiều âm (vd 长 zhǎng / cháng), suy ra từ pinyin của các từ ghép ---------- */

const stripTone = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
/** âm của chữ c trong từ w (lấy âm tiết đúng vị trí), hoặc null nếu pinyin không khớp số chữ */
const rawReading = (c: string, w: Word) => {
  const syl = w.py.split(" ");
  const i = [...w.w].indexOf(c);
  return syl.length === [...w.w].length && i >= 0 ? syl[i].toLowerCase() : null;
};
/**
 * Gom âm: âm nhẹ (không dấu, vd "zi" trong 孩子) nhập vào âm có dấu cùng vần (zǐ) nếu có.
 * Trả về danh sách âm kèm tổng % (nhiều nhất trước) và hàm từ → âm (từ không suy được âm thì gán âm chính).
 */
export function readingsOf(d: CharData) {
  const sum = new Map<string, number>();
  for (const g of d.groups) for (const w of g.words) {
    const r = rawReading(d.c, w);
    if (r) sum.set(r, (sum.get(r) ?? 0) + w.pct);
  }
  const canon = new Map<string, string>();
  for (const r of sum.keys()) {
    if (stripTone(r) !== r) { canon.set(r, r); continue; }
    const toned = [...sum.entries()].filter(([x]) => x !== r && stripTone(x) === r).sort((a, b) => b[1] - a[1])[0];
    canon.set(r, toned ? toned[0] : r);
  }
  const total = new Map<string, number>();
  for (const [r, v] of sum) total.set(canon.get(r)!, (total.get(canon.get(r)!) ?? 0) + v);
  const list = [...total.entries()].sort((a, b) => b[1] - a[1]).map(([r, pct]) => ({ r, pct }));
  const main = list[0]?.r ?? d.py;
  const of = (w: Word) => { const r = rawReading(d.c, w); return r ? canon.get(r) ?? r : main; };
  return { list, of };
}
export type Readings = ReturnType<typeof readingsOf>;

/* ---------- Cây dữ liệu: gốc → nhóm nghĩa → từ ---------- */

export interface TNode {
  key: string;
  kind: "root" | "reading" | "group" | "word" | "more";
  label: string;
  /** độ lớn để vẽ (độ dày dải) */
  value: number;
  /** % hiện trên nhãn */
  disp: number;
  color: string;
  word?: Word;
  group?: string;
  reading?: string;
  children?: TNode[];
}

const sumPct = (ws: Word[]) => ws.reduce((s, w) => s + w.pct, 0);

/** Các nhóm nghĩa (chỉ giữ từ của âm r nếu có), mỗi nhóm kèm các từ; limit: chỉ vẽ limit từ lớn nhất, còn lại gộp "+n từ" */
export function groupNodes(data: CharData, rd: Readings, r: string | null, scale: number, limit: number, gcolor: (ci: number) => string): TNode[] {
  const gs = data.groups
    .map((g, ci) => ({ g, ci, words: r ? g.words.filter((w) => rd.of(w) === r) : g.words }))
    .filter((x) => x.words.length);
  const keep = limit ? new Set(gs.flatMap((x) => x.words).sort((a, b) => b.pct - a.pct).slice(0, limit)) : null;
  return gs.map(({ g, ci, words }) => {
    const color = gcolor(ci);
    const shown = keep ? words.filter((w) => keep.has(w)) : words;
    const rest = words.filter((w) => !shown.includes(w));
    const kids: TNode[] = shown.map((w) => ({
      key: w.w + w.py, kind: "word", label: w.w, value: w.pct * scale, disp: w.pct * scale, color, word: w, group: g.label,
    }));
    if (rest.length) {
      const v = sumPct(rest) * scale;
      kids.push({ key: `more-${ci}`, kind: "more", label: `+${rest.length} từ`, value: v, disp: v, color });
    }
    const v = sumPct(words) * scale;
    return { key: `g${ci}-${r ?? ""}`, kind: "group", label: g.label, value: v, disp: v, color, children: kids };
  });
}

/** Một âm (hoặc cả chữ nếu chỉ một âm): gốc → nhóm nghĩa → từ, % tính trong âm đó */
export function buildFocus(data: CharData, rd: Readings, r: string | null, limit: number, gcolor: (ci: number) => string): TNode {
  const words = data.groups.flatMap((g) => g.words).filter((w) => !r || rd.of(w) === r);
  const scale = 100 / Math.max(sumPct(words), 0.01);
  return {
    key: "root", kind: "root", label: data.c, reading: r ?? rd.list[0]?.r ?? data.py, value: 100, disp: 100, color: INK,
    children: groupNodes(data, rd, r, scale, limit, gcolor),
  };
}

/** Tổng quan chữ nhiều âm: chữ → các âm (% của chữ) → vài từ đầu mỗi âm (% trong âm) */
/* ---------- Hiển thị ---------- */

function WordRows({ words, max, color, onPickWord }: { words: { w: Word; disp: number }[]; max: number; color: string; onPickWord?: (w: Word) => void }) {
  const col = useColloc();
  return (
    <ul className="gt-b-rows">
      {words.map(({ w, disp }) => {
        const hasCol = col?.has(w.w);
        return (
        <li key={w.w + w.py}>
          <button type="button" className="gt-b-row"
            onClick={() => { if (onPickWord) { onPickWord(w); return; } speakHanzi(w.w, "zh-CN"); if (hasCol) col!.pick(w.w); }}
            aria-label={`${w.w}, ${w.py}, ${w.vi}, ${fmt(disp)}. Bấm để nghe${hasCol ? " và xem cụm từ đi kèm" : ""}`}>
            <span className="gt-hz hz" lang="zh-CN">{w.w}</span>
            <span className="txt"><span className="py">{w.py}</span><span className="vi">{w.vi}{hasCol && <span className="gt-tag gt-col-tag">cụm đi kèm</span>}</span></span>
            <span className="num">{fmt(disp)}<i style={{ width: `${Math.max(3, (disp / max) * 100)}%`, background: color }} /></span>
          </button>
        </li>
        );
      })}
    </ul>
  );
}

/** Thẻ một nhóm nghĩa: hiện 5 từ đầu, bấm để mở hết */
const SHOW = 5;
function GroupCard({ label, disp, color, words, total }: { label: string; disp: number; color: string; words: { w: Word; disp: number }[]; total: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const shown = open ? words : words.slice(0, SHOW);
  const hidden = words.length - SHOW;
  return (
    <section className="gt-b-card" style={{ borderTopColor: color }}>
      <header><span className="gt-dot" style={{ background: color }} /><b>{label}</b><span>{fmt(disp)} · {words.length < total ? `${words.length}/${total}` : total} từ</span></header>
      <div id={id}><WordRows words={shown} max={words[0]?.disp ?? 1} color={color} /></div>
      {hidden > 0 && (
        <button type="button" className="gt-b-more" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {open ? "Thu gọn ▴" : `Xem thêm ${hidden} từ ▾`}
        </button>
      )}
    </section>
  );
}

/** Lọc từ theo % tối thiểu (bớt từ hiếm, nhất là ở nhóm "khác") */
/** Thanh kéo 0–3% (bước 0,1) kèm các mốc gợi ý bấm được */
export const MIN_MAX = 3;
export const MIN_MARKS = [0, 0.5, 1, 2, 3];
const vn = (v: number) => String(Math.round(v * 10) / 10).replace(".", ",");
function MinPct({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div className="gt-range">
      <label htmlFor={id}>Chỉ hiện từ chiếm <b>{value ? `≥ ${vn(value)}%` : "tất cả"}</b></label>
      <div className="gt-range-track">
        <input id={id} type="range" min={0} max={MIN_MAX} step={0.1} value={value}
          aria-valuetext={value ? `từ ${vn(value)}% trở lên` : "hiện tất cả"}
          onChange={(e) => onChange(Number(e.target.value))} />
        <div className="gt-range-marks">
          {MIN_MARKS.map((v) => (
            <button key={v} type="button" aria-pressed={Math.abs(value - v) < 0.05} style={{ left: `${(v / MIN_MAX) * 100}%` }}
              onClick={() => onChange(v)} aria-label={v ? `Từ ${vn(v)}% trở lên` : "Hiện tất cả"}>
              {v ? `${vn(v)}%` : "0"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Hàng nút lọc kiểu cũ: nhãn + % nhỏ, có nút "Tất cả" */
function Chips<T extends string>({ label, items, value, onChange, allLabel }: {
  label: string; items: { v: T; text: string; pct: number; color?: string }[]; value: T | null; onChange: (v: T | null) => void; allLabel: string;
}) {
  return (
    <div className="gt-am" role="group" aria-label={label}>
      <span>{label}:</span>
      <button type="button" aria-pressed={value === null} onClick={() => onChange(null)}>{allLabel}</button>
      {items.map((x) => (
        <button key={x.v} type="button" aria-pressed={value === x.v} onClick={() => onChange(x.v)}>
          {x.color && <span className="gt-dot" style={{ background: x.color }} />}
          {x.text} <small>{fmt(x.pct)}</small>
        </button>
      ))}
    </div>
  );
}

export function BTree({ data, rd, focus, multi, onPick, gcolor, minPct, onMinPct }: {
  data: CharData; rd: Readings; focus: string | null; multi: boolean; onPick: (r: string | null) => void; gcolor: (ci: number) => string;
  minPct: number; onMinPct: (v: number) => void;
}) {
  const minRow = <MinPct value={minPct} onChange={onMinPct} />;
  const hiddenNote = (n: number) => n > 0 ? (
    <p className="gt-b-hidden">
      Đang ẩn {n} từ chiếm dưới {String(minPct).replace(".", ",")}%.{" "}
      <button type="button" className="gt-b-more gt-inline" onClick={() => onMinPct(0)}>Hiện tất cả</button>
    </p>
  ) : null;
  const [gsel, setGsel] = useState<string | null>(null);
  const readingChips = multi ? (
    <Chips label="Âm đọc" allLabel="Tất cả các âm" value={focus} onChange={(r) => { setGsel(null); onPick(r); }}
      items={rd.list.map((x, i) => ({ v: x.r, text: x.r, pct: x.pct, color: readColor(i) }))} />
  ) : null;

  if (multi && !focus) {
    const all = data.groups.flatMap((g) => g.words);
    return (
      <div className="gt-b">
        <div className="gt-b-root"><span className="gt-hz" lang="zh-CN">{data.c}</span></div>
        {readingChips}
        <div className="gt-b-grid">
          {rd.list.map((x, i) => {
            const ws = all.filter((w) => rd.of(w) === x.r).sort((a, b) => b.pct - a.pct);
            const top = ws.map((w) => ({ w, disp: (w.pct / x.pct) * 100 })).slice(0, 6);
            return (
              <section key={x.r} className="gt-b-card" style={{ borderTopColor: readColor(i) }}>
                <header><span className="gt-dot" style={{ background: readColor(i) }} /><b>{x.r}</b><span>{fmt(x.pct)} của chữ {data.c}</span></header>
                <WordRows words={top} max={top[0]?.disp ?? 1} color={readColor(i)} />
                <button type="button" className="gt-b-more" onClick={() => onPick(x.r)}>
                  Xem đủ {ws.length} từ của âm {x.r} →
                </button>
              </section>
            );
          })}
        </div>
      </div>
    );
  }
  const root = buildFocus(data, rd, focus, 0, gcolor);
  // Lọc từ theo % tối thiểu; nhóm không còn từ nào thì ẩn
  const groups = (root.children ?? []).map((g) => ({
    g, ws: (g.children ?? []).filter((k) => k.word).map((k) => ({ w: k.word!, disp: k.disp })),
  })).map((x) => ({ ...x, vis: x.ws.filter((r) => r.disp >= minPct) }));
  const nHidden = groups.reduce((s, x) => s + x.ws.length - x.vis.length, 0);
  const live = groups.filter((x) => x.vis.length);
  const shown = live.filter((x) => !gsel || x.g.key === gsel);
  return (
    <div className="gt-b">
      <div className="gt-b-root">
        <span className="gt-hz" lang="zh-CN">{data.c}</span><span className="py">{root.reading}</span>
      </div>
      {readingChips}
      {live.length > 1 && (
        <Chips label="Nhóm nghĩa" allLabel="Tất cả nhóm" value={gsel} onChange={setGsel}
          items={live.map((x) => ({ v: x.g.key, text: x.g.label, pct: x.g.disp, color: x.g.color }))} />
      )}
      {minRow}
      <div className="gt-b-grid">
        {shown.map((x) => (
          <GroupCard key={x.g.key} label={x.g.label} disp={x.g.disp} color={x.g.color} words={x.vis} total={x.ws.length} />
        ))}
      </div>
      {hiddenNote(nHidden)}
    </div>
  );
}
