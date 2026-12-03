import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface SyllableRow {
  /** thanh mẫu; chuỗi rỗng = không có thanh mẫu */
  initial: string;
  note: string;
  /** vận mẫu -> âm tiết */
  cells: Map<string, string>;
}

interface SyllableChartProps {
  rows: SyllableRow[];
  /** thứ tự cột vận mẫu */
  finalOrder: string[];
  display: (syllable: string) => string;
  /** âm tiết có ít nhất một thanh nghe được */
  hasSound: (syllable: string) => boolean;
  onSelect: (syllable: string) => void;
  searchPlaceholder: string;
  /** đưa chuỗi tìm kiếm về cách viết trong dữ liệu (vd ü -> v) */
  normalizeQuery?: (q: string) => string;
  /** nhãn hàng không có thanh mẫu */
  zeroLabel?: string;
}

/**
 * Bảng âm tiết thanh mẫu × vận mẫu dùng chung cho Pinyin và Jyutping.
 * Màn rộng (≥ 1024px): bảng, cuộn ngang bên trong khung nếu không đủ chỗ.
 * Điện thoại, máy tính bảng: danh sách theo từng thanh mẫu, không tràn ngang.
 */
const SyllableChart = ({
  rows,
  finalOrder,
  display,
  hasSound,
  onSelect,
  searchPlaceholder,
  normalizeQuery = (q) => q,
  zeroLabel = "零",
}: SyllableChartProps) => {
  const [query, setQuery] = useState("");
  const raw = query.trim().toLowerCase();
  const q = normalizeQuery(raw);

  const filtered = useMemo(() => {
    if (!raw) return rows;
    return rows
      .map((r) => {
        const cells = new Map<string, string>();
        r.cells.forEach((syl, final) => {
          if (syl.includes(q) || display(syl).includes(raw)) cells.set(final, syl);
        });
        return { ...r, cells };
      })
      .filter((r) => r.cells.size > 0);
  }, [rows, raw, q, display]);

  const columns = useMemo(() => {
    const present = new Set<string>();
    filtered.forEach((r) => r.cells.forEach((_, f) => present.add(f)));
    return finalOrder.filter((f) => present.has(f));
  }, [filtered, finalOrder]);

  const total = rows.reduce((n, r) => n + r.cells.size, 0);
  const shown = filtered.reduce((n, r) => n + r.cells.size, 0);

  const cellClass = (syl: string) =>
    hasSound(syl) ? "text-foreground hover:bg-primary/10 hover:text-primary" : "text-muted-foreground hover:bg-muted";

  return (
    <div>
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label="Tìm âm tiết"
            className="pl-9"
          />
        </div>
        <p className="text-[13px] text-muted-foreground" aria-live="polite">
          {raw ? `${shown} / ${total} âm tiết khớp với “${query.trim()}”` : `${total} âm tiết`}
        </p>
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">Không tìm thấy âm tiết nào phù hợp.</p>
      ) : (
        <>
          {/* Màn rộng: bảng thanh mẫu × vận mẫu */}
          <div className="hidden overflow-x-auto rounded-xl border-2 border-border bg-card lg:block">
            <table className="w-full border-separate border-spacing-0 text-xs">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="sticky left-0 z-10 whitespace-nowrap border-b-2 border-r-2 border-border bg-muted px-2 py-2 text-left font-hanzi text-xs font-normal text-muted-foreground"
                  >
                    声母 / 韵母
                  </th>
                  {columns.map((f) => (
                    <th
                      key={f}
                      scope="col"
                      className="whitespace-nowrap border-b-2 border-border bg-muted px-1 py-2 text-center text-xs font-bold text-primary"
                    >
                      {display(f)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.initial || "zero"}>
                    <th
                      scope="row"
                      title={r.note}
                      className="sticky left-0 z-10 whitespace-nowrap border-b border-r-2 border-border bg-card px-2 py-1 text-left font-display text-sm font-extrabold text-edge"
                    >
                      {r.initial || <span className="font-hanzi font-normal">{zeroLabel}</span>}
                    </th>
                    {columns.map((f) => {
                      const syl = r.cells.get(f);
                      return (
                        <td key={f} className={cn("border-b border-border/60 p-0 text-center", !syl && "bg-muted/40")}>
                          {syl && (
                            <button
                              type="button"
                              onClick={() => onSelect(syl)}
                              title={hasSound(syl) ? undefined : "Chưa có âm mẫu"}
                              className={cn(
                                "w-full min-w-[2.75rem] whitespace-nowrap rounded-md px-1 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                cellClass(syl),
                              )}
                            >
                              {display(syl)}
                            </button>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Điện thoại, máy tính bảng: nhóm theo thanh mẫu */}
          <div className="space-y-3 lg:hidden">
            {filtered.map((r) => (
              <section key={r.initial || "zero"} className="rounded-xl border-2 border-border bg-card p-3">
                <h3 className="mb-2 flex items-baseline gap-2">
                  <span className="font-display text-xl font-extrabold text-edge">
                    {r.initial || <span className="font-hanzi font-normal">{zeroLabel}</span>}
                  </span>
                  <span className="text-xs text-muted-foreground">{r.note}</span>
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {finalOrder
                    .filter((f) => r.cells.has(f))
                    .map((f) => {
                      const syl = r.cells.get(f)!;
                      return (
                        <button
                          key={f}
                          type="button"
                          onClick={() => onSelect(syl)}
                          className={cn(
                            "min-h-[36px] min-w-[3rem] rounded-full border-2 border-input bg-background px-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            cellClass(syl),
                          )}
                        >
                          {display(syl)}
                        </button>
                      );
                    })}
                </div>
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default SyllableChart;
