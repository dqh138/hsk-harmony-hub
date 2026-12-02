import { Check, Sparkles, X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type FeedbackKind = "correct" | "close" | "wrong";

const STYLE: Record<FeedbackKind, { box: string; icon: ReactNode; label: string }> = {
  correct: { box: "border-success bg-success-soft", icon: <Check className="h-5 w-5 text-success" />, label: "Chính xác" },
  close: { box: "border-spark bg-spark-soft", icon: <Sparkles className="h-5 w-5 text-foreground" />, label: "Gần đúng" },
  wrong: { box: "border-error bg-error-soft", icon: <X className="h-5 w-5 text-error" />, label: "Chưa đúng" },
};

/**
 * Phản hồi đúng / gần đúng / sai. Luôn có biểu tượng và chữ, không chỉ dựa vào màu;
 * "sai" dùng màu cam, không dùng đỏ thương hiệu.
 */
const FeedbackBanner = ({ kind, children, className }: { kind: FeedbackKind; children?: ReactNode; className?: string }) => {
  const s = STYLE[kind];
  return (
    <div role="status" className={cn("flex items-start gap-3 rounded-xl border-2 px-4 py-3", s.box, className)}>
      <span className="mt-0.5 shrink-0">{s.icon}</span>
      <div className="space-y-0.5">
        <p className="font-semibold text-foreground">{s.label}</p>
        {children && <div className="text-sm text-foreground">{children}</div>}
      </div>
    </div>
  );
};

export default FeedbackBanner;
