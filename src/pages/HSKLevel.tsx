import { useState, useMemo } from "react";
import { useParams, Navigate } from "react-router-dom";
import { getGrammarByLevel, HSKLevel } from "@/data/grammar";
import { GrammarCategory, hskLevelTextColors } from "@/data/grammarTypes";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { BookOpen } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import GrammarCard from "@/components/GrammarCard";
import { cn } from "@/lib/utils";

const HSKLevelPage = () => {
  const { level } = useParams();
  const levelNum = Number(level) as HSKLevel;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<GrammarCategory | null>(null);

  const isValid = [1, 2, 3, 4, 5, 6].includes(levelNum);
  const allPoints = isValid ? getGrammarByLevel(levelNum) : [];

  const availableCategories = useMemo(
    () => [...new Set(allPoints.map((g) => g.category))],
    [levelNum, isValid]
  );

  const filtered = useMemo(() => {
    let items = allPoints;
    if (query) {
      const q = query.toLowerCase().trim();
      items = items.filter(
        (g) =>
          g.pattern.toLowerCase().includes(q) ||
          g.name.toLowerCase().includes(q) ||
          g.explanation.toLowerCase().includes(q) ||
          g.structure.toLowerCase().includes(q) ||
          g.examples.some(
            (e) =>
              e.chinese.includes(q) ||
              e.pinyin.toLowerCase().includes(q) ||
              e.vi.toLowerCase().includes(q)
          )
      );
    }
    if (category) {
      items = items.filter((g) => g.category === category);
    }
    return items;
  }, [query, category, levelNum]);

  if (!isValid) {
    return <Navigate to="/hoc" replace />;
  }

  return (
    <div className="min-h-screen relative z-10">
      <Navbar />
      <section className="pb-6">
        <div className="container mx-auto px-4">
          <PageHero mascot="study"
            eyebrow="Ngữ pháp"
            icon={BookOpen}
            title={`Ngữ pháp HSK ${levelNum}`}
            subtitle={`${allPoints.length} điểm ngữ pháp, mỗi điểm có cấu trúc, giải thích và câu ví dụ.`}
          />
          <div className="mt-6 max-w-lg">
            <SearchBar value={query} onChange={setQuery} placeholder={`Tìm ngữ pháp HSK ${levelNum}…`} />
          </div>
          <div className="mt-4">
            <CategoryFilter
              selected={category}
              onChange={setCategory}
              availableCategories={availableCategories}
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((point) => (
            <GrammarCard key={point.id} point={point} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="py-12 text-center text-muted-foreground">
            Không có điểm ngữ pháp nào khớp.
          </p>
        )}
      </section>
    </div>
  );
};

export default HSKLevelPage;
