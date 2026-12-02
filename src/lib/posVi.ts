// Từ loại trong dữ liệu từ vựng phần lớn ghi tắt tiếng Anh ("v.", "n./adj."...), một số đã là tiếng Việt.
// Hàm này đổi sang tên tiếng Việt để hiển thị; giá trị lạ (lỗi dữ liệu) thì không hiện.
const MAP: Record<string, string> = {
  "v.": "động từ",
  "n.": "danh từ",
  "adj.": "tính từ",
  "adv.": "phó từ",
  "conj.": "liên từ",
  "prep.": "giới từ",
  "pron.": "đại từ",
  "num.": "số từ",
  "m.": "lượng từ",
  "part.": "trợ từ",
  "int.": "thán từ",
  "aux.": "năng nguyện",
  "phrase": "cụm từ",
};

const VI_WORD = /^(danh|động|tính|trạng|phó|giới|liên|lượng|số|trợ|đại|thán|cụm)/i;

export function posVi(pos: string | undefined): string {
  if (!pos) return "";
  if (pos === "v. aux.") return "động từ năng nguyện";
  const parts = pos.split("/").map((p) => p.trim());
  const out = parts.map((p) => MAP[p] ?? (VI_WORD.test(p) ? p.toLowerCase() : ""));
  return out.every(Boolean) ? out.join(" / ") : "";
}
