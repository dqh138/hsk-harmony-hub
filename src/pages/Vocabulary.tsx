import { Link } from "react-router-dom";
import { ArrowRight, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { HSKLevel, HSK_LEVELS, hskLevelColors, hskLevelName, hskLevelTextColors } from "@/data/grammarTypes";
import { getVocabByLevel } from "@/data/vocab";
import { cn } from "@/lib/utils";


// Số từ theo chuẩn HSK 3.0 (từng cấp, không cộng dồn); số trên thẻ là số từ site đã có.
const levelDescriptions: Record<HSKLevel, string> = {
  1: "Chuẩn HSK 3.0: 500 từ nền tảng cho người mới bắt đầu.",
  2: "Chuẩn HSK 3.0: thêm 772 từ, giao tiếp hằng ngày.",
  3: "Chuẩn HSK 3.0: thêm 973 từ, chủ đề quen thuộc trong học tập, công việc.",
  4: "Chuẩn HSK 3.0: thêm 1.000 từ, chủ đề xã hội rộng hơn.",
  5: "Chuẩn HSK 3.0: thêm 1.071 từ, văn phong trang trọng hơn.",
  6: "Chuẩn HSK 3.0: thêm 1.140 từ, trình độ khá.",
  7: "Chuẩn HSK 3.0: thêm 5.636 từ cho cấp 7–9, trình độ cao cấp.",
};

const Vocabulary = () => {
  return (
    <div className="min-h-screen relative z-10">
      <Navbar />

      <div className="container mx-auto px-4">
        <PageHero mascot="thumbs" eyebrow="Từ vựng HSK" icon={Layers} title="Từ vựng HSK 1–9" subtitle="Xếp theo chuẩn HSK 3.0 (cấp 7–9 gộp một nhóm). Chọn cấp để xem từ vựng với pinyin, từ loại, nghĩa và câu ví dụ." />
      </div>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HSK_LEVELS.map((level) => {
            const count = getVocabByLevel(level).length;
            return (
              <Link
                key={level}
                to={`/vocabulary/${level}`}
                className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
              >
                <div className="flex items-start justify-between">
                  <div className={cn("inline-block rounded px-2 py-0.5 text-[10px] font-bold text-background", hskLevelColors[level])}>
                    LEVEL {hskLevelName(level)}
                  </div>
                  <span className="rounded-full border border-border/60 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground">
                    {count} từ
                  </span>
                </div>
                <div className={cn("mt-4 font-serif text-4xl font-black", hskLevelTextColors[level])}>
                  HSK {hskLevelName(level)}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {levelDescriptions[level]}
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-2.5">
                  Học từ vựng <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Vocabulary;
