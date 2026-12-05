import { Link } from "react-router-dom";
import { ArrowRight, FileText } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { HSKLevel, hskLevelColors, hskLevelTextColors } from "@/data/grammarTypes";
import { allMockExams } from "@/data/mockExam1";
import { cn } from "@/lib/utils";

// Đề thi thử hiện có là đề HSK 6 theo chuẩn 2.0 cũ; chưa có đề HSK 3.0 nên chỉ giữ cấp 1–6.
type ExamLevel = Exclude<HSKLevel, 7>;
const levels: ExamLevel[] = [1, 2, 3, 4, 5, 6];

const levelDescriptions: Record<ExamLevel, string> = {
  1: "Đề thi HSK 1 — sắp ra mắt.",
  2: "Đề thi HSK 2 — sắp ra mắt.",
  3: "Đề thi HSK 3 — sắp ra mắt.",
  4: "Đề thi HSK 4 — sắp ra mắt.",
  5: "Đề thi HSK 5 — sắp ra mắt.",
  6: "Đề thi HSK 6 chính thức theo chuẩn 2.0 cũ — Nghe, Đọc, Viết đầy đủ.",
};

const MockExams = () => {
  const countsByLevel: Record<ExamLevel, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  for (const exam of allMockExams) {
    const lvl = exam.level as ExamLevel;
    if (countsByLevel[lvl] !== undefined) countsByLevel[lvl] += 1;
  }

  return (
    <div className="min-h-screen relative z-10">
      <Navbar />

      <div className="container mx-auto px-4">
        <PageHero mascot="graduate" eyebrow="Thi thử HSK" icon={FileText} title="Đề thi thử HSK 1–6" subtitle="Chọn cấp độ để vào phòng thi thử: đủ Nghe, Đọc, Viết, bấm giờ như thi thật." />
      </div>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {levels.map((level) => {
            const count = countsByLevel[level];
            const available = count > 0;
            return (
              <Link
                key={level}
                to={`/mock-exams/${level}`}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10",
                  !available && "opacity-70"
                )}
              >
                <div className="flex items-start justify-between">
                  <div className={cn("inline-block rounded px-2 py-0.5 text-[10px] font-bold text-background", hskLevelColors[level])}>
                    LEVEL {level}
                  </div>
                  <span className="rounded-full border border-border/60 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground">
                    {available ? `${count} đề` : "Coming soon"}
                  </span>
                </div>
                <div className={cn("mt-4 font-serif text-4xl font-black", hskLevelTextColors[level])}>
                  HSK {level}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {levelDescriptions[level]}
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-2.5">
                  {available ? "Vào phòng thi" : "Xem chi tiết"} <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default MockExams;
