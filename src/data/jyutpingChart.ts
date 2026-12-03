// Cấu trúc bảng âm tiết tiếng Quảng Đông theo Jyutping (粵拼), phương án ghi âm của
// Hội Ngôn ngữ học Hồng Kông (LSHK, 1993). Danh sách âm tiết và chữ ví dụ ở
// src/data/jyutpingSyllables.ts (sinh từ Unihan kCantonese, Unicode License v3).
//
// Thanh điệu: dùng hệ 6 thanh của Jyutping. Hệ 9 thanh truyền thống tách thêm 3 "thanh nhập"
// (7, 8, 9) cho âm tiết tắc kết thúc bằng -p, -t, -k; trong Jyutping chúng được ghi là 1, 3, 6
// vì cao độ trùng với ba thanh đó.

import { JYUTPING_TONE_CHARS } from "./jyutpingSyllables";

export const JYUTPING_INITIALS: { initial: string; note: string }[] = [
  { initial: "", note: "Không có thanh mẫu" },
  { initial: "b", note: "Âm môi" },
  { initial: "p", note: "Âm môi" },
  { initial: "m", note: "Âm môi" },
  { initial: "f", note: "Âm môi răng" },
  { initial: "d", note: "Âm đầu lưỡi" },
  { initial: "t", note: "Âm đầu lưỡi" },
  { initial: "n", note: "Âm mũi đầu lưỡi" },
  { initial: "l", note: "Âm bên đầu lưỡi" },
  { initial: "g", note: "Âm gốc lưỡi" },
  { initial: "k", note: "Âm gốc lưỡi" },
  { initial: "ng", note: "Âm mũi gốc lưỡi" },
  { initial: "h", note: "Âm họng" },
  { initial: "gw", note: "Âm gốc lưỡi tròn môi" },
  { initial: "kw", note: "Âm gốc lưỡi tròn môi" },
  { initial: "w", note: "Bán nguyên âm" },
  { initial: "z", note: "Âm đầu lưỡi trước" },
  { initial: "c", note: "Âm đầu lưỡi trước" },
  { initial: "s", note: "Âm đầu lưỡi trước" },
  { initial: "j", note: "Bán nguyên âm" },
];

/** Thứ tự cột vận mẫu, xếp theo nguyên âm chính rồi âm cuối (-i -u -m -n -ng -p -t -k). */
export const JYUTPING_FINAL_ORDER = [
  "aa", "aai", "aau", "aam", "aan", "aang", "aap", "aat", "aak",
  "a", "ai", "au", "am", "an", "ang", "ap", "at", "ak",
  "e", "ei", "eu", "em", "eng", "ep", "ek",
  "i", "iu", "im", "in", "ing", "ip", "it", "ik",
  "o", "oi", "ou", "on", "ong", "ot", "ok",
  "oe", "oeng", "oek",
  "eoi", "eon", "eot",
  "u", "ui", "un", "ung", "ut", "uk",
  "yu", "yun", "yut",
  "m", "ng",
];

const INITIAL_PREFIXES = ["gw", "kw", "ng", "b", "p", "m", "f", "d", "t", "n", "l", "g", "k", "h", "w", "z", "c", "s", "j"];

/** Tách âm tiết Jyutping thành [thanh mẫu, vận mẫu]. "m", "ng" đứng riêng là âm mũi tự thành âm tiết. */
export const splitJyutping = (syllable: string): [string, string] => {
  if (syllable === "m" || syllable === "ng") return ["", syllable];
  const ini = INITIAL_PREFIXES.find((i) => syllable.startsWith(i) && syllable.length > i.length);
  return ini ? [ini, syllable.slice(ini.length)] : ["", syllable];
};

/** Âm tiết tắc (kết thúc -p, -t, -k): thanh 1, 3, 6 chính là thanh nhập 7, 8, 9 truyền thống. */
export const isCheckedSyllable = (syllable: string) => /[ptk]$/.test(syllable);

export const JYUTPING_TONE_LABELS = [
  { tone: 1, name: "Thanh 1", cn: "阴平", desc: "Cao ngang (55)" },
  { tone: 2, name: "Thanh 2", cn: "阴上", desc: "Từ giữa lên cao (35)" },
  { tone: 3, name: "Thanh 3", cn: "阴去", desc: "Ngang ở giữa (33)" },
  { tone: 4, name: "Thanh 4", cn: "阳平", desc: "Thấp, đi xuống (21)" },
  { tone: 5, name: "Thanh 5", cn: "阳上", desc: "Thấp, hơi lên (23)" },
  { tone: 6, name: "Thanh 6", cn: "阳去", desc: "Thấp ngang (22)" },
] as const;

/** Tên thanh nhập trong hệ 9 thanh, dùng cho âm tiết tắc. */
export const JYUTPING_CHECKED_NAMES: Record<number, string> = {
  1: "thanh nhập 7 · 上阴入",
  3: "thanh nhập 8 · 下阴入",
  6: "thanh nhập 9 · 阳入",
};

export const JYUTPING_ALL_SYLLABLES = Object.keys(JYUTPING_TONE_CHARS);
