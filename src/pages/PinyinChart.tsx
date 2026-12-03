import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Info, Type } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SyllableChart, { type SyllableRow } from "@/components/syllables/SyllableChart";
import ToneDialog from "@/components/syllables/ToneDialog";
import { PINYIN_GROUPS, TONE_LABELS, displaySyllable, withTone } from "@/data/pinyinSyllables";
import {
  JYUTPING_ALL_SYLLABLES,
  JYUTPING_CHECKED_NAMES,
  JYUTPING_FINAL_ORDER,
  JYUTPING_INITIALS,
  JYUTPING_TONE_LABELS,
  isCheckedSyllable,
  splitJyutping,
} from "@/data/jyutpingChart";
import { getExample, getJyutpingExample } from "@/lib/pinyinExamples";
import { useVoiceStatus, type SpeechLang } from "@/lib/speech";

// ---------- Tiếng Phổ thông ----------

/**
 * Chuyển cách viết chính tả (yi/wu/yu/ju...) về vận mẫu gốc để xếp vào đúng cột.
 * Ví dụ: "yi" -> "i", "ju" -> "ü", "wan" -> "uan". Trong dữ liệu, ü được viết là "v".
 */
const ZERO_INITIAL_FINALS: Record<string, string> = {
  yi: "i", ya: "ia", ye: "ie", yao: "iao", you: "iu", yan: "ian", yin: "in", yang: "iang", ying: "ing", yo: "io",
  wu: "u", wa: "ua", wo: "uo", wai: "uai", wei: "ui", wan: "uan", wen: "un", wang: "uang", weng: "ueng",
  yu: "v", yue: "ve", yuan: "van", yun: "vn", yong: "iong",
};

const pinyinFinal = (initial: string, syllable: string): string => {
  if (!initial) return ZERO_INITIAL_FINALS[syllable] ?? syllable;
  const f = syllable.slice(initial.length);
  // j/q/x + u thực chất là ü
  return "jqx".includes(initial) && f.startsWith("u") ? "v" + f.slice(1) : f;
};

/** Thứ tự cột vận mẫu theo bảng Pinyin truyền thống. */
const PINYIN_FINAL_ORDER = [
  "a", "o", "e", "er",
  "ai", "ei", "ao", "ou",
  "an", "en", "ang", "eng", "ong",
  "i", "ia", "io", "ie", "iao", "iu", "ian", "in", "iang", "ing", "iong",
  "u", "ua", "uo", "uai", "ui", "uan", "un", "uang", "ueng",
  "v", "ve", "van", "vn",
];

const PINYIN_ROWS: SyllableRow[] = PINYIN_GROUPS.map((g) => ({
  initial: g.initial,
  note: g.note,
  cells: new Map(g.syllables.map((s) => [pinyinFinal(g.initial, s), s])),
}));

const pinyinHasSound = (s: string) => [1, 2, 3, 4].some((t) => getExample(s, t));

// ---------- Tiếng Quảng Đông ----------

const JYUTPING_ROWS: SyllableRow[] = JYUTPING_INITIALS.map(({ initial, note }) => ({
  initial,
  note,
  cells: new Map(
    JYUTPING_ALL_SYLLABLES.filter((s) => splitJyutping(s)[0] === initial).map((s) => [splitJyutping(s)[1], s]),
  ),
})).filter((r) => r.cells.size > 0);

const jyutpingHasSound = (s: string) => [1, 2, 3, 4, 5, 6].some((t) => getJyutpingExample(s, t));
const identity = (s: string) => s;

// ---------- Trang ----------

const VoiceNotice = ({ lang }: { lang: SpeechLang }) => {
  const status = useVoiceStatus(lang);
  if (status === "ok" || status === "unknown") return null;
  const language = lang === "zh-HK" ? "tiếng Quảng Đông (Hồng Kông)" : "tiếng Trung (Phổ thông)";
  return (
    <div role="status" className="mb-4 flex items-start gap-2 rounded-xl border-2 border-spark bg-accent p-3 text-sm text-foreground">
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>
        {status === "unsupported"
          ? "Trình duyệt này không hỗ trợ đọc thành tiếng nên chưa nghe được âm mẫu."
          : `Máy của bạn chưa có giọng đọc ${language}, nên có thể không nghe được hoặc bị đọc bằng giọng khác. Hãy cài thêm giọng đọc ${language} trong phần cài đặt ngôn ngữ của máy rồi tải lại trang.`}
      </span>
    </div>
  );
};

