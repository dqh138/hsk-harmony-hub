import { cn } from "@/lib/utils";

interface Props {
  hanzi: string;
  pinyin?: string;
  meaning?: string;
  /** Âm Hán Việt, ví dụ "ước thúc". */
  hanViet?: string;
  size?: "sentence" | "word" | "hero";
  className?: string;
}

const HANZI_SIZE = {
  sentence: "text-2xl",
  word: "text-4xl",
  hero: "text-6xl md:text-7xl",
} as const;

/**
 * Khối Hán – pinyin – Hán Việt – nghĩa dùng chung mọi nơi.
 * Nội dung học giữ yên tĩnh: nền phẳng, không hiệu ứng, chữ Hán tối thiểu 24px.
 */
const HanziBlock = ({ hanzi, pinyin, meaning, hanViet, size = "word", className }: Props) => (
  <div className={cn("space-y-1", className)}>
    {pinyin && <p className="font-body text-sm tracking-wide text-muted-foreground">{pinyin}</p>}
    <p lang="zh-CN" className={cn("font-hanzi font-semibold leading-tight text-foreground", HANZI_SIZE[size])}>
      {hanzi}
    </p>
    {(hanViet || meaning) && (
      <p className="font-body text-base leading-relaxed">
        {hanViet && <span className="font-semibold text-primary">{hanViet}</span>}
        {hanViet && meaning && <span className="text-muted-foreground"> · </span>}
        {meaning && <span className="text-foreground">{meaning}</span>}
      </p>
    )}
  </div>
);

export default HanziBlock;
