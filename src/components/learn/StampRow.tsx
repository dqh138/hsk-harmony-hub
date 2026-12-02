import { cn } from "@/lib/utils";

export type StampKey = "recognize" | "listen" | "speak" | "root" | "retain";

export const STAMPS: { key: StampKey; hanzi: string; label: string; hint: string }[] = [
  { key: "recognize", hanzi: "认", label: "Nhận", hint: "Đọc thấy trong câu là hiểu" },
  { key: "listen", hanzi: "听", label: "Nghe", hint: "Nghe ra và viết đúng chữ" },
  { key: "speak", hanzi: "说", label: "Nói", hint: "Dùng được khi nói, phát âm đạt" },
  { key: "root", hanzi: "拆", label: "Hiểu gốc", hint: "Hiểu cấu tạo qua Hán Việt" },
  { key: "retain", hanzi: "记", label: "Nhớ lâu", hint: "Vẫn nhớ sau nhiều ngày" },
];

interface Props {
  earned: StampKey[];
  size?: "sm" | "md";
  showLabels?: boolean;
  className?: string;
}

/** Hàng 5 con dấu của một từ: dấu đỏ khi đạt, viền rỗng khi chưa. */
const StampRow = ({ earned, size = "md", showLabels = false, className }: Props) => {
  const done = new Set(earned);
  return (
    <ul
      className={cn("flex items-start gap-2", className)}
      aria-label={`Đã đạt ${done.size}/5 con dấu`}
    >
      {STAMPS.map((s) => {
        const on = done.has(s.key);
        return (
          <li key={s.key} className="flex flex-col items-center gap-1" title={`${s.label}: ${s.hint}`}>
            <span
              className={cn(
                "grid place-items-center rounded-lg border-2 font-hanzi font-bold transition-transform",
                size === "sm" ? "h-7 w-7 text-sm" : "h-10 w-10 text-lg",
                on
                  ? "rotate-[-6deg] border-primary bg-primary text-primary-foreground shadow-sticker"
                  : "border-dashed border-border bg-card text-muted-foreground",
              )}
            >
              {s.hanzi}
            </span>
            {showLabels && <span className="text-xs text-muted-foreground">{s.label}</span>}
            <span className="sr-only">{on ? "đã đạt" : "chưa đạt"}</span>
          </li>
        );
      })}
    </ul>
  );
};

export default StampRow;
