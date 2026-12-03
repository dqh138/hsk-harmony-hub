import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Volume2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import { speakHanzi } from "@/lib/speech";
import "@/styles/ghep-tu.css";

/*
  Trang Ghép từ: chọn một chữ Hán, xem chữ đó ghép thành những từ nào, theo từng nhóm nghĩa của chữ, và mỗi từ chiếm bao nhiêu %.
  Dữ liệu tĩnh trong public/ghep-tu/ (sinh bằng scripts/ghep-tu/), mỗi chữ một file, tải khi cần.
*/

interface IndexEntry { c: string; py: string; hsk: number | null; n: number }
interface Word { w: string; py: string; vi: string; pct: number; hsk: number | null }
interface Group { label: string; pct: number; words: Word[] }
interface CharData { c: string; py: string; hsk: number | null; groups: Group[]; src: string }

const COLORS = ["#D31E2A", "#2F6AA3", "#C98A12", "#3A8A5F", "#7B4FA0", "#B5547A"];
const OTHER = "#9A8783";
const isOther = (g: Group) => /^(nghĩa )?khác$/i.test(g.label.trim());
const fmt = (p: number) => (p >= 10 ? Math.round(p) : p >= 1 ? p.toFixed(1) : p.toFixed(1)) + "%";

/* ---------- Biểu đồ Sankey: chữ → nhóm nghĩa → từ ghép (độ dày dải = % tần suất) ---------- */

const W = 900;
const K = 3.4; // px cho mỗi 1%
const SLOT = 24; // khoảng tối thiểu giữa hai nhãn từ
const GROUP_GAP = 14;
const X_CHAR = 40, X_GROUP = 300, X_WORD = 560, NODE_W = 12;

const band = (x0: number, y0a: number, y0b: number, x1: number, y1a: number, y1b: number) => {
  const m = (x0 + x1) / 2;
  return `M${x0},${y0a} C${m},${y0a} ${m},${y1a} ${x1},${y1a} L${x1},${y1b} C${m},${y1b} ${m},${y0b} ${x0},${y0b} Z`;
};

function Sankey({ data, color, onHover }: {
  data: CharData;
  color: (gi: number) => string;
  onHover: (t: { x: number; y: number; w: Word; g: string } | null) => void;
}) {
  const [hi, setHi] = useState<number | null>(null);
  const layout = useMemo(() => {
    let y = 16;
    const groups = data.groups.map((g, gi) => {
      const top = y;
      const words = g.words.map((w) => {
        const h = Math.max(w.pct * K, 1.5);
        const slot = Math.max(h, SLOT);
        const cy = y + slot / 2;
        y += slot;
        return { w, h, cy };
      });
      y += GROUP_GAP;
      return { g, gi, top, bottom: y - GROUP_GAP, words };
    });
    const height = y + 4;
    const total = data.groups.reduce((s, g) => s + g.pct, 0);
    // nút chữ ở giữa chiều cao
    let cy0 = height / 2 - (total * K) / 2;
    const out = groups.map((G) => {
      const gh = Math.max(G.g.pct * K, 2);
      const gy = (G.top + G.bottom) / 2 - gh / 2;
      const charA = cy0;
      cy0 += G.g.pct * K;
      let off = gy;
      const links = G.words.map((W2) => {
        const s = off;
        off += W2.w.pct * K;
        return { ...W2, s, e: off };
      });
      return { ...G, gh, gy, charA, charB: charA + G.g.pct * K, links };
    });
    return { height, groups: out, charTop: height / 2 - (total * K) / 2, charH: total * K };
  }, [data]);

  return (
    <svg className="gt-svg" viewBox={`0 0 ${W} ${layout.height}`} role="img"
      aria-label={`Biểu đồ: chữ ${data.c} chia theo nhóm nghĩa và các từ ghép`}>
      {layout.groups.map((G) => {
        const c = color(G.gi);
        const dim = hi !== null && hi !== G.gi;
        return (
          <g key={G.gi} onMouseEnter={() => setHi(G.gi)} onMouseLeave={() => setHi(null)}>
            <path d={band(X_CHAR + NODE_W, G.charA, G.charB, X_GROUP, G.gy, G.gy + G.g.pct * K)}
              fill={c} stroke="none" style={{ fillOpacity: dim ? 0.12 : 0.35 }} />
            {G.links.map((L) => (
              <path key={L.w.w} d={band(X_GROUP + NODE_W, L.s, L.e, X_WORD, L.cy - (L.e - L.s) / 2, L.cy + (L.e - L.s) / 2)}
                fill={c} stroke="none" style={{ fillOpacity: dim ? 0.08 : 0.25 }} />
            ))}
            <rect x={X_GROUP} y={G.gy} width={NODE_W} height={G.gh} rx={3} fill={c} />
            <text className="gt-g-label" x={X_GROUP + NODE_W / 2} y={G.gy - 7} textAnchor="middle">
              {G.g.label} · {fmt(G.g.pct)}
            </text>
            {G.links.map((L) => (
              <g key={L.w.w} className="gt-w" tabIndex={0}
                aria-label={`${L.w.w}, ${L.w.py}, ${L.w.vi}, ${fmt(L.w.pct)}`}
                onMouseEnter={(e) => onHover({ x: e.clientX, y: e.clientY, w: L.w, g: G.g.label })}
                onMouseMove={(e) => onHover({ x: e.clientX, y: e.clientY, w: L.w, g: G.g.label })}
                onMouseLeave={() => onHover(null)}
                onFocus={(e) => { const r = (e.target as SVGGElement).getBoundingClientRect(); onHover({ x: r.right, y: r.top, w: L.w, g: G.g.label }); }}
                onBlur={() => onHover(null)}
                onClick={() => speakHanzi(L.w.w, "zh-CN")}>
                <rect x={X_WORD} y={L.cy - L.h / 2} width={NODE_W} height={L.h} rx={2} fill={c} />
                <text x={X_WORD + NODE_W + 8} y={L.cy} dominantBaseline="middle">
                  <tspan className="hz">{L.w.w}</tspan>
                  <tspan className="py" dx={8}>{L.w.py}</tspan>
                  <tspan className="pct" dx={8}>{fmt(L.w.pct)}</tspan>
                </text>
              </g>
            ))}
          </g>
        );
      })}
      <rect x={X_CHAR} y={layout.charTop} width={NODE_W} height={layout.charH} rx={3} fill="#3A1215" />
      <text x={X_CHAR - 8} y={layout.height / 2} textAnchor="end" dominantBaseline="middle"
        style={{ fontFamily: '"LXGW WenKai","Noto Serif SC",serif', fontSize: 34 }}>{data.c}</text>
    </svg>
  );
}

