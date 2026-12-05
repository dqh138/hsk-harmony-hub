import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { ChineseDecorInline } from "@/components/ChineseDecor";
import { HSKLevel, hskLevelColors, hskLevelTextColors } from "@/data/grammarTypes";
import { cn } from "@/lib/utils";

// Ngữ pháp vẫn chia theo cấp HSK 2.0 cũ (1–6), chưa có nguồn đối chiếu đề cương ngữ pháp HSK 3.0.
type GrammarLevel = Exclude<HSKLevel, 7>;
const levels: GrammarLevel[] = [1, 2, 3, 4, 5, 6];
const displayCounts: Record<GrammarLevel, number> = { 1: 15, 2: 30, 3: 50, 4: 75, 5: 100, 6: 130 };

const levelDescriptions: Record<GrammarLevel, string> = {
  1: "Cấu trúc câu cơ bản, đại từ, câu hỏi đơn giản.",
  2: "Trợ từ thường gặp, thì quá khứ, so sánh đơn giản.",
  3: "Bổ ngữ, liên từ, cấu trúc câu phức cơ bản.",
  4: "Câu bị động, câu nhấn mạnh, trạng từ nâng cao.",
  5: "Cấu trúc trang trọng, câu điều kiện, biểu đạt phức tạp.",
  6: "Văn phong học thuật, tu từ, cấu trúc nâng cao.",
};

const Grammar = () => {
  return (
    <div className="min-h-screen relative z-10">
      <Navbar />

      <div className="container mx-auto px-4">
        <PageHero mascot="study" eyebrow="Ngữ pháp HSK" icon={BookOpen} title="Ngữ pháp HSK 1–6" subtitle="Chọn cấp độ để xem toàn bộ điểm ngữ pháp, có cấu trúc, giải thích và câu ví dụ. Phần ngữ pháp hiện còn chia theo cấp HSK 2.0 cũ, đang được xếp lại theo HSK 3.0." />
      </div>

      {/* Levels grid */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {levels.map((level) => (
            <Link
              key={level}
              to={`/hsk/${level}`}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
            >
              <div className="flex items-start justify-between">
                <div className={cn("inline-block rounded px-2 py-0.5 text-[10px] font-bold text-background", hskLevelColors[level])}>
                  LEVEL {level}
                </div>
                <span className="rounded-full border border-border/60 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground">
                  {displayCounts[level]} điểm
                </span>
              </div>
              <div className={cn("mt-4 font-serif text-4xl font-black", hskLevelTextColors[level])}>
                HSK {level}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {levelDescriptions[level]}
              </p>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-2.5">
                Xem ngữ pháp <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Grammar;
