import { cn } from "@/lib/utils";
import { hskLevelName } from "@/data/grammarTypes";

const LEVEL_BG: Record<number, string> = {
  1: "bg-hsk1",
  2: "bg-hsk2",
  3: "bg-hsk3",
  4: "bg-hsk4",
  5: "bg-hsk5",
  6: "bg-hsk6",
  7: "bg-hsk7",
};

/** Huy hiệu cấp HSK 3.0 (7 hiện là "HSK 7–9"). Chữ trắng trên mọi màu cấp đều đạt ≥ 5:1 (theme sáng). */
const HskBadge = ({ level, className }: { level: number; className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold text-white dark:text-[hsl(9_33%_8%)]",
      LEVEL_BG[level] ?? "bg-muted-foreground",
      className,
    )}
  >
    HSK {hskLevelName(level)}
  </span>
);

export default HskBadge;
