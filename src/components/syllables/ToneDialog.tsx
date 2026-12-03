import { useEffect, useRef, useState, type ReactNode } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { speakHanzi, type SpeechLang } from "@/lib/speech";
import type { SyllableExample } from "@/lib/pinyinExamples";

export interface ToneInfo {
  tone: number;
  name: string;
  cn: string;
  desc: string;
}

interface ToneDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  tones: readonly ToneInfo[];
  /** cách viết âm tiết ở thanh này (vd "mā", "maa1") */
  romanize: (tone: number) => string;
  example: (tone: number) => SyllableExample | undefined;
  lang: SpeechLang;
  /** chú thích thêm cho từng thanh (vd tên thanh nhập) */
  toneExtra?: (tone: number) => string | undefined;
  note?: ReactNode;
}

/** Hộp thoại nghe một âm tiết ở từng thanh, mỗi thanh đọc một chữ Hán ví dụ. */
const ToneDialog = ({ open, onClose, title, tones, romanize, example, lang, toneExtra, note }: ToneDialogProps) => {
  const [playing, setPlaying] = useState<number | null>(null);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const play = (tone: number, ex: SyllableExample) => {
    setPlaying(tone);
    // giọng Hồng Kông đọc chữ phồn thể tự nhiên hơn
    speakHanzi(lang === "zh-HK" ? ex.traditional ?? ex.hanzi : ex.hanzi, lang);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPlaying(null), 900);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-3xl font-extrabold text-edge">{title}</DialogTitle>
          <DialogDescription>Bấm từng thanh để nghe chữ Hán ví dụ được đọc lên.</DialogDescription>
        </DialogHeader>

        <div className="grid gap-2">
          {tones.map(({ tone, name, cn: toneCn, desc }) => {
            const ex = example(tone);
            const extra = toneExtra?.(tone);
            if (!ex) {
              // thanh không có chữ ví dụ: một dòng gọn, không bấm được
              return (
                <div
                  key={tone}
                  className="flex items-center gap-3 rounded-xl border-2 border-dashed border-border px-3 py-2 text-muted-foreground"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold">
                    {tone}
                  </span>
                  <span className="min-w-0 flex-1 text-sm">
                    <span className="font-semibold">{romanize(tone)}</span> · {desc}
                  </span>
                  <span className="shrink-0 text-xs">Không có chữ</span>
                  <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
                </div>
              );
            }
            const body = (
              <>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-edge">
                  {tone}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-bold leading-tight">{romanize(tone)}</span>
                  <span className="block text-xs text-muted-foreground">
                    {name} · <span lang="zh-CN">{toneCn}</span> — {desc}
                    {extra && <> · {extra}</>}
                  </span>
                </span>
                <span className="max-w-[8.5rem] shrink-0 text-right">
                  <span lang={lang} className="block font-hanzi text-3xl leading-tight">
                    {ex.hanzi}
                    {ex.traditional && <span className="ml-1 text-lg text-muted-foreground">({ex.traditional})</span>}
                  </span>
                  {ex.meaning && <span className="line-clamp-2 block text-xs text-muted-foreground">{ex.meaning}</span>}
                </span>
                <Volume2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              </>
            );
            return (
              <button
                key={tone}
                type="button"
                onClick={() => play(tone, ex)}
                aria-label={`Nghe ${romanize(tone)}, chữ ${ex.hanzi}`}
                className={cn(
                  "flex items-center gap-3 rounded-xl border-2 border-border p-3 text-left transition-colors",
                  "hover:border-primary/50 hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  playing === tone && "border-primary bg-primary/10",
                )}
              >
                {body}
              </button>
            );
          })}
        </div>
        {note && <div className="text-xs leading-relaxed text-muted-foreground">{note}</div>}
      </DialogContent>
    </Dialog>
  );
};

export default ToneDialog;
