import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Bookmark,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Languages,
  Layers,
  MessageSquare,
  Newspaper,
  PenLine,
  Type,
  type LucideIcon,
} from "lucide-react";
import { Button, Card, Illustration, Sticker } from "@/components/nanie";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/contexts/AuthContext";
import "@/styles/nanie.css";
import "@/styles/landing.css";

/*
  Trang chủ NanieHSK. Nguồn sự thật: docs/design/landing/design/landing-desktop.dc.html
  (bản chốt 2026-12-02). Câu chữ giữ nguyên văn; style inline là giá trị đã chốt.
*/

const INTRO_KEY = "nanie:landing-intro-at";
const INTRO_EVERY_MS = 24 * 60 * 60 * 1000; // hiệu ứng mở đầu tối đa một lần mỗi ngày

/** Menu giống thanh menu của app (Navbar), nhãn tiếng Việt. */
const NAV_MAIN = [
  { to: "/grammar", label: "Ngữ pháp" },
  { to: "/vocabulary", label: "Từ vựng" },
  { to: "/mock-exams", label: "Thi thử" },
];
const NAV_TOOLS: { to: string; label: string; icon: LucideIcon }[] = [
  { to: "/dictation", label: "Chép chính tả", icon: PenLine },
  { to: "/news", label: "Tin tức Trung Quốc", icon: Newspaper },
  { to: "/conversations", label: "Hội thoại", icon: MessageSquare },
  { to: "/flashcards", label: "Flashcard", icon: Layers },
  { to: "/pinyin", label: "Bảng pinyin", icon: Type },
  { to: "/explore-china", label: "Khám phá Trung Quốc", icon: Compass },
  { to: "/saved-words", label: "Sổ từ vựng", icon: Bookmark },
];

/** Mỗi khung là một tính năng đã dùng được ngay trong app. */
const FEATURES: { to: string; title: string; body: string; icon: LucideIcon }[] = [
  { to: "/grammar", title: "Ngữ pháp HSK 1–6", icon: BookOpen,
    body: "Tra toàn bộ điểm ngữ pháp theo từng cấp, có cấu trúc, giải thích và câu ví dụ." },
  { to: "/vocabulary", title: "Từ vựng theo cấp", icon: Languages,
    body: "Danh sách từ chuẩn HSK từng cấp, kèm pinyin, từ loại, nghĩa và ví dụ." },
  { to: "/mock-exams", title: "Thi thử HSK", icon: ClipboardCheck,
    body: "Làm đề đủ Nghe – Đọc – Viết, bấm giờ như thi thật, xem đáp án mẫu." },
  { to: "/dictation", title: "Chép chính tả", icon: PenLine,
    body: "Nghe video tiếng Trung, chép lại từng câu rồi so đáp án. Có cả 10 đề nghe HSK 6." },
  { to: "/news", title: "Đọc tin Trung Quốc", icon: Newspaper,
    body: "Tin nóng mỗi ngày từ báo và mạng xã hội Trung Quốc. Bôi đen chữ lạ là ra nghĩa." },
  { to: "/conversations", title: "Luyện hội thoại", icon: MessageSquare,
    body: "Đọc theo hội thoại kiểu karaoke, AI chấm phát âm từng câu." },
  { to: "/flashcards", title: "Sổ từ và flashcard", icon: Layers,
    body: "Lưu từ gặp trong bài, ôn lại bằng flashcard để không quên." },
  { to: "/pinyin", title: "Bảng pinyin", icon: Type,
    body: "Bấm một âm tiết để nghe đủ bốn thanh điệu, kèm chữ Hán ví dụ." },
];

const FOR_YOU = [
  "Bạn đã bắt đầu học tiếng Trung vài lần, và muốn lần này học cho chắc.",
  "Bạn mệt vì app nào cũng dạy qua tiếng Anh, phải dịch hai lần mới hiểu.",
  "Bạn nhớ mặt chữ hôm nay rồi mai lại quên, không biết từ nào thật sự đã thuộc.",
  "Bạn sắp thi HSK và cần đề thi thử bấm giờ như thi thật.",
];

