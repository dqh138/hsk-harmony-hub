import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FEATURES } from "@/data/features";
import "@/styles/karl.css";

/*
  Bản thử mở đầu kiểu "Karl" (cảnh vẽ tay là nhân vật chính) trên nền đỏ kiểu Hatch. Đang là trang chủ (/), vẫn mở được ở /demo/karl; trang chủ cũ ở /demo/cu.
  Màn đầu: làng quê bên trái, thành phố bên phải, tiêu đề ở giữa.
  Cuộn xuống: hai bên dạt ra như mở màn, Nanie bật lên giới thiệu bài học đầu tiên.
*/

const DemoKarl = () => {
  const sceneRef = useRef<HTMLElement>(null);

  // Tiến độ cuộn qua cảnh mở đầu (0 → 1) đưa vào biến CSS --p, --a.
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      scene.classList.add("kr-static");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = scene.getBoundingClientRect();
      const total = scene.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      const a = Math.min(1, Math.max(0, (p - 0.3) / 0.35));
      scene.style.setProperty("--p", p.toFixed(3));
      scene.style.setProperty("--a", a.toFixed(3));
      scene.classList.toggle("kr-ready", a > 0.5);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="kr-page" lang="vi">
      <header className="kr-nav">
        <Link to="/" aria-label="NanieHSK, trang chủ">
          <img src="/landing/brand/logo-nanie-hsk-v2.webp" alt="NanieHSK" width={52} height={52} />
        </Link>
        <nav aria-label="Chính" className="kr-links">
          <Link to="/grammar">Ngữ pháp</Link>
          <Link to="/vocabulary">Từ vựng</Link>
          <Link to="/mock-exams">Thi thử</Link>
          <Link to="/hoc">Công cụ học</Link>
        </nav>
        <Link to="/hoc" className="kr-btn kr-btn-red">Bắt đầu học</Link>
      </header>

      <section ref={sceneRef} className="kr-scene" aria-label="Từ làng quê ra phố lớn">
        <div className="kr-sticky">
          <div className="kr-side kr-left">
            <div className="kr-island kr-bob-0">
              <img
                src="/landing/scene/lang-canh.webp"
                alt="Làng quê Bắc Bộ: sông, ruộng lúa, nhà tranh, đình làng, chùa trên đồi và núi đá vôi"
                width={899}
                height={1400}
                draggable={false}
              />
              {/* Dòng sông chảy: các nét trắng chạy dọc theo lòng sông, cắt theo khuôn nước */}
              <svg className="kr-river kr-river-lang" viewBox="0 0 899 1400" aria-hidden="true">
                <path d="M706 840 L706 868 L679 896 L679 924 L710 952 L751 980 L800 1008 L827 1036 L827 1064 L814 1092 L787 1120 L755 1155 L683 1183 L611 1204 L607 1232 L571 1260 L539 1288 L503 1316 L472 1344 L427 1372 L378 1400" />
                <path className="kr-river-b" d="M683 846 L683 874 L656 902 L656 930 L688 958 L728 986 L778 1014 L805 1042 L805 1070 L791 1098 L764 1126 L733 1161 L661 1189 L589 1210 L584 1238 L548 1266 L517 1294 L481 1322 L450 1350 L405 1378 L355 1406" />
              </svg>
              <span className="kr-ripple" style={{ left: "33%", top: "67.2%" }} />
              <span className="kr-ripple" style={{ left: "26%", top: "77%", animationDelay: "-2s" }} />
            </div>
          </div>
          <div className="kr-side kr-right">
            <div className="kr-island kr-bob-1">
              <img
                src="/landing/scene/pho-canh.webp"
                alt="Thành phố hiện đại: sông, cầu dây văng, tàu cao tốc, khu nhà và các tháp chọc trời"
                width={1036}
                height={1400}
                draggable={false}
              />
              <svg className="kr-river kr-river-pho" viewBox="0 0 1036 1400" aria-hidden="true">
                <path d="M0 1029 L42 1036 L83 1032 L125 1050 L156 1057 L197 1106 L239 1155 L281 1130 L322 1128 L364 1158 L405 1156 L436 1169 L478 1197 L520 1193 L561 1204 L603 1267 L644 1274 L686 1281 L717 1274 L758 1264 L810 1260" />
                <path className="kr-river-b" d="M0 1054 L42 1061 L83 1057 L125 1075 L156 1082 L197 1131 L239 1180 L281 1155 L322 1154 L364 1183 L405 1182 L436 1194 L478 1222 L520 1218 L561 1229 L603 1292 L644 1299 L686 1306 L717 1299 L758 1289 L810 1285" />
              </svg>
              {/* Đài phun nước: vệt sáng chạy dọc các nét nước có sẵn trong ảnh, từ vòi
                  ra rồi rơi xuống bồn, lặp mãi như dòng sông. Khuôn pho-dai-phun-nuoc.png
                  giữ vệt chỉ nằm trên nét nước. Hộp 96×86 tại (484, 834) trên ảnh gốc. */}
              {/* Miếng vá xóa hai đoạn nước rời ở mép trái đài phun nước (trông như chui ra từ không khí) */}
              <img className="kr-fountain-patch" src="/landing/scene/pho-dai-phun-va.png" alt="" aria-hidden="true" draggable={false} />
              <svg className="kr-fountain" viewBox="0 0 96 86" aria-hidden="true">
                <path d="M47 14 L43 12 L36 15 L29 19 L26 26 L25 34" />
                <path d="M55 15 L59 11 L66 7 L73 9 L78 16 L81 24 L83 33 L86 45 L89 56" />
                <path d="M24 62 L26 82" />
                <path d="M79 63 L80 80" />
              </svg>
            </div>
          </div>

          <div className="kr-title">
            <span className="kr-tag">Dành cho người Việt học tiếng Trung</span>
            <h1>
              Nắm chắc
              <br />
              từng từ.
            </h1>
            <p lang="zh-CN" className="kr-zh">拿捏 HSK!!</p>
            <p className="kr-lead">Từ làng quê ra phố lớn, từ HSK 1 đến HSK 6.</p>
            <p className="kr-hint" aria-hidden="true">Cuộn xuống ↓</p>
          </div>

          <div className="kr-nanie">
            <img
              src="/landing/mascot/poses/nanie-wave.webp"
              alt="Nanie vẫy tay chào"
              height={480}
              className="kr-mascot"
            />
            <div className="kr-lesson">
              <span className="kr-lesson-eyebrow">Bài học đầu tiên · HSK 1</span>
              <p lang="zh-CN" className="kr-lesson-zh">你好</p>
              <p className="kr-lesson-py">nǐ hǎo</p>
              <p className="kr-lesson-vi">xin chào</p>
              <p className="kr-lesson-note">
                Chào hỏi, giới thiệu bản thân, đếm số. Mỗi từ có nghĩa tiếng Việt và âm Hán Việt.
              </p>
              <div className="kr-lesson-actions">
                <Link to="/hsk/1" className="kr-btn kr-btn-red">Vào bài HSK 1 →</Link>
                <a href="#tinh-nang" className="kr-btn kr-btn-line">Xem các công cụ</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="tinh-nang" className="kr-features">
        <div className="kr-wrap">
          <h2>Học gì trên NanieHSK?</h2>
          <p className="kr-sub">Mỗi khung là một phần đã dùng được ngay. Bấm vào để bắt đầu.</p>
          <div className="kr-grid">
            {FEATURES.map((f) => (
              <Link key={f.to} to={f.to} className="kr-card">
                <span className="kr-card-icon" aria-hidden="true"><f.icon size={22} strokeWidth={2.4} /></span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
                <span className="kr-card-go">Vào học →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="kr-footer">
        <span lang="zh-CN">拿捏 HSK</span> · Nắm chắc từng từ
      </footer>
    </div>
  );
};

export default DemoKarl;