/* ---------- Trang ---------- */

const GhepTu = () => {
  const [params, setParams] = useSearchParams();
  const current = params.get("c") ?? "";
  const [index, setIndex] = useState<IndexEntry[] | null>(null);
  const [data, setData] = useState<CharData | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [level, setLevel] = useState<0 | 1 | 2>(0);
  const [query, setQuery] = useState(current);
  const [msg, setMsg] = useState("");
  const [tip, setTip] = useState<{ x: number; y: number; w: Word; g: string } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Ghép từ: một chữ Hán ghép thành những từ nào | NanieHSK";
    fetch("/ghep-tu/index.json").then((r) => r.json()).then(setIndex).catch(() => setIndex([]));
  }, []);

  const known = useMemo(() => new Set(index?.map((e) => e.c)), [index]);

  // Chưa chọn chữ: mở sẵn chữ 学
  useEffect(() => {
    if (!current && index?.length) setParams({ c: known.has("学") ? "学" : index[0].c }, { replace: true });
  }, [current, index, known, setParams]);

  useEffect(() => {
    if (!current) return;
    setQuery(current);
    setStatus("loading");
    let alive = true;
    fetch(`/ghep-tu/${encodeURIComponent(current)}.json`)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((d: CharData) => { if (alive) { setData(d); setStatus("idle"); } })
      .catch(() => { if (alive) { setData(null); setStatus("error"); } });
    return () => { alive = false; };
  }, [current]);

  const choose = (c: string) => { setMsg(""); setParams({ c }); };

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    const chars = [...query].filter((ch) => /\p{Script=Han}/u.test(ch));
    if (!chars.length) { setMsg("Gõ một chữ Hán, ví dụ 学 hoặc 打."); return; }
    const hit = chars.find((ch) => known.has(ch));
    if (!hit) { setMsg(`Chưa có dữ liệu cho ${chars.join("")}. Hiện có các chữ HSK 1–2.`); return; }
    setMsg(chars.length > 1 ? `Đang xem chữ ${hit}. Mỗi lần xem một chữ.` : "");
    setParams({ c: hit });
  };

  const list = useMemo(() => (index ?? []).filter((e) => !level || e.hsk === level), [index, level]);
  const color = (gi: number) => (data && isOther(data.groups[gi]) ? OTHER : COLORS[gi % COLORS.length]);
  const rows = useMemo(() => data?.groups.flatMap((g, gi) => g.words.map((w) => ({ ...w, g: g.label, gi })))
    .sort((a, b) => b.pct - a.pct) ?? [], [data]);
  const maxPct = rows[0]?.pct ?? 1;

  const tipPos = (() => {
    if (!tip || !cardRef.current) return null;
    const r = cardRef.current.getBoundingClientRect();
    const x = Math.min(tip.x - r.left + 14, r.width - 270);
    return { left: Math.max(8, x), top: tip.y - r.top + 14 };
  })();

  return (
    <div className="gt-page" lang="vi">
      <Navbar />
      <main className="gt-wrap">
        <section className="gt-top">
          <div>
            <h1>Ghép từ</h1>
            <p>Chọn một chữ Hán để xem chữ đó ghép thành những từ nào, chia theo từng nghĩa của chữ, và từ nào hay gặp nhất.</p>
          </div>
          <form className="gt-search" onSubmit={onSearch} role="search">
            <label htmlFor="gt-q" className="sr-only">Chữ Hán cần xem</label>
            <input id="gt-q" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Gõ một chữ Hán, vd 学" lang="zh-CN" autoComplete="off" />
            <button className="gt-btn" type="submit">Xem từ ghép</button>
          </form>
          <p className="gt-msg" aria-live="polite">{msg}</p>
        </section>

        <section className="gt-pick" aria-label="Các chữ có dữ liệu">
          <div className="gt-pick-head">
            <span>{index ? `${list.length} chữ` : "Đang tải danh sách chữ…"}</span>
            <span className="gt-seg" role="group" aria-label="Lọc theo cấp HSK">
              {([0, 1, 2] as const).map((l) => (
                <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}>
                  {l ? `HSK ${l}` : "Tất cả"}
                </button>
              ))}
            </span>
          </div>
          <div className="gt-chips">
            {list.map((e) => (
              <button key={e.c} type="button" className="gt-chip" lang="zh-CN" aria-current={e.c === current}
                title={`${e.c} ${e.py}`} onClick={() => choose(e.c)}>{e.c}</button>
            ))}
          </div>
        </section>

        {status === "error" && <p className="gt-empty">Chưa có dữ liệu cho chữ {current}.</p>}
        {data && (
          <>
            <div className="gt-head">
              <div className="gt-stamp gt-hz" lang="zh-CN">{data.c}</div>
              <div>
                <h2>{data.c} · {data.py}</h2>
                <div className="gt-meta">
                  {data.hsk && <span className="gt-tag">HSK {data.hsk}</span>}
                  <span>{rows.length} từ ghép thường gặp, {data.groups.length} nhóm nghĩa</span>
                  <button type="button" className="gt-speak" onClick={() => speakHanzi(data.c, "zh-CN")}>
                    <Volume2 size={16} aria-hidden="true" /> Nghe
                  </button>
                </div>
              </div>
            </div>

            <div className="gt-card" ref={cardRef} style={{ opacity: status === "loading" ? 0.5 : 1 }}>
              <div className="gt-scroll">
                <Sankey data={data} color={color} onHover={setTip} />
              </div>
              {tip && tipPos && (
                <div className="gt-tip" style={tipPos} role="tooltip">
                  <b lang="zh-CN">{tip.w.w}</b>
                  {tip.w.py} · {tip.w.vi}
                  <span>{tip.g} · {fmt(tip.w.pct)}{tip.w.hsk ? ` · HSK ${tip.w.hsk}` : ""}</span>
                </div>
              )}
            </div>

            <h2 className="gt-sec">Bảng các từ</h2>
            <div className="gt-table-wrap">
              <table className="gt-table">
                <thead>
                  <tr><th>Từ</th><th className="c-py">Pinyin</th><th>Nghĩa</th><th className="c-g">Nhóm nghĩa</th><th className="num">Tỷ lệ</th></tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.w}>
                      <td className="gt-hz" lang="zh-CN">{r.w}{r.hsk ? <span className="gt-tag" style={{ marginLeft: 8, fontFamily: "Noto Sans" }}>HSK {r.hsk}</span> : null}
                        <span className="gt-sub" lang="vi">{r.py}</span></td>
                      <td className="c-py">{r.py}</td>
                      <td>{r.vi}<span className="gt-sub"><span className="gt-dot" style={{ background: color(r.gi) }} />{r.g}</span></td>
                      <td className="c-g"><span className="gt-dot" style={{ background: color(r.gi) }} />{r.g}</td>
                      <td className="num">{fmt(r.pct)}<div className="gt-bar" style={{ width: `${Math.max(4, (r.pct / maxPct) * 80)}px`, background: color(r.gi), marginLeft: "auto" }} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="gt-note">
              Tỷ lệ là phần của từ đó trong tổng tần suất các từ ghép được liệt kê (theo wordfreq), không phải trong cả tiếng Trung.
              Danh sách từ và pinyin lấy từ CC-CEDICT (CC BY-SA 4.0). Nhóm nghĩa và nghĩa tiếng Việt do AI soạn, có thể còn chỗ chưa chuẩn.
              Bấm vào một từ trên biểu đồ để nghe đọc.
            </p>
          </>
        )}
      </main>
    </div>
  );
};

export default GhepTu;
