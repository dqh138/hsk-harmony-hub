import { posVi } from "@/lib/posVi";
import { useMemo, useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { getVocabByLevel } from "@/data/vocab";
import { HSKLevel, HSK_LEVELS, hskLevelName, hskLevelTextColors } from "@/data/grammarTypes";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { Layers } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const VocabularyLevel = () => {
  const { level } = useParams();
  const levelNum = Number(level) as HSKLevel;
  const isValid = HSK_LEVELS.includes(levelNum);
  const name = hskLevelName(levelNum);
  const [query, setQuery] = useState("");
  const isMobile = useIsMobile();

  const all = isValid ? getVocabByLevel(levelNum) : [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (w) =>
        w.hanzi.includes(q) ||
        w.pinyin.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        w.example.chinese.includes(q) ||
        w.example.vi.toLowerCase().includes(q)
    );
  }, [query, all]);

  if (!isValid) return <Navigate to="/hoc" replace />;

  return (
    <div className="min-h-screen relative z-10">
      <Navbar />
      <section className="pb-6">
        <div className="container mx-auto px-4">
          <PageHero mascot="thumbs"
            eyebrow="Từ vựng"
            icon={Layers}
            title={`Từ vựng HSK ${name}`}
            subtitle={`${all.length} từ theo chuẩn HSK 3.0, kèm pinyin, từ loại, nghĩa tiếng Việt và câu ví dụ. Bôi đen chữ để lưu vào sổ từ.`}
          />
          <div className="mt-6 max-w-lg">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder={`Tìm từ vựng HSK ${name}...`}
            />
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8">
        {all.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            Chưa có dữ liệu từ vựng cho HSK {name}. Hãy thêm vào{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
              src/data/hsk{levelNum}Vocab.ts
            </code>
            .
          </p>
        ) : isMobile ? (
          // Màn hình hẹp: mỗi từ một thẻ, thay cho bảng 6 cột bị chật.
          <ol className="space-y-3">
            {filtered.map((w, i) => (
              <li key={w.id} className="rounded-xl border-2 border-border bg-card p-4">
                <div className="flex items-baseline gap-3">
                  <span className={cn("font-serif text-2xl font-bold whitespace-nowrap", hskLevelTextColors[levelNum])}>
                    {w.hanzi}
                  </span>
                  <span className="italic text-muted-foreground">{w.pinyin}</span>
                  <span className="ml-auto text-xs text-muted-foreground">{i + 1}</span>
                </div>
                <p className="mt-1">
                  <span className="text-xs text-muted-foreground">{posVi(w.pos)}</span>
                  <span className="mx-1.5 text-muted-foreground">·</span>
                  {w.meaning}
                </p>
                <div className="mt-2 border-t border-border pt-2">
                  <div className="text-sm">{w.example.chinese}</div>
                  <div className="text-xs text-muted-foreground">{w.example.vi}</div>
                </div>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="py-8 text-center text-muted-foreground">Không tìm thấy từ phù hợp.</li>
            )}
          </ol>
        ) : (
          <div className="overflow-hidden rounded-xl border-2 border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">#</TableHead>
                  <TableHead className="w-24">Chữ Hán</TableHead>
                  <TableHead className="w-32">Pinyin</TableHead>
                  <TableHead className="w-28">Từ loại</TableHead>
                  <TableHead>Nghĩa</TableHead>
                  <TableHead>Ví dụ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((w, i) => (
                  <TableRow key={w.id}>
                    <TableCell className="text-muted-foreground">{i + 1}</TableCell>
                    <TableCell className={cn("font-serif text-xl font-bold whitespace-nowrap", hskLevelTextColors[levelNum])}>
                      {w.hanzi}
                    </TableCell>
                    <TableCell className="italic text-muted-foreground">{w.pinyin}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{posVi(w.pos)}</TableCell>
                    <TableCell>{w.meaning}</TableCell>
                    <TableCell>
                      <div className="text-sm">{w.example.chinese}</div>
                      <div className="text-xs text-muted-foreground">{w.example.vi}</div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filtered.length === 0 && (
              <p className="py-8 text-center text-muted-foreground">Không tìm thấy từ phù hợp.</p>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default VocabularyLevel;
