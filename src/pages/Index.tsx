import { Link } from "react-router-dom";
import { ArrowRight, Lock, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { FEATURES } from "@/data/features";
import { HSK_LEVELS, hskLevelName } from "@/data/grammarTypes";

/** Trang chọn công cụ (/hoc): vào học ngay, chỉ cần đăng nhập khi muốn lưu. */
const Index = () => (
  <div className="relative z-10 min-h-screen">
    <Navbar />

    <main className="container mx-auto px-4 pb-24">
      <PageHero mascot="wave"
        eyebrow="Bắt đầu học"
        icon={Sparkles}
        title="Hôm nay bạn muốn học gì?"
        subtitle="Chọn một công cụ để vào học ngay, không cần đăng nhập. Chỉ khi muốn lưu từ, lưu điểm thi hay tiến độ flashcard thì mới cần tài khoản."
      >
        <Button asChild size="lg" className="gap-2">
          <Link to="/hsk/1">
            Bắt đầu với HSK 1 <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </PageHero>

      {/* Công cụ: cùng bộ khung với trang chủ */}
      <section aria-labelledby="cong-cu">
        <h2 id="cong-cu" className="sr-only">Các công cụ học</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <Link
              key={f.to}
              to={f.to}
              className="group flex flex-col gap-2.5 rounded-xl border-[3px] border-edge bg-card p-5 shadow-[0_5px_0_hsl(var(--edge))] transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl border-2 border-edge bg-secondary text-edge" aria-hidden="true">
                <f.icon className="h-6 w-6" strokeWidth={2.4} />
              </span>
              <h3 className="mt-1 font-display text-xl font-extrabold leading-tight text-foreground">{f.title}</h3>
              <p className="flex-1 text-[15px] leading-relaxed text-muted-foreground">{f.body}</p>
              <span className="flex items-center justify-between gap-2">
                <span className="text-[15px] font-extrabold text-primary transition-[letter-spacing] group-hover:tracking-wide">Vào học →</span>
                {f.needsLogin && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-spark-soft px-2 py-0.5 text-xs font-bold text-foreground">
                    <Lock className="h-3 w-3" aria-hidden="true" /> Cần đăng nhập
                  </span>
                )}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Vào thẳng theo cấp */}
      <section className="mt-14" aria-labelledby="theo-cap">
        <h2 id="theo-cap" className="font-display text-2xl font-extrabold text-edge md:text-3xl">
          Vào thẳng theo cấp
        </h2>
        <p className="mt-1 text-[15px] text-muted-foreground">Chọn cấp HSK 3.0 để mở từ vựng hoặc ngữ pháp. Ngữ pháp hiện còn chia theo cấp HSK 2.0 cũ (1–6).</p>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          {HSK_LEVELS.map((level) => (
            <div key={level} className="rounded-xl border-2 border-border bg-card p-4 text-center">
              <span
                className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 font-display font-extrabold text-white dark:text-background ${level === 7 ? "text-base" : "text-lg"}`}
                style={{ background: `hsl(var(--hsk${level}))` }}
              >
                HSK {hskLevelName(level)}
              </span>
              <div className="mt-3 flex flex-col gap-1.5 text-sm font-bold">
                <Link to={`/vocabulary/${level}`} className="rounded-lg py-1 text-primary hover:bg-secondary">Từ vựng</Link>
                {level <= 6 && <Link to={`/hsk/${level}`} className="rounded-lg py-1 text-primary hover:bg-secondary">Ngữ pháp</Link>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>

    <footer className="border-t-[3px] border-edge bg-card py-6 text-center font-display text-lg font-extrabold text-edge">
      <span lang="zh-CN">拿捏 HSK</span> · Nắm chắc từng từ
    </footer>
  </div>
);

export default Index;
