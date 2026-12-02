import { Link } from "react-router-dom";
import { ArrowRight, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { HSKLevel, hskLevelColors, hskLevelTextColors } from "@/data/grammarTypes";
import { getVocabByLevel } from "@/data/vocab";
import { cn } from "@/lib/utils";

const levels: HSKLevel[] = [1, 2, 3, 4, 5, 6];

const levelDescriptions: Record<HSKLevel, string> = {
  1: "150 từ vựng nền tảng cho người mới bắt đầu.",
  2: "300 từ — mở rộng giao tiếp hằng ngày.",
  3: "600 từ — cấu trúc câu phức tạp hơn.",
  4: "1.200 từ — chủ đề học thuật và xã hội.",
  5: "2.500 từ — văn phong trang trọng.",
  6: "5.000+ từ — trình độ thông thạo nâng cao.",
};

const Vocabulary = () => {
  return (
    <div className="min-h-screen relative z-10">
      <Navbar />

      <div className="container mx-auto px-4">
        <PageHero mascot="thumbs" eyebrow="Từ vựng HSK" icon={Layers} title="Từ vựng HSK 1–6" subtitle="Chọn cấp độ để xem toàn bộ từ vựng với pinyin, từ loại, nghĩa và câu ví dụ." />
      </div>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {levels.map((level) => {
            const count = getVocabByLevel(level).length;
            return (
              <Link
                key={level}
                to={`/vocabulary/${level}`}
                className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10"
              >
                <div className="flex items-start justify-between">
                  <div className={cn("inline-block rounded px-2 py-0.5 text-[10px] font-bold text-background", hskLevelColors[level])}>
                    LEVEL {level}
                  </div>
                  <span className="rounded-full border border-border/60 bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground">
                    {count} từ
                  </span>
                </div>
                <div className={cn("mt-4 font-serif text-4xl font-black", hskLevelTextColors[level])}>
                  HSK {level}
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
