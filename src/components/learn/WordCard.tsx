import HanziBlock from "./HanziBlock";
import HskBadge from "./HskBadge";
import StampRow, { type StampKey } from "./StampRow";

export interface Collocation {
  phrase: string;
  meaning: string;
  /** Tỉ lệ (%) trong các tân ngữ / từ đi kèm của từ này. */
  share?: number;
}

interface Props {
  hanzi: string;
  pinyin: string;
  hanViet?: string;
  meaning: string;
  level: number;
  earned: StampKey[];
  collocations?: Collocation[];
}

/** Thẻ từ: khung kiểu sticker, bên trong giữ phẳng để đọc. */
const WordCard = ({ hanzi, pinyin, hanViet, meaning, level, earned, collocations = [] }: Props) => (
  <article className="rounded-[20px] border-2 border-edge bg-card p-5 shadow-sticker">
    <header className="flex items-start justify-between gap-3">
      <HanziBlock hanzi={hanzi} pinyin={pinyin} hanViet={hanViet} meaning={meaning} />
      <HskBadge level={level} />
    </header>

    <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
      <StampRow earned={earned} size="sm" />
      <span className="text-sm font-semibold text-muted-foreground">{earned.length}/5</span>
    </div>

    {collocations.length > 0 && (
      <section className="mt-4">
        <h4 className="text-sm font-bold text-foreground">Hay đi với</h4>
        <ul className="mt-2 space-y-1.5">
          {collocations.map((c) => (
            <li key={c.phrase} className="flex items-center gap-3 text-sm">
              <span lang="zh-CN" className="font-hanzi text-base text-foreground">{c.phrase}</span>
              <span className="flex-1 text-muted-foreground">{c.meaning}</span>
              {c.share != null && (
                <span className="w-20" aria-label={`${c.share}%`}>
                  <span className="block h-1.5 rounded-full bg-muted">
                    <span className="block h-full rounded-full bg-primary" style={{ width: `${c.share}%` }} />
                  </span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>
    )}
  </article>
);

export default WordCard;
