/** Cấp HSK 3.0: 1–6, và 7 là nhóm gộp cấp 7–9. */
export type HSKLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7;

/** Các cấp HSK 3.0 theo thứ tự (7 = cấp 7–9). */
export const HSK_LEVELS: HSKLevel[] = [1, 2, 3, 4, 5, 6, 7];

/** Tên cấp để hiển thị: số cấp, riêng 7 là "7–9". */
export const hskLevelName = (level: number): string => (level === 7 ? "7–9" : String(level));

export type GrammarCategory =
  | "basic-sentence"
  | "particles"
  | "questions"
  | "negation"
  | "comparison"
  | "time"
  | "complement"
  | "conjunctions"
  | "prepositions"
  | "measure-words"
  | "adverbs"
  | "auxiliary-verbs"
  | "special-structures"
  | "passive"
  | "causative"
  | "emphasis"
  | "conditional"
  | "rhetoric"
  | "formal-expressions"
  | "complex-structures";

export interface Example {
  chinese: string;
  pinyin: string;
  /** bản dịch tiếng Việt */
  vi: string;
}

export interface GrammarPoint {
  id: string;
  level: HSKLevel;
  pattern: string;
  name: string;
  explanation: string;
  structure: string;
  category: GrammarCategory;
  examples: Example[];
}

export const categoryLabels: Record<GrammarCategory, string> = {
  "basic-sentence": "Câu cơ bản",
  particles: "Trợ từ",
  questions: "Câu hỏi",
  negation: "Phủ định",
  comparison: "So sánh",
  time: "Biểu đạt thời gian",
  complement: "Bổ ngữ",
  conjunctions: "Liên từ",
  prepositions: "Giới từ",
  "measure-words": "Lượng từ",
  adverbs: "Phó từ",
  "auxiliary-verbs": "Động từ năng nguyện",
  "special-structures": "Cấu trúc đặc biệt",
  passive: "Câu bị động",
  causative: "Câu sai khiến",
  emphasis: "Nhấn mạnh",
  conditional: "Câu điều kiện",
  rhetoric: "Tu từ",
  "formal-expressions": "Văn phong trang trọng",
  "complex-structures": "Cấu trúc phức",
};

export const hskLevelColors: Record<HSKLevel, string> = {
  1: "bg-hsk1",
  2: "bg-hsk2",
  3: "bg-hsk3",
  4: "bg-hsk4",
  5: "bg-hsk5",
  6: "bg-hsk6",
  7: "bg-hsk7",
};

export const hskLevelTextColors: Record<HSKLevel, string> = {
  1: "text-hsk1",
  2: "text-hsk2",
  3: "text-hsk3",
  4: "text-hsk4",
  5: "text-hsk5",
  6: "text-hsk6",
  7: "text-hsk7",
};

export const hskLevelBorderColors: Record<HSKLevel, string> = {
  1: "border-hsk1",
  2: "border-hsk2",
  3: "border-hsk3",
  4: "border-hsk4",
  5: "border-hsk5",
  6: "border-hsk6",
  7: "border-hsk7",
};
