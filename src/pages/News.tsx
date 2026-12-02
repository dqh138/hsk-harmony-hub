import { useEffect, useState, useCallback } from "react";
import { ExternalLink, RefreshCw, Newspaper, Highlighter, AlertTriangle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type NewsItem = { id: string; title: string; url: string; extra?: string };
type NewsResponse = { items: NewsItem[]; updated_at: string; cached?: boolean; stale?: boolean };

type SourceDef = { id: string; cn: string; vi: string };

// Baidu (treo) và CLS (hỏng) đã bỏ sau lần kiểm tra nguồn ở Epic 1 (docs/research/epic1-dinh-vi.md).
const groups: { key: string; label: string; cn: string; sources: SourceDef[] }[] = [
  {
    key: "hot",
    label: "Tin nóng",
    cn: "热搜",
    sources: [
      { id: "weibo", cn: "微博热搜", vi: "Weibo, mạng xã hội" },
      { id: "zhihu", cn: "知乎热榜", vi: "Zhihu, hỏi đáp" },
      { id: "toutiao", cn: "今日头条", vi: "Toutiao, báo tổng hợp" },
    ],
  },
  {
    key: "tech",
    label: "Công nghệ",
    cn: "科技",
    sources: [
      { id: "ithome", cn: "IT之家", vi: "ITHome, tin công nghệ" },
      { id: "juejin", cn: "掘金热榜", vi: "Juejin, lập trình" },
    ],
  },
  {
    key: "finance",
    label: "Tài chính",
    cn: "财经",
    sources: [
      { id: "wallstreetcn", cn: "华尔街见闻", vi: "Wall Street CN, 24 giờ" },
      { id: "jin10", cn: "金十数据", vi: "Jin10, tin nhanh" },
      { id: "xueqiu", cn: "雪球热股", vi: "Xueqiu, cổ phiếu hot" },
      { id: "kr36", cn: "36氪快讯", vi: "36Kr, khởi nghiệp" },
    ],
  },
];

const formatTime = (iso: string) =>
  new Date(iso).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });

const SourceCard = ({ source }: { source: SourceDef }) => {
  const [data, setData] = useState<NewsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (force = false) => {
    setLoading(true);
    setError(null);
    try {
      const { data: json, error: err } = await supabase.functions.invoke<NewsResponse>("chinese-news", {
        body: { source: source.id, force },
      });
      if (err) throw err;
      if (!json) throw new Error("Empty response");
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lỗi tải tin");
    } finally {
      setLoading(false);
    }
  }, [source.id]);

  useEffect(() => {
    load(false);
  }, [load]);

  return (
    <Card className="flex flex-col overflow-hidden border-edge/80 shadow-sticker">
      <div className="flex items-center justify-between gap-3 border-b-2 border-border bg-muted px-4 py-3">
        <div className="min-w-0">
          <h3 lang="zh-CN" className="font-hanzi text-xl leading-tight text-foreground">
            {source.cn}
          </h3>
          <p className="text-[13px] font-semibold text-muted-foreground">{source.vi}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 shrink-0"
          onClick={() => load(true)}
          disabled={loading}
          aria-label={`Tải lại tin ${source.vi}`}
          title="Tải lại"
        >
          <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
        </Button>
      </div>

      <div className="max-h-[520px] flex-1 overflow-y-auto">
        {loading && !data ? (
          <div className="space-y-2 p-4" aria-label="Đang tải tin">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full rounded-lg" />
            ))}
          </div>
        ) : error ? (
          <div className="m-4 flex flex-col items-start gap-3 rounded-xl bg-error-soft p-4 text-sm text-foreground" role="status">
            <span className="flex items-center gap-2 font-bold text-error">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              Nguồn này đang không tải được
            </span>
            <span className="text-muted-foreground">Thử lại sau ít phút, hoặc đọc nguồn khác trong lúc chờ.</span>
            <Button variant="outline" size="sm" onClick={() => load(true)}>
              Thử lại
            </Button>
          </div>
        ) : (
          <ol className="divide-y divide-border">
            {data?.items.map((item, idx) => (
              <li key={item.id} className="group flex items-start gap-3 px-4 py-2.5 hover:bg-muted/60">
                <span
                  className={cn(
                    "mt-0.5 grid h-6 min-w-[1.5rem] shrink-0 place-items-center rounded-md px-1 text-xs font-extrabold tabular-nums",
                    idx < 3 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                  )}
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>
                {/* Tiêu đề là chữ thường (không phải link) để người học bôi đen tra nghĩa được. */}
                <p lang="zh-CN" className="flex-1 select-text text-[15px] leading-relaxed text-foreground">
                  {item.title}
                  {item.extra && <span className="ml-1.5 text-[13px] text-muted-foreground">· {item.extra}</span>}
                </p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg text-muted-foreground opacity-60 transition hover:bg-secondary hover:text-primary hover:opacity-100 focus-visible:opacity-100"
                  aria-label="Mở bài gốc (trang Trung Quốc, tab mới)"
                  title="Mở bài gốc"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ol>
        )}
      </div>

      {data?.updated_at && (
        <div className="flex items-center gap-2 border-t-2 border-border bg-muted px-4 py-2 text-xs font-semibold text-muted-foreground">
          {data.stale && <span className="rounded-full bg-spark-soft px-2 py-0.5 text-foreground">Tin cũ</span>}
          Cập nhật {formatTime(data.updated_at)}
        </div>
      )}
    </Card>
  );
};

const News = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 pb-24 pt-8">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl border-2 border-edge bg-secondary text-edge" aria-hidden="true">
                <Newspaper className="h-6 w-6" />
              </span>
              <h1 className="font-display text-2xl font-extrabold text-edge sm:text-3xl md:text-4xl">Tin tức Trung Quốc</h1>
            </div>
            <p className="mt-2 max-w-2xl text-[15px] text-muted-foreground">
              Tiêu đề tin nóng mỗi ngày từ các trang lớn của Trung Quốc, tự cập nhật mỗi 12 giờ.
            </p>
          </div>
          <p className="flex max-w-md items-start gap-2 rounded-xl border-2 border-border bg-card px-4 py-3 text-sm text-foreground">
            <Highlighter className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              <strong>Mẹo:</strong> bôi đen chữ lạ trong tiêu đề để xem pinyin, nghĩa và lưu vào sổ từ. Bấm biểu tượng{" "}
              <ExternalLink className="inline h-3.5 w-3.5 align-[-2px]" aria-label="mở bài gốc" /> để đọc bài gốc.
            </span>
          </p>
        </header>

        <Tabs defaultValue={groups[0].key}>
          <TabsList className="mb-6 h-auto max-w-full flex-wrap justify-start">
            {groups.map((g) => (
              <TabsTrigger key={g.key} value={g.key} className="gap-1.5 px-4">
                {g.label}
                <span lang="zh-CN" className="hidden font-normal opacity-70 sm:inline">{g.cn}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          {groups.map((g) => (
            <TabsContent key={g.key} value={g.key}>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {g.sources.map((s) => (
                  <SourceCard key={s.id} source={s} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <p className="mt-10 text-center text-xs text-muted-foreground">Nguồn dữ liệu: NewsNow</p>
      </main>
    </div>
  );
};

export default News;