const DIFFS = [
  {
    ic: "dinh",
    title: "Hiểu thẳng bằng tiếng Việt",
    body: "Không phải dịch qua tiếng Anh. Mỗi từ có nghĩa tiếng Việt và âm Hán Việt (约束 → ước thúc), nên bạn đoán nghĩa từ mới nhanh hơn hẳn.",
  },
  {
    ic: "chua",
    title: "Học từ nội dung thật",
    body: "Nghe video tiếng Trung thật, đọc tin Trung Quốc mỗi ngày. Gặp chữ lạ, bôi đen là ra nghĩa và lưu vào sổ từ.",
  },
  {
    ic: "nui",
    title: "Đi trọn HSK 1–6, có thi thử",
    body: "Từ vựng, ngữ pháp từ HSK 1 đến HSK 6, kèm đề thi thử đủ Nghe – Đọc – Viết, bấm giờ như thi thật.",
  },
  {
    ic: "song",
    title: "Bốn kỹ năng, một chỗ",
    body: "Nói với hội thoại chấm phát âm từng câu, nghe với chép chính tả, đọc tin Trung Quốc mỗi ngày, ôn với flashcard lặp lại ngắt quãng.",
  },
] as const;

const sectionTitle = (size: number, color = "var(--cherry)") => ({
  margin: 0,
  fontFamily: "var(--font-display)",
  fontWeight: 800,
  fontSize: size,
  lineHeight: 1.1,
  color,
});

const stickerFrame = {
  background: "#fff",
  border: "3px solid var(--cherry)",
  borderRadius: 12,
  boxShadow: "var(--lip-sticker)",
} as const;

