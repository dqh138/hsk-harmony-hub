import { cn } from "@/lib/utils";

interface Props {
  speaker: string;
  avatar?: string;
  hanzi: string;
  pinyin?: string;
  meaning?: string;
  /** Lời của người học thì nằm bên phải. */
  self?: boolean;
}

/** Bong bóng hội thoại cho cảnh nhập vai trên bản đồ. */
const DialogueBubble = ({ speaker, avatar, hanzi, pinyin, meaning, self = false }: Props) => (
  <div className={cn("flex items-end gap-2", self && "flex-row-reverse")}>
    <span
      aria-hidden
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-edge bg-blush-soft text-lg"
    >
      {avatar ?? speaker.slice(0, 1)}
    </span>
    <div
      className={cn(
        "max-w-[80%] rounded-2xl border-2 border-edge px-4 py-2.5 shadow-sticker",
        self ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-card text-card-foreground",
      )}
    >
      <p className={cn("text-xs font-semibold", self ? "text-primary-foreground/90" : "text-muted-foreground")}>{speaker}</p>
      {pinyin && <p className={cn("text-xs", self ? "text-primary-foreground/90" : "text-muted-foreground")}>{pinyin}</p>}
      <p lang="zh-CN" className="font-hanzi text-xl leading-snug">{hanzi}</p>
      {meaning && <p className={cn("mt-0.5 text-sm", self ? "text-primary-foreground/90" : "text-muted-foreground")}>{meaning}</p>}
    </div>
  </div>
);

export default DialogueBubble;