const PinyinChart = () => {
  const [params, setParams] = useSearchParams();
  const tab = params.get("bang") === "quang-dong" ? "jyutping" : "pinyin";
  const [pinyinSel, setPinyinSel] = useState<string | null>(null);
  const [jyutSel, setJyutSel] = useState<string | null>(null);

  const pinyinTotal = useMemo(() => PINYIN_ROWS.reduce((n, r) => n + r.cells.size, 0), []);
  const jyutTotal = JYUTPING_ALL_SYLLABLES.length;

  const setTab = (v: string) => {
    const next = new URLSearchParams(params);
    if (v === "jyutping") next.set("bang", "quang-dong");
    else next.delete("bang");
    setParams(next, { replace: true });
  };

  return (
    <div className="relative z-10 min-h-screen">
      <Navbar />

      <main className="mx-auto w-full max-w-[1800px] px-4 py-6">
        <Link to="/hoc">
          <Button variant="ghost" size="sm" className="mb-3 gap-1">
            <ArrowLeft className="h-4 w-4" />
            Trang chủ
          </Button>
        </Link>

        <PageHero
          mascot="study"
          eyebrow="Phát âm"
          icon={Type}
          title="Bảng phiên âm"
          subtitle={
            <>
              Hàng là thanh mẫu (<span lang="zh-CN">声母</span>), cột là vận mẫu (<span lang="zh-CN">韵母</span>). Bấm một
              âm tiết để nghe lần lượt từng thanh điệu, mỗi thanh kèm một chữ Hán ví dụ.
            </>
          }
        />

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="mb-5 h-auto w-full flex-wrap justify-start gap-1 sm:w-auto">
            <TabsTrigger value="pinyin" className="min-h-[40px] flex-1 whitespace-normal sm:flex-none">
              Tiếng Phổ thông (Pinyin)
            </TabsTrigger>
            <TabsTrigger value="jyutping" className="min-h-[40px] flex-1 whitespace-normal sm:flex-none">
              Tiếng Quảng Đông (Jyutping)
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pinyin">
            <VoiceNotice lang="zh-CN" />
            <p className="mb-4 max-w-3xl text-[15px] leading-relaxed text-muted-foreground">
              {pinyinTotal} âm tiết của tiếng Phổ thông, 4 thanh điệu. j, q, x, y đi với u thì đọc như ü (ju = jü). Âm tiết
              màu nhạt là âm chỉ dùng ở thanh nhẹ hoặc trong chữ đa âm, chưa có chữ ví dụ để nghe.
            </p>
            <SyllableChart
              rows={PINYIN_ROWS}
              finalOrder={PINYIN_FINAL_ORDER}
              display={displaySyllable}
              hasSound={pinyinHasSound}
              onSelect={setPinyinSel}
              normalizeQuery={(q) => q.replace(/ü/g, "v")}
              searchPlaceholder="Tìm âm tiết, ví dụ: zhang, ü, iao…"
            />
          </TabsContent>

          <TabsContent value="jyutping">
            <VoiceNotice lang="zh-HK" />
            <div className="mb-4 max-w-3xl space-y-2 text-[15px] leading-relaxed text-muted-foreground">
              <p>
                {jyutTotal} âm tiết tiếng Quảng Đông ghi bằng Jyutping (<span lang="zh-HK">粵拼</span>), phương án của Hội
                Ngôn ngữ học Hồng Kông. Bảng dùng <strong className="text-foreground">hệ 6 thanh</strong>: âm tiết tắc
                (kết thúc bằng -p, -t, -k) mang thanh 1, 3, 6, tương ứng ba thanh nhập 7, 8, 9 trong hệ 9 thanh truyền
                thống.
              </p>
              <p>
                Chữ ví dụ ưu tiên chữ có trong HSK (kèm chữ phồn thể trong ngoặc) và chữ học ở tiểu học Hồng Kông. Âm mẫu
                đọc bằng giọng tiếng Quảng Đông của thiết bị.
              </p>
            </div>
            <SyllableChart
              rows={JYUTPING_ROWS}
              finalOrder={JYUTPING_FINAL_ORDER}
              display={identity}
              hasSound={jyutpingHasSound}
              onSelect={setJyutSel}
              zeroLabel="∅"
              searchPlaceholder="Tìm âm tiết, ví dụ: gwong, sik, jyu…"
            />
          </TabsContent>
        </Tabs>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Âm mẫu đọc bằng giọng đọc tiếng Trung có sẵn trên thiết bị. Chữ ví dụ chọn từ cơ sở dữ liệu chữ Hán Unihan của
          Unicode.
        </p>
      </main>

      <ToneDialog
        open={pinyinSel !== null}
        onClose={() => setPinyinSel(null)}
        title={pinyinSel ? displaySyllable(pinyinSel) : ""}
        tones={TONE_LABELS}
        romanize={(t) => (pinyinSel ? withTone(pinyinSel, t) : "")}
        example={(t) => (pinyinSel ? getExample(pinyinSel, t) : undefined)}
        lang="zh-CN"
        note={
          pinyinSel && !pinyinHasSound(pinyinSel)
            ? "Âm tiết này chỉ gặp ở thanh nhẹ, trong thán từ hoặc trong chữ đa âm (đọc riêng chữ sẽ ra âm khác), nên chưa có âm mẫu."
            : undefined
        }
      />

      <ToneDialog
        open={jyutSel !== null}
        onClose={() => setJyutSel(null)}
        title={jyutSel ?? ""}
        tones={JYUTPING_TONE_LABELS}
        romanize={(t) => `${jyutSel ?? ""}${t}`}
        example={(t) => (jyutSel ? getJyutpingExample(jyutSel, t) : undefined)}
        toneExtra={(t) => (jyutSel && isCheckedSyllable(jyutSel) ? JYUTPING_CHECKED_NAMES[t] : undefined)}
        lang="zh-HK"
        note={
          jyutSel && isCheckedSyllable(jyutSel)
            ? "Âm tiết tắc: cuối âm tiết khép lại ngắn và dừng hẳn (-p, -t, -k). Thường chỉ gặp ở thanh 1, 3, 6."
            : "Số trong ngoặc là độ cao giọng, từ 1 (thấp nhất) đến 5 (cao nhất)."
        }
      />
    </div>
  );
};

export default PinyinChart;
