import { createContext, useContext, useState, forwardRef } from "react";
import { speakHanzi } from "@/lib/speech";

/*
  Cụm từ đi kèm, đếm từ phụ đề phim (khẩu ngữ) và báo, web (văn viết):
  - động từ: các tân ngữ hay đi sau (解决 → 问题)
  - danh từ: các động từ hay đi trước (电话 → 打, 接)
  Dữ liệu: public/ghep-tu/colloc/<chữ>.json (sinh bằng scripts/ghep-tu/colloc/).
*/

export interface CollocItem { o: string; py: string; vi: string; /** % trong phụ đề */ s: number; /** % trong báo, web */ w: number }
/** v: tân ngữ đi sau từ này; n: động từ đi trước từ này */
export interface CollocEntry { v?: CollocItem[]; n?: CollocItem[] }
export type CollocData = Record<string, CollocEntry>;
export interface WordInfo { py: string; vi: string; hsk?: number | null }

/** Cho thẻ từ biết từ nào có cụm đi kèm, và mở khung cụm khi bấm */
export const CollocCtx = createContext<{ has: (w: string) => boolean; pick: (w: string) => void } | null>(null);
export const useColloc = () => useContext(CollocCtx);

type Mode = "all" | "s" | "w";
type Kind = "v" | "n";
const MODES: { v: Mode; text: string }[] = [
  { v: "all", text: "Gộp" }, { v: "s", text: "Khẩu ngữ" }, { v: "w", text: "Văn viết" },
];
const KINDS: { v: Kind; text: string }[] = [{ v: "v", text: "Tân ngữ đi sau" }, { v: "n", text: "Động từ đi trước" }];
const SHOW = 10;
const CHIPS = 14;
const pct = (v: number) => `${String(Math.round(v * 10) / 10).replace(".", ",")}%`;
const val = (x: CollocItem, m: Mode) => (m === "s" ? x.s : m === "w" ? x.w : (x.s + x.w) / 2);
/** Cặp lệch hẳn về một bên (trên 75% tổng hai bên) thì gắn nhãn */
const skew = (x: CollocItem) => {
  const t = x.s + x.w;
  if (!t) return null;
  return x.s / t > 0.75 ? "khẩu ngữ" : x.w / t > 0.75 ? "văn viết" : null;
};

