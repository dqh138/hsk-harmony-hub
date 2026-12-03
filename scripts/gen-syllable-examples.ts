/**
 * Sinh dữ liệu chữ Hán ví dụ cho bảng âm tiết ở trang /pinyin:
 *   - src/data/pinyinToneExamples.ts  (tiếng Phổ thông, 4 thanh)
 *   - src/data/jyutpingSyllables.ts   (tiếng Quảng Đông, Jyutping 6 thanh)
 *
 * Nguồn dữ liệu: Unicode Han Database (Unihan), giấy phép Unicode License v3
 * (https://www.unicode.org/license.txt) — tự do dùng, sửa, phân phối, chỉ cần giữ ghi chú bản quyền.
 *   kMandarin    : cách đọc Phổ thông phổ biến nhất của chữ
 *   kHanyuPinlu  : tần suất từng cách đọc (现代汉语频率词典)
 *   kTGHZ2013    : 通用规范汉字表 (8105 chữ thông dụng)
 *   kCantonese   : cách đọc Quảng Đông theo Jyutping (粵拼, phương án của Hội Ngôn ngữ học Hồng Kông LSHK)
 *   kGradeLevel  : cấp tiểu học Hồng Kông mà chữ được dạy (chữ Quảng Đông thường gặp)
 *   kTraditionalVariant / kSimplifiedVariant : chữ phồn thể ↔ giản thể
 * Nghĩa tiếng Việt lấy từ kho từ vựng HSK của NanieHSK (src/data/hsk*Vocab.ts).
 *
 * Cách chạy (tải Unihan.zip ở https://www.unicode.org/Public/UCD/latest/ucd/Unihan.zip rồi giải nén):
 *   npx vite-node scripts/gen-syllable-examples.ts -- <thư mục chứa Unihan_*.txt>
 * Sau đó: git checkout -- supabase/functions/mcp/index.ts (nếu plugin sinh lại file này).
 */
import fs from "node:fs";
import path from "node:path";
import { pinyin } from "pinyin-pro";
import { allVocab } from "../src/data/vocab";
import { PINYIN_GROUPS } from "../src/data/pinyinSyllables";

const unihanDir = process.argv.slice(2).find((a) => a !== "--");
if (!unihanDir) throw new Error("Thiếu đường dẫn thư mục Unihan");

// ---------- Đọc Unihan ----------
const props = new Map<string, Record<string, string>>();
for (const file of fs.readdirSync(unihanDir).filter((f) => /^Unihan_.*\.txt$/.test(f))) {
  for (const line of fs.readFileSync(path.join(unihanDir, file), "utf8").split("\n")) {
    if (!line.startsWith("U+")) continue;
    const [cp, key, value] = line.split("\t");
    const ch = String.fromCodePoint(parseInt(cp.slice(2), 16));
    let rec = props.get(ch);
    if (!rec) props.set(ch, (rec = {}));
    rec[key] = value.trim();
  }
}
const isBmpHan = (ch: string) => {
  const c = ch.codePointAt(0)!;
  return c >= 0x4e00 && c <= 0x9fff && ch.length === 1;
};
/** Thứ tự trong 通用规范汉字表 (kTGH "2013:N"): 1–3500 là chữ cấp 1, thường gặp nhất. */
const commonness = (p: Record<string, string>) => {
  const idx = parseInt(p.kTGH?.match(/2013:(\d+)/)?.[1] ?? "0", 10);
  if (!idx) return 0;
  return Math.round(((8105 - idx) / 8105) * 400) + (idx <= 3500 ? 300 : 0);
};
/** Biến thể đầu tiên khác chính chữ đó (Unihan có khi liệt kê cả chữ gốc, vd 广: "U+5E7F U+5EE3"). */
const firstVariant = (v?: string, self?: string) =>
  v
    ?.split(" ")
    .map((x) => String.fromCodePoint(parseInt(x.slice(2), 16)))
    .find((c) => c !== self);

