import { PINYIN_CHAR_MEANINGS, PINYIN_TONE_CHARS } from "@/data/pinyinToneExamples";
import { JYUTPING_CHAR_MEANINGS, JYUTPING_TONE_CHARS, JYUTPING_TRADITIONAL } from "@/data/jyutpingSyllables";

export interface SyllableExample {
  /** chữ Hán hiển thị (giản thể nếu có) */
  hanzi: string;
  /** chữ phồn thể, nếu khác chữ hiển thị */
  traditional?: string;
  /** nghĩa tiếng Việt, nếu chữ có trong kho từ vựng HSK */
  meaning?: string;
}

/**
 * Chữ Hán ví dụ cho một âm tiết pinyin ở thanh 1–4 ("nv" = nü).
 * Dữ liệu sinh sẵn bởi scripts/gen-syllable-examples.ts từ Unihan; chỉ chọn chữ thông dụng
 * mà cách đọc khi đứng riêng đúng là âm tiết + thanh này, để giọng đọc trình duyệt đọc đúng.
 */
export const getExample = (syllable: string, tone: number): SyllableExample | undefined => {
  const hanzi = PINYIN_TONE_CHARS[syllable]?.[tone - 1];
  if (!hanzi) return undefined;
  return { hanzi, meaning: PINYIN_CHAR_MEANINGS[hanzi] };
};

/** Chữ Hán ví dụ cho một âm tiết Jyutping ở thanh 1–6. */
export const getJyutpingExample = (syllable: string, tone: number): SyllableExample | undefined => {
  const hanzi = JYUTPING_TONE_CHARS[syllable]?.[tone - 1];
  if (!hanzi) return undefined;
  return { hanzi, traditional: JYUTPING_TRADITIONAL[hanzi], meaning: JYUTPING_CHAR_MEANINGS[hanzi] };
};