const CheckDot = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0, marginTop: 1 }}>
    <circle cx="12" cy="12" r="11" fill="#E01E2B" />
    <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Landing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  // Hiệu ứng mở đầu (cảnh chạy trước, rồi khung, Nanie, bóng chat) chỉ khi mới vào trang:
  // không chạy khi bấm F5, và tối đa một lần mỗi ngày.
  const [intro] = useState(() => {
    try {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (nav?.type === "reload") return false;
      return Date.now() - Number(localStorage.getItem(INTRO_KEY) || 0) > INTRO_EVERY_MS;
    } catch {
      return false;
    }
  });
  useEffect(() => {
    if (!intro) return;
    try {
      localStorage.setItem(INTRO_KEY, String(Date.now()));
    } catch {
      /* trình duyệt chặn lưu: lần sau chạy lại hiệu ứng cũng không sao */
    }
  }, [intro]);

  // Nền động (video lặp 4 giây vẽ từ ảnh 21:9): chỉ trên màn rộng hơn ảnh gốc, nơi ảnh tĩnh đang là bản 21:9,
  // nên video khớp khung với ảnh tĩnh bên dưới. Bỏ qua khi bật giảm chuyển động hoặc tiết kiệm dữ liệu.
  const [motion, setMotion] = useState(false);
  const [videoOn, setVideoOn] = useState(false);
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1180px) and (min-aspect-ratio: 2752/1536)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const update = () => setMotion(wide.matches && !calm.matches && !saveData);
    update();
    wide.addEventListener("change", update);
    calm.addEventListener("change", update);
    return () => {
      wide.removeEventListener("change", update);
      calm.removeEventListener("change", update);
    };
  }, []);

  const startHref = user ? "/hoc" : "/auth?tab=signup";
  const loginHref = user ? "/hoc" : "/auth";

  // Link thật (href) cho SEO và mở tab mới; bấm thường thì điều hướng trong SPA.
  const go = (to: string) => (e: MouseEvent<HTMLElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <div className={`nanie-ds nl-page${intro ? " nl-intro" : ""}`} lang="vi">
      <div className="nl-scene" id="top">
        <div
          className="nl-scene-bg"
          role="img"
          aria-label="Làng quê Bắc Bộ bên trái, qua sông và cây cầu là khu đô thị với tháp Minh Châu Phương Đông, tháp Thượng Hải và tháp CITIC"
        />
        {motion && (
          <video
            className={`nl-scene-video${videoOn ? " is-on" : ""}`}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setVideoOn(true)}
          >
            <source src="/landing/hero/village-city-wide-loop.webm" type="video/webm" />
            <source src="/landing/hero/village-city-wide-loop.mp4" type="video/mp4" />
          </video>
        )}

        <header
          className="nl-in-nav"
          style={{
            ...stickerFrame,
            position: "absolute",
            top: 16,
            left: 16,
            right: 16,
            zIndex: 3,
            maxWidth: 1232,
            margin: "0 auto",
            padding: "6px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <a href="#top" style={{ display: "flex" }} aria-label="NanieHSK — trang chủ">
            <img
              className="nl-logo"
              src="/landing/brand/logo-nanie-hsk-v2.webp"
              alt="NanieHSK"
              width={64}
              height={64}
              style={{ height: 64, width: "auto", display: "block" }}
            />
          </a>
          <nav aria-label="Chính" style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", fontWeight: 700, fontSize: 15 }}>
            <span className="nl-navlinks" style={{ display: "flex", gap: 22, alignItems: "center" }}>
              {NAV_MAIN.map((n) => (
                <a key={n.to} href={n.to} onClick={go(n.to)} style={{ textDecoration: "none" }}>{n.label}</a>
              ))}
              <DropdownMenu>
                <DropdownMenuTrigger className="nl-navmenu">
                  Công cụ học <ChevronDown aria-hidden="true" size={16} />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[220px]">
                  {NAV_TOOLS.map((t) => (
                    <DropdownMenuItem key={t.to} onSelect={() => navigate(t.to)} className="cursor-pointer gap-2 font-semibold">
                      <t.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                      {t.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </span>
            <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Button className="nl-btn" variant="secondary" size="sm" href={loginHref} onClick={go(loginHref)}>
                {user ? "Vào học" : "Đăng nhập"}
              </Button>
              <Button className="nl-btn" size="sm" href={startHref} onClick={go(startHref)}>
                Bắt đầu học
              </Button>
            </span>
          </nav>
        </header>

        <div
          className="nl-heroframe nl-in-left"
          style={{
            ...stickerFrame,
            position: "absolute",
            left: "max(32px, calc(50% - 640px))",
            top: 150,
            zIndex: 2,
            boxSizing: "border-box",
            padding: "34px 32px 28px",
          }}
        >
          <span style={{ position: "absolute", top: -20, left: 28 }}>
            <Sticker variant="tilt" rotate={-4}>Dành cho người Việt học tiếng Trung</Sticker>
          </span>
          <div className="nl-framegrid" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 340px", gap: 16, alignItems: "end" }}>
            <div>
              <h1
                className="nl-herotitle"
                style={{ margin: "8px 0 0", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 64, lineHeight: 0.95, color: "var(--cherry)", textWrap: "balance" } as CSSProperties}
              >
                Nắm chắc
                <br />
                từng từ.
              </h1>
              <p lang="zh-CN" style={{ margin: "10px 0 0", fontFamily: "var(--font-hanzi-display)", fontSize: 32, lineHeight: 1.2, color: "var(--red)" }}>
                拿捏 HSK!!
              </p>
              <p style={{ margin: "14px 0 0", fontSize: 19, lineHeight: 1.45, fontWeight: 700, color: "var(--ink)" }}>
                Học tiếng Trung bằng tiếng Việt, từ HSK 1 đến HSK 6.
              </p>
              <p style={{ margin: "8px 0 0", fontSize: 17, lineHeight: 1.6, color: "var(--ink-soft)" }}>
                Ngữ pháp, từ vựng, đề thi thử, luyện nghe chép chính tả và đọc tin Trung Quốc mỗi ngày, gom về một chỗ. Chọn một mục là học được ngay.
              </p>
              <div style={{ marginTop: 22, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Button className="nl-btn" size="lg" href={startHref} onClick={go(startHref)}>
                  Bắt đầu học
                </Button>
                {!user && (
                  <Button className="nl-btn" size="lg" variant="secondary" href="/auth" onClick={go("/auth")}>
                    Tôi đã có tài khoản
                  </Button>
                )}
              </div>
            </div>
            <div className="nl-mascot" style={{ position: "relative", width: 340, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span className="nl-bubble nl-in-pop2" style={{ position: "relative", zIndex: 3, margin: "-6px 0 -14px 70px", whiteSpace: "nowrap" }}>
                <Sticker variant="bubble" rotate={-3}>
                  <span lang="zh-CN" style={{ display: "block", fontFamily: "var(--font-hanzi-display)", fontSize: 24, lineHeight: 1.25 }}>
                    拿捏HSK，跟上时代
                  </span>
                  <span style={{ display: "block", marginTop: 2, fontSize: 14, fontWeight: 600, lineHeight: 1.4 }}>
                    Nắm chắc HSK, nắm chắc cơ hội
                  </span>
                </Sticker>
              </span>
              <div className="nl-in-pop" style={{ width: 340 }}>
                <div className="nl-float">
                  <img
                    src="/landing/mascot/nanie-mascot-transparent.webp"
                    alt="Nanie, linh vật NanieHSK"
                    width={638}
                    height={639}
                    style={{ display: "block", width: "100%", height: "auto" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main>
        <section style={{ background: "var(--cream)", borderTop: "3px solid var(--cherry)" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 24px", boxSizing: "border-box" }}>
            <h2 className="nl-sectitle" style={sectionTitle(44)}>NanieHSK dành cho bạn nếu…</h2>
            <div className="nl-diffs" style={{ marginTop: 28, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px 32px" }}>
              {FOR_YOU.map((item) => (
                <p key={item} style={{ margin: 0, display: "flex", gap: 12, alignItems: "flex-start", fontSize: 17, lineHeight: 1.55, color: "var(--ink)" }}>
                  <CheckDot />
                  <span>{item}</span>
                </p>
              ))}
            </div>
          </div>
        </section>

        <section id="tinh-nang" style={{ borderTop: "3px solid var(--cherry)", background: "#fff" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 24px", boxSizing: "border-box" }}>
            <h2 className="nl-sectitle" style={sectionTitle(48)}>Học gì trên NanieHSK?</h2>
            <p style={{ margin: "12px 0 0", maxWidth: 620, fontSize: 17, lineHeight: 1.6, color: "var(--ink-soft)" }}>
              Mỗi khung là một phần đã dùng được ngay. Bấm vào để bắt đầu.
            </p>
            <div className="nl-features" style={{ marginTop: 32, display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 20 }}>
              {FEATURES.map((f) => (
                <a key={f.to} href={f.to} onClick={go(f.to)} className="nl-feature">
                  <Card variant="sticker" padding={22} style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 10 }}>
                    <span className="nl-feature-icon" aria-hidden="true">
                      <f.icon size={26} strokeWidth={2.4} />
                    </span>
                    <h3 style={{ margin: "4px 0 0", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, lineHeight: 1.2, color: "var(--ink)" }}>{f.title}</h3>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "var(--ink-soft)", flex: 1 }}>{f.body}</p>
                    <span className="nl-feature-go">Vào học →</span>
                  </Card>
                </a>
              ))}
            </div>
          </div>
        </section>

        <div className="nl-lineart">
          <section id="khac-biet" style={{ maxWidth: 1200, margin: "0 auto", padding: "72px 24px 300px", boxSizing: "border-box" }}>
            <h2 className="nl-sectitle" style={{ ...sectionTitle(48), textWrap: "balance" } as CSSProperties}>
              Khác gì các app học tiếng Trung khác?
            </h2>
            <div className="nl-diffs" style={{ marginTop: 32, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 24 }}>
              {DIFFS.map((item) => (
                <Card key={item.ic} variant="sticker" padding={24}>
                  <div className="nl-diffrow" style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                    <span style={{ display: "grid", placeItems: "center", width: 88, height: 88, flexShrink: 0 }}>
                      <Illustration name={item.ic} size={76} base="/landing/village/" alt="" style={{ maxWidth: 88 }} />
                    </span>
                    <div>
                      <h3 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, lineHeight: 1.2, color: "var(--ink)" }}>{item.title}</h3>
                      <p style={{ margin: "8px 0 0", fontSize: 16, lineHeight: 1.6, color: "var(--ink-soft)" }}>{item.body}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            <div style={{ marginTop: 48, textAlign: "center" }}>
              <h2 className="nl-sectitle" style={sectionTitle(44)}>Bài học đầu tiên đang chờ bạn</h2>
              <p style={{ margin: "10px auto 22px", maxWidth: 520, fontSize: 17, lineHeight: 1.6, color: "var(--ink-soft)" }}>
                Bắt đầu hôm nay với bài ngữ pháp và từ vựng HSK 1 đầu tiên.
              </p>
              <Button className="nl-btn" size="lg" href="/hsk/1" onClick={go("/hsk/1")}>
                Bắt đầu với HSK 1
              </Button>
            </div>
          </section>
        </div>
      </main>

      <footer style={{ borderTop: "3px solid var(--cherry)", padding: "28px 24px", textAlign: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, color: "var(--cherry)" }}>
        <span lang="zh-CN">拿捏 HSK</span> · Nắm chắc từng từ
      </footer>
    </div>
  );
};

export default Landing;
