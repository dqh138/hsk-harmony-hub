import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { Volume2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import { speakHanzi } from "@/lib/speech";
import {
  BTree, readingsOf, fmt, isOther, COLORS, OTHER, type CharData,
} from "@/components/ghep-tu/Charts";
import { Colloc, CollocCtx, type CollocData, type WordInfo } from "@/components/ghep-tu/Colloc";
import "@/styles/ghep-tu.css";

/*
  Trang Ghép từ: chọn một chữ Hán, xem chữ đó ghép thành những từ nào, theo từng nhóm nghĩa của chữ, và mỗi từ chiếm bao nhiêu %.
  Dữ liệu tĩnh trong public/ghep-tu/ (sinh bằng scripts/ghep-tu/), mỗi chữ một file, tải khi cần.
*/

interface IndexEntry { c: string; py: string; hsk: number | null; n: number }
/** public/ghep-tu/words.json: [từ, pinyin, nghĩa, cấp HSK (0 = ngoài HSK), cờ: 1 có tân ngữ, 2 có động từ đi trước] */
type WordRow = [string, string, string, number, number];

/* ---------- Trang ---------- */

const GhepTu = () => {
  const [params, setParams] = useSearchParams();
  const current = params.get("c") ?? "";
  const wParam = params.get("w");
  const [index, setIndex] = useState<IndexEntry[] | null>(null);
  const [data, setData] = useState<CharData | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [level, setLevel] = useState(0);
  const [query, setQuery] = useState(current);
  const [msg, setMsg] = useState("");
  const [am, setAm] = useState<string | null>(null);
  // Ngưỡng % tối thiểu để hiện một từ (giống bộ lọc bản cũ), tránh nhóm "khác" dài vì nhiều từ hiếm
  const [minPct, setMinPct] = useState(0.5);
  // Cụm từ đi kèm: mỗi chữ một file gồm các từ chứa chữ đó; từ đang xem
  const [colloc, setColloc] = useState<CollocData | null>(null);
  const [colSel, setColSel] = useState<string | null>(null);
  // Danh sách từ 2–3 chữ (tải khi cần: tra từ hoặc mở tab "Từ")
  const [wordList, setWordList] = useState<WordRow[] | null>(null);
  const [pickTab, setPickTab] = useState<"c" | "w">("c");
  const colRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = "Ghép từ: một chữ Hán ghép thành những từ nào | NanieHSK";
    fetch("/ghep-tu/index.json").then((r) => r.json()).then(setIndex).catch(() => setIndex([]));
  }, []);

  const known = useMemo(() => new Set(index?.map((e) => e.c)), [index]);

  // Chưa chọn chữ: mở sẵn chữ 学
  useEffect(() => {
    if (!current && index?.length) {
      const p = new URLSearchParams(params); p.set("c", known.has("学") ? "学" : index[0].c);
      setParams(p, { replace: true });
    }
  }, [current, index, known, params, setParams]);

  useEffect(() => {
    if (!current) return;
    setStatus("loading");
    let alive = true;
    fetch(`/ghep-tu/${encodeURIComponent(current)}.json`)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((d: CharData) => { if (alive) { setData(d); setStatus("idle"); } })
      .catch(() => { if (alive) { setData(null); setStatus("error"); } });
    return () => { alive = false; };
  }, [current]);

  useEffect(() => {
    if (!current) return;
    let alive = true;
    fetch(`/ghep-tu/colloc/${encodeURIComponent(current)}.json`)
      .then((r) => (r.ok ? r.json() : {}))
      .then((d: CollocData) => { if (alive) setColloc(d); })
      .catch(() => { if (alive) setColloc({}); });
    return () => { alive = false; };
  }, [current]);

  useEffect(() => { setAm(null); setColSel(wParam); if (current) setQuery(wParam ?? current); }, [current, wParam]);

  const loadWords = () => {
    if (wordList) return Promise.resolve(wordList);
    return fetch("/ghep-tu/words.json").then((r) => r.json()).then((l: WordRow[]) => { setWordList(l); return l; });
  };
  useEffect(() => { if (pickTab === "w" || wParam) loadWords().catch(() => setWordList([])); }, [pickTab, wParam]); // eslint-disable-line react-hooks/exhaustive-deps

  const readings = useMemo(() => (data ? readingsOf(data) : null), [data]);
  // Dữ liệu đang xem: lọc theo âm đã chọn, bỏ nhóm rỗng, tính lại % của nhóm
  const view = useMemo<CharData | null>(() => {
    if (!data) return null;
    const groups = data.groups.map((g, ci) => {
      const words = am && readings ? g.words.filter((w) => readings.of(w) === am) : g.words;
      return { ...g, ci, words, pct: Math.round(words.reduce((s, w) => s + w.pct, 0) * 10) / 10 };
    }).filter((g) => g.words.length);
    return { ...data, groups };
  }, [data, am, readings]);
  const shownReadings = readings?.list.filter((x) => x.pct >= 0.5) ?? [];

  const multi = shownReadings.length > 1;
  const focus = multi ? am : null;
  const amPct = focus ? readings?.list.find((x) => x.r === focus)?.pct ?? 100 : 100;
  const color = (gi: number) => (data && isOther(data.groups[gi]) ? OTHER : COLORS[gi % COLORS.length]);
  const choose = (c: string) => { setMsg(""); setParams({ c }); };

  // Mở một từ 2–3 chữ: trang của chữ đầu tiên có dữ liệu, kèm khung cụm từ của từ đó
  const openWord = (w: string) => {
    const c = [...w].find((ch) => known.has(ch));
    if (!c) return false;
    setMsg(""); setParams({ c, w });
    return true;
  };

  const onSearch = async (e: FormEvent) => {
    e.preventDefault();
    const chars = [...query].filter((ch) => /\p{Script=Han}/u.test(ch));
    if (!chars.length) { setMsg("Gõ một chữ Hán (vd 学) hoặc một từ 2–3 chữ (vd 解决, 大学生)."); return; }
    const q = chars.join("");
    if (chars.length >= 2 && chars.length <= 3) {
      const l = await loadWords().catch(() => [] as WordRow[]);
      if (l.some((r) => r[0] === q) && openWord(q)) return;
    }
    const hit = chars.find((ch) => known.has(ch));
    if (!hit) { setMsg(`Chưa có dữ liệu cho ${q}. Hiện có các chữ trong HSK 3.0 (cấp 1–9).`); return; }
    setMsg(chars.length > 1 ? `Chưa có từ ${q} trong danh sách, đang xem chữ ${hit}.` : "");
    setParams({ c: hit });
  };

  const list = useMemo(() => (index ?? []).filter((e) => !level || e.hsk === level), [index, level]);
  const wList = useMemo(() => (wordList ?? []).filter((r) => (level ? r[3] === level : r[3] > 0)), [wordList, level]);
  const rows = useMemo(() => view?.groups.flatMap((g) => g.words.map((w) => ({ ...w, g: g.label, gi: g.ci ?? 0, am: readings?.of(w) })))
    .sort((a, b) => b.pct - a.pct) ?? [], [view, readings]);
  const maxPct = rows[0]?.pct ?? 1;
  // Mọi từ trên trang này (chính chữ đang xem, rồi các từ ghép theo thứ tự hay gặp): từ nào cũng mở được khung cách dùng
  const colWords = useMemo(() => {
    if (!data) return [];
    const ws = [data.c, ...data.groups.flatMap((g) => g.words).sort((a, b) => b.pct - a.pct).map((w) => w.w)];
    return [...new Set(ws)];
  }, [data]);
  // Mặc định mở từ đầu tiên có cụm đi kèm; từ đang tra (tham số w) luôn được hiện
  const colCur = colSel && (colWords.includes(colSel) || colSel === wParam) ? colSel
    : colWords.find((w) => colloc?.[w]) ?? colWords[0];
  const colInfo = useMemo<WordInfo | null>(() => {
    if (!colCur || !data) return null;
    const x = data.groups.flatMap((g) => g.words).find((w) => w.w === colCur);
    if (x) return { py: x.py, vi: x.vi, hsk: x.hsk };
    const r = wordList?.find((r) => r[0] === colCur);
    return r ? { py: r[1], vi: r[2], hsk: r[3] || null } : null;
  }, [colCur, data, wordList]);
  const scrollCol = () => requestAnimationFrame(() => colRef.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }));
  const colCtx = useMemo(() => ({
    has: (w: string) => !!colloc?.[w],
    pick: (w: string) => { setColSel(w); scrollCol(); },
  }), [colloc]);
  // Vừa tra một từ: cuộn tới khung cụm từ khi dữ liệu đã sẵn
  useEffect(() => { if (wParam && data && colloc) scrollCol(); }, [wParam, data, colloc]);
  const shownRows = rows.filter((r) => (focus ? (r.pct / amPct) * 100 : r.pct) >= minPct);

  return (
    <div className="gt-page" lang="vi">
      <Navbar />
      <main className="gt-wrap">
        <section className="gt-top">
          <div>
            <h1>Ghép từ</h1>
            <p>Chọn một chữ Hán để xem chữ đó ghép thành những từ nào, chia theo từng nghĩa của chữ, và từ nào hay gặp nhất. Tra một từ 2–3 chữ để xem các cụm hay đi kèm.</p>
          </div>
          <form className="gt-search" onSubmit={onSearch} role="search">
            <label htmlFor="gt-q" className="sr-only">Chữ Hán hoặc từ 2–3 chữ cần tra</label>
            <input id="gt-q" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Gõ chữ hoặc từ, vd 学, 解决" lang="zh-CN" autoComplete="off" />
            <button className="gt-btn" type="submit">Tra</button>
          </form>
          <p className="gt-msg" aria-live="polite">{msg}</p>
        </section>

        <section className="gt-pick" aria-label="Các chữ và từ có dữ liệu">
          <div className="gt-pick-head">
            <span className="gt-seg" role="group" aria-label="Danh sách">
              <button type="button" aria-pressed={pickTab === "c"} onClick={() => setPickTab("c")}>Chữ</button>
              <button type="button" aria-pressed={pickTab === "w"} onClick={() => setPickTab("w")}>Từ 2–3 chữ</button>
            </span>
            <span>{pickTab === "c" ? (index ? `${list.length} chữ` : "Đang tải danh sách chữ…") : (wordList ? `${wList.length} từ` : "Đang tải danh sách từ…")}</span>
            <span className="gt-seg" role="group" aria-label="Lọc theo cấp HSK">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((l) => (  /* cấp HSK 3.0, 7 = nhóm 7–9 */
                <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}>
                  {l ? `HSK ${l === 7 ? "7–9" : l}` : "Tất cả"}
                </button>
              ))}
            </span>
          </div>
          {pickTab === "c" ? (
            <div className="gt-chips">
              {list.map((e) => (
                <button key={e.c} type="button" className="gt-chip" lang="zh-CN" aria-current={e.c === current}
                  title={`${e.c} ${e.py}`} onClick={() => choose(e.c)}>{e.c}</button>
              ))}
            </div>
          ) : (
            <div className="gt-chips gt-wchips">
              {wList.map((r) => (
                <button key={r[0]} type="button" className="gt-chip gt-wchip" lang="zh-CN" aria-current={r[0] === wParam}
                  title={`${r[0]} ${r[1]}: ${r[2]}`} onClick={() => openWord(r[0])}>
                  {r[0]}{r[4] ? <i className="gt-wdot" aria-label="có cụm đi kèm" /> : null}
                </button>
              ))}
            </div>
          )}
        </section>

        {status === "error" && <p className="gt-empty">Chưa có dữ liệu cho chữ {current}.</p>}
        {data && (
          <>
            <div className="gt-head">
              <div className="gt-stamp gt-hz" lang="zh-CN">{data.c}</div>
              <div>
                <h2>{data.c} · {shownReadings.length > 1 ? shownReadings.map((x) => x.r).join(" / ") : data.py}</h2>
                <div className="gt-meta">
                  {data.hsk && <span className="gt-tag">HSK {data.hsk === 7 ? "7–9" : data.hsk}</span>}
                  <span>{rows.length} từ ghép thường gặp, {view?.groups.length ?? 0} nhóm nghĩa</span>
                  <button type="button" className="gt-speak" onClick={() => speakHanzi(data.c, "zh-CN")}>
                    <Volume2 size={16} aria-hidden="true" /> Nghe
                  </button>
                </div>
              </div>
            </div>

            {focus && (
              <p className="gt-focus">
                Đang xem riêng âm <b>{focus}</b> ({fmt(amPct)} của chữ {data.c}). % của từ tính trong âm này.
              </p>
            )}

            <div className="gt-card" style={{ opacity: status === "loading" ? 0.5 : 1 }}>
              {readings && (
                <CollocCtx.Provider value={colCtx}>
                <BTree key={data.c + (focus ?? "")} data={data} rd={readings} focus={focus} multi={multi} onPick={setAm} gcolor={color}
                  minPct={minPct} onMinPct={setMinPct} />
                </CollocCtx.Provider>
              )}
            </div>
            <p className="gt-b-hidden">
              <b>Tỷ lệ</b> là tỷ lệ xuất hiện: % cạnh <b>nhóm nghĩa</b> là tổng tỷ lệ của các từ trong nhóm, % cạnh <b>từng từ</b> là phần của riêng từ đó,
              cả hai tính trên tổng số lần xuất hiện của mọi từ ghép với chữ {data.c}{focus ? ` mang âm ${focus}` : ""}.
            </p>

            {colloc && colCur && <Colloc ref={colRef} data={colloc} words={colWords} sel={colCur} onSel={setColSel} info={colInfo} />}

            <h2 className="gt-sec">Bảng các từ</h2>
            <div className="gt-table-wrap">
              <table className="gt-table">
                <thead>
                  <tr><th>Từ</th><th className="c-py">Pinyin</th><th>Nghĩa</th><th className="c-g">Nhóm nghĩa</th><th className="num">Tỷ lệ</th></tr>
                </thead>
                <tbody>
                  {shownRows.map((r) => (
                    <tr key={r.w + r.py}>
                      <td className="gt-hz" lang="zh-CN"><button type="button" className="gt-wlink" onClick={() => colCtx.pick(r.w)}
                        aria-label={`${r.w}: xem cách dùng`}>{r.w}</button>{r.hsk ? <span className="gt-tag" style={{ marginLeft: 8, fontFamily: "Noto Sans" }}>HSK {r.hsk === 7 ? "7–9" : r.hsk}</span> : null}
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
            {shownRows.length < rows.length && (
              <p className="gt-b-hidden">
                Bảng đang ẩn {rows.length - shownRows.length} từ chiếm dưới {String(minPct).replace(".", ",")}%.{" "}
                <button type="button" className="gt-b-more gt-inline" onClick={() => setMinPct(0)}>Hiện tất cả</button>
              </p>
            )}
            <p className="gt-note">
              Tỷ lệ là tỷ lệ xuất hiện (theo wordfreq): của nhóm nghĩa là tổng các từ trong nhóm, của từng từ là phần riêng từ đó, đều tính trong tổng các từ ghép được liệt kê, không phải trong cả tiếng Trung.
              Danh sách từ và pinyin lấy từ CC-CEDICT (CC BY-SA 4.0); cấp HSK theo chuẩn HSK 3.0, lấy từ complete-hsk-vocabulary (MIT). Nhóm nghĩa và nghĩa tiếng Việt do AI soạn, có thể còn chỗ chưa chuẩn.
              Bấm vào một từ trong các thẻ để nghe đọc.
            </p>
          </>
        )}
      </main>
    </div>
  );
};

export default GhepTu;