// ---------- Pinyin có dấu -> khóa "ma1" ----------
const MARKS: Record<string, [string, number]> = {};
const addMarks = (base: string, list: string) => [...list].forEach((m, i) => (MARKS[m] = [base, i + 1]));
addMarks("a", "āáǎà");
addMarks("o", "ōóǒò");
addMarks("e", "ēéěè");
addMarks("i", "īíǐì");
addMarks("u", "ūúǔù");
addMarks("v", "ǖǘǚǜ");
const COMBINING: Record<string, number> = { "̄": 1, "́": 2, "̌": 3, "̀": 4 };
const toneKey = (raw: string): string | null => {
  let base = "";
  let tone = 0;
  for (const ch of raw.normalize("NFD").normalize("NFC")) {
    if (MARKS[ch]) {
      base += MARKS[ch][0];
      tone = MARKS[ch][1];
    } else if (ch === "ü") base += "v";
    else if (ch === "ế") (base += "ê"), (tone = 2);
    else if (ch === "ề") (base += "ê"), (tone = 4);
    else if (COMBINING[ch]) tone = COMBINING[ch];
    else if (/[a-zê]/.test(ch)) base += ch;
  }
  return tone ? base + tone : null;
};
const toneKeyNum = (num: string) => num.replace(/ü/g, "v"); // pinyin-pro toneType "num": "ma1", "lü4"

// ---------- Nghĩa tiếng Việt từ kho HSK ----------
const singleMeaning = new Map<string, { meaning: string; level: number }>();
const inWordMeaning = new Map<string, string>(); // "妈|ma1" -> "trong 妈妈 — mẹ; má"
const hskChars = new Set<string>();
for (const w of [...allVocab].sort((a, b) => a.level - b.level)) {
  const chars = [...w.hanzi];
  chars.forEach((c) => hskChars.add(c));
  if (chars.length === 1 && !singleMeaning.has(w.hanzi)) {
    singleMeaning.set(w.hanzi, { meaning: w.meaning, level: w.level });
    continue;
  }
  const readings = pinyin(w.hanzi, { toneType: "num", type: "array", v: true });
  if (readings.length !== chars.length) continue;
  chars.forEach((c, i) => {
    const k = `${c}|${toneKeyNum(readings[i])}`;
    if (!inWordMeaning.has(k)) inWordMeaning.set(k, `trong ${w.hanzi} — ${w.meaning}`);
  });
}
const meaningFor = (ch: string, key: string, alt?: string) => {
  for (const c of [ch, alt].filter(Boolean) as string[]) {
    const s = singleMeaning.get(c);
    if (s) {
      // chỉ dùng nghĩa của từ một chữ khi cách đọc của từ đó trùng khóa
      const r = pinyin(c, { toneType: "num", v: true });
      if (toneKeyNum(r) === key) return s.meaning;
    }
  }
  for (const c of [ch, alt].filter(Boolean) as string[]) {
    const m = inWordMeaning.get(`${c}|${key}`);
    if (m) return m;
  }
  return undefined;
};