export const Colloc = forwardRef<HTMLElement, {
  data: CollocData; words: string[]; sel: string; onSel: (w: string) => void; info?: WordInfo | null;
}>(
  function Colloc({ data, words, sel, onSel, info }, ref) {
    const [mode, setMode] = useState<Mode>("all");
    const [open, setOpen] = useState(false);
    const [kindSel, setKindSel] = useState<Kind>("v");
    const [allChips, setAllChips] = useState(false);
    const entry = data[sel] ?? {};
    const kinds = KINDS.filter((k) => entry[k.v]?.length);
    const kind: Kind = entry[kindSel]?.length ? kindSel : kinds[0]?.v ?? "v";
    const items = (entry[kind] ?? []).map((x) => ({ x, v: val(x, mode) })).filter((r) => r.v > 0).sort((a, b) => b.v - a.v);
    const shown = open ? items : items.slice(0, SHOW);
    const max = items[0]?.v ?? 1;
    // Hàng chip: mở hết được mọi từ trên trang; khi thu gọn vẫn giữ từ đang xem dù nó ít gặp
    const head = words.slice(0, CHIPS);
    const chips = allChips || words.length <= CHIPS ? (words.includes(sel) ? words : [sel, ...words])
      : head.includes(sel) ? head : [sel, ...words.slice(0, CHIPS - 1)];
    const phrase = (x: CollocItem) => (kind === "v" ? sel + x.o : x.o + sel);
    return (
      <section ref={ref} className="gt-col" aria-labelledby="gt-col-h" tabIndex={-1}>
        <h2 className="gt-sec" id="gt-col-h">Cụm từ đi kèm</h2>
        <div className="gt-col-word">
          <span className="gt-hz" lang="zh-CN">{sel}</span>
          {info && <span className="gt-col-info"><span className="py">{info.py}</span> {info.vi}
            {info.hsk ? <span className="gt-tag">HSK {info.hsk === 7 ? "7–9" : info.hsk}</span> : null}</span>}
        </div>
        <p className="gt-col-intro">
          {kind === "v"
            ? <>Những từ hay đứng sau <b lang="zh-CN">{sel}</b> làm tân ngữ, và mỗi từ chiếm bao nhiêu % trong các tân ngữ của nó.</>
            : <>Những động từ hay đứng ngay trước <b lang="zh-CN">{sel}</b>, và mỗi động từ chiếm bao nhiêu % trong các động từ đi với nó.</>}
        </p>
        <div className="gt-col-bar">
          {chips.length > 1 && (
            <div className="gt-am" role="group" aria-label="Từ">
              <span>Từ:</span>
              {chips.map((w) => (
                <button key={w} type="button" lang="zh-CN" aria-pressed={w === sel} onClick={() => { setOpen(false); onSel(w); }}
                  title={data[w] ? "Có cụm đi kèm" : undefined}>
                  {w}{data[w] ? <i className="gt-wdot" aria-label="có cụm đi kèm" /> : null}
                </button>
              ))}
              {words.length > CHIPS && (
                <button type="button" className="gt-col-allw" aria-expanded={allChips} onClick={() => setAllChips(!allChips)}>
                  {allChips ? "Thu gọn ▴" : `Tất cả ${words.length} từ ▾`}
                </button>
              )}
            </div>
          )}
          <span className="gt-col-segs">
            {kinds.length > 1 && (
              <span className="gt-seg" role="group" aria-label="Loại cụm">
                {kinds.map((k) => (
                  <button key={k.v} type="button" aria-pressed={kind === k.v} onClick={() => { setOpen(false); setKindSel(k.v); }}>{k.text}</button>
                ))}
              </span>
            )}
            <span className="gt-seg" role="group" aria-label="Nguồn">
              {MODES.map((m) => (
                <button key={m.v} type="button" aria-pressed={mode === m.v} onClick={() => setMode(m.v)}>{m.text}</button>
              ))}
            </span>
          </span>
        </div>
        <div className="gt-card">
          <ul className="gt-b-rows">
            {shown.map(({ x, v }) => {
              const tag = mode === "all" ? skew(x) : null;
              return (
                <li key={x.o}>
                  <button type="button" className="gt-b-row" onClick={() => speakHanzi(phrase(x), "zh-CN")}
                    aria-label={`${phrase(x)}, ${x.py}, ${x.vi}, ${pct(v)}${tag ? `, hay gặp trong ${tag}` : ""}. Bấm để nghe`}>
                    <span className="gt-hz hz" lang="zh-CN">
                      {kind === "v" ? <><span className="gt-col-v">{sel}</span>{x.o}</> : <>{x.o}<span className="gt-col-v">{sel}</span></>}
                    </span>
                    <span className="txt">
                      <span className="py">{x.py}</span>
                      <span className="vi">{x.vi}{tag && <span className="gt-tag gt-col-tag">{tag}</span>}</span>
                    </span>
                    <span className="num">{pct(v)}<i style={{ width: `${Math.max(3, (v / max) * 100)}%` }} /></span>
                  </button>
                </li>
              );
            })}
          </ul>
          {items.length > SHOW && (
            <button type="button" className="gt-b-more" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? "Thu gọn ▴" : `Xem thêm ${items.length - SHOW} cụm ▾`}
            </button>
          )}
          {!items.length && <p className="gt-b-hidden">{kinds.length ? "Chưa có cụm nào cho nguồn này." : "Chưa có cụm đi kèm cho từ này. Phó từ, liên từ, lượng từ và các từ ít gặp thường chưa có loại dữ liệu này."}</p>}
        </div>
        <p className="gt-b-hidden">
          Khẩu ngữ đếm từ phụ đề phim (OpenSubtitles), văn viết từ báo, web và Wikipedia (Leipzig Corpora, CC BY). Gộp là trung bình hai bên.
          Nhãn <i>khẩu ngữ</i>/<i>văn viết</i> nghĩa là cụm đó gặp ở một bên nhiều hơn hẳn. Cặp từ do máy tách và AI soát, có thể còn sót.
        </p>
      </section>
    );
  },
);