// ================= Tiếng Phổ thông =================
type Cand = { ch: string; score: number };
const mandarinCands = new Map<string, Cand[]>();
for (const [ch, p] of props) {
  if (!isBmpHan(ch) || !p.kMandarin) continue;
  // Khóa = cách đọc khi chữ đứng riêng theo pinyin-pro (gần với giọng đọc của trình duyệt),
  // miễn là Unihan cũng ghi nhận cách đọc đó (kMandarin, kHanyuPinlu hoặc kTGHZ2013).
  const unihanKeys = new Set(
    [p.kMandarin, p.kHanyuPinlu, p.kTGHZ2013]
      .filter(Boolean)
      .flatMap((v) => v.split(" "))
      .map((x) => toneKey(x.replace(/\(.*/, "").replace(/^.*:/, "")))
      .filter(Boolean),
  );
  const key = toneKeyNum(pinyin(ch, { toneType: "num", v: true }));
  if (!unihanKeys.has(key)) continue;
  // Điểm: chữ có trong HSK > tần suất cách đọc > chữ thông dụng > chữ hiếm
  let score = 0;
  const pinlu = p.kHanyuPinlu?.split(" ").find((x) => toneKey(x.replace(/\(.*/, "")) === key);
  if (pinlu) score += 1000 + Math.log10(1 + parseInt(pinlu.match(/\((\d+)/)?.[1] ?? "0", 10)) * 100;
  if (hskChars.has(ch)) score += 3000;
  if (singleMeaning.has(ch)) score += 2000 - singleMeaning.get(ch)!.level * 100;
  if (p.kTGHZ2013) score += 500;
  else if (!hskChars.has(ch)) score -= 5000; // ngoài 8105 chữ thông dụng: giọng đọc dễ sai, coi như không có
  if (p.kFrequency) score += (6 - parseInt(p.kFrequency, 10)) * 80;
  score += commonness(p);
  // chữ đa âm: TTS có thể đọc sai -> hạ điểm
  const readings = p.kHanyuPinlu?.split(" ").length ?? p.kTGHZ2013?.split(" ").length ?? 1;
  if (readings > 1) score -= 400;
  const list = mandarinCands.get(key) ?? [];
  list.push({ ch, score });
  mandarinCands.set(key, list);
}
const best = (list?: Cand[]) => list?.sort((a, b) => b.score - a.score)[0];

const mandarinOut: Record<string, string[]> = {};
const mandarinMeaning: Record<string, string> = {};
const mandarinGaps: string[] = [];
// dia (嗲), yo (哟) đã có trong pinyinSyllables.ts; lo (咯), ê (欸) chỉ có thanh nhẹ / chữ đa âm nên không đưa vào bảng.
const extraSyllables: string[] = [];
const allSyllables = [...PINYIN_GROUPS.flatMap((g) => g.syllables), ...extraSyllables];
for (const syl of allSyllables) {
  const row: string[] = [];
  for (let t = 1; t <= 4; t++) {
    const key = syl + t;
    const b = best(mandarinCands.get(key));
    const ok = b && b.score > -1000;
    row.push(ok ? b.ch : "");
    if (!ok) mandarinGaps.push(key);
    if (ok) {
      const m = meaningFor(b.ch, key);
      if (m) mandarinMeaning[b.ch] = m;
    }
  }
  mandarinOut[syl] = row;
}

// ================= Tiếng Quảng Đông =================
const JYUT_INITIALS = ["gw", "kw", "ng", "b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "w", "z", "c", "s", "j"];
const COLLOQUIAL = "啲嘅咩掟嘢咗喺冇佢嚟睇嗰乜嘞喇囉吖㗎噃啫靚搵啱瞓咁噉嘥哋唔";
const isCommonCanto = (ch: string, p: Record<string, string>) =>
  !!(p.kGradeLevel || p.kTGHZ2013 || hskChars.has(ch) || COLLOQUIAL.includes(ch));
const cantoCands = new Map<string, Cand[]>();
const cantoInventory = new Set<string>();
for (const [ch, p] of props) {
  if (!p.kCantonese || (!isBmpHan(ch) && !COLLOQUIAL.includes(ch))) continue;
  const readings = p.kCantonese.split(" ");
  const common = isCommonCanto(ch, p);
  for (const r of readings) {
    const m = r.match(/^([a-z]+)([1-6])$/);
    if (!m) continue;
    if (!common) continue; // chỉ lấy chữ thông dụng làm ví dụ và để xác định âm tiết
    cantoInventory.add(m[1]);
    let score = 0;
    if (readings.length === 1) score += 4000; // một cách đọc: TTS đọc đúng
    if (singleMeaning.has(ch)) score += 1500;
    if (hskChars.has(ch)) score += 1200;
    if (COLLOQUIAL.includes(ch)) score += 1000;
    if (p.kGradeLevel) score += 1400 - parseInt(p.kGradeLevel, 10) * 100;
    if (p.kTGHZ2013) score += 600;
    if (p.kFrequency) score += (6 - parseInt(p.kFrequency, 10)) * 80;
    score += commonness(p);
    // Bản phồn thể của chữ giản thể (hoặc ngược lại) đã là ứng viên -> tránh trùng
    if (firstVariant(p.kSimplifiedVariant, ch)) score -= 50;
    const key = m[1] + m[2];
    const list = cantoCands.get(key) ?? [];
    list.push({ ch, score });
    cantoCands.set(key, list);
  }
}
const splitJyut = (syl: string): [string, string] => {
  if (syl === "m" || syl === "ng") return ["", syl];
  const ini = JYUT_INITIALS.find((i) => syl.startsWith(i) && syl.length > i.length);
  return ini ? [ini, syl.slice(ini.length)] : ["", syl];
};
const cantoOut: Record<string, string[]> = {};
const cantoMeaning: Record<string, string> = {};
const cantoTrad: Record<string, string> = {};
for (const syl of [...cantoInventory].sort()) {
  const row: string[] = [];
  for (let t = 1; t <= 6; t++) {
    const list = cantoCands.get(syl + t)?.filter((c) => c.score >= 600);
    const b = best(list);
    row.push(b ? b.ch : "");
    if (!b) continue;
    const p = props.get(b.ch)!;
    const trad = firstVariant(p.kTraditionalVariant, b.ch);
    if (trad && trad !== b.ch && props.get(trad)?.kCantonese?.split(" ").includes(syl + t)) cantoTrad[b.ch] = trad;
    const simp = firstVariant(p.kSimplifiedVariant, b.ch);
    const mandarinKey = props.get(b.ch)?.kMandarin ? toneKey(props.get(b.ch)!.kMandarin.split(" ")[0]) : null;
    const s = singleMeaning.get(b.ch) ?? (simp ? singleMeaning.get(simp) : undefined);
    if (s) cantoMeaning[b.ch] = s.meaning;
    else if (mandarinKey) {
      const m = meaningFor(b.ch, mandarinKey, simp);
      if (m) cantoMeaning[b.ch] = m;
    }
  }
  if (row.some(Boolean)) cantoOut[syl] = row;
}

// ---------- Ghi file ----------
const HEADER = (what: string) => `// TỰ SINH bởi scripts/gen-syllable-examples.ts — đừng sửa tay, chạy lại script.
// ${what}
// Nguồn: Unicode Han Database (Unihan) ${props.get("一") ? "" : ""}— Unicode License v3, https://www.unicode.org/license.txt
//        © 1991-2026 Unicode, Inc. Chữ ví dụ chọn theo kMandarin/kHanyuPinlu/kTGHZ2013/kCantonese/kGradeLevel.
// Nghĩa tiếng Việt: kho từ vựng HSK của NanieHSK.
/* eslint-disable */
`;
const lit = (o: unknown) => JSON.stringify(o, null, 0).replace(/\],"/g, '],\n  "').replace(/^\{/, "{\n  ").replace(/\}$/, ",\n}");
const litMap = (o: Record<string, string>) =>
  "{\n" + Object.entries(o).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`).join("\n") + "\n}";

fs.writeFileSync(
  "src/data/pinyinToneExamples.ts",
  HEADER("Chữ Hán ví dụ cho từng âm tiết pinyin × 4 thanh (\"\" = không có chữ thông dụng đọc như vậy).") +
    `\nexport const PINYIN_TONE_CHARS: Record<string, readonly string[]> = ${lit(mandarinOut)};\n` +
    `\nexport const PINYIN_CHAR_MEANINGS: Record<string, string> = ${litMap(mandarinMeaning)};\n`,
);
fs.writeFileSync(
  "src/data/jyutpingSyllables.ts",
  HEADER("Âm tiết tiếng Quảng Đông (Jyutping) × 6 thanh, kèm chữ Hán ví dụ (\"\" = không có chữ thông dụng).") +
    `\n/** Âm tiết -> chữ ví dụ cho thanh 1..6. */\nexport const JYUTPING_TONE_CHARS: Record<string, readonly string[]> = ${lit(cantoOut)};\n` +
    `\n/** Chữ giản thể -> chữ phồn thể tương ứng (để hiển thị và đọc bằng giọng Hồng Kông). */\nexport const JYUTPING_TRADITIONAL: Record<string, string> = ${litMap(cantoTrad)};\n` +
    `\nexport const JYUTPING_CHAR_MEANINGS: Record<string, string> = ${litMap(cantoMeaning)};\n`,
);

const inits = new Set([...cantoInventory].map((s) => splitJyut(s)[0]));
const finals = new Set([...cantoInventory].map((s) => splitJyut(s)[1]));
console.log(
  JSON.stringify(
    {
      mandarinSyllables: allSyllables.length,
      mandarinGaps: `${mandarinGaps.length}: ${mandarinGaps.join(" ")}`,
      mandarinNoSound: allSyllables.filter((s) => mandarinOut[s].every((c) => !c)).join(" "),
      mandarinWithMeaning: Object.keys(mandarinMeaning).length,
      extra: Object.fromEntries(extraSyllables.map((s) => [s, mandarinOut[s]])),
      cantoSyllables: Object.keys(cantoOut).length,
      cantoCells: Object.values(cantoOut).flat().filter(Boolean).length,
      cantoInitials: [...inits].join(" "),
      cantoFinals: [...finals].sort().join(" "),
      cantoMeaning: Object.keys(cantoMeaning).length,
    },
    null,
    1,
  ),
);
