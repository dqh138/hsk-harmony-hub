import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { FEATURES } from "@/data/features";
import "@/styles/karl.css";

/*
  Bản thử mở đầu kiểu "Karl" (cảnh vẽ tay là nhân vật chính) trên nền đỏ kiểu Hatch: /demo/karl.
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
              {/* Gợn nước trên ao và sông, lặp lại nhẹ */}
              <span className="kr-ripple" style={{ left: "24%", top: "71%" }} />
              <span className="kr-ripple" style={{ left: "42%", top: "75%", animationDelay: "-1.4s" }} />
              <span className="kr-ripple" style={{ left: "30%", top: "78%", animationDelay: "-2.2s" }} />
              <span className="kr-glint" style={{ left: "74%", top: "64%" }} />
              <span className="kr-glint" style={{ left: "84%", top: "74%", animationDelay: "-1.1s" }} />
              <span className="kr-glint" style={{ left: "58%", top: "91%", animationDelay: "-2s" }} />
              <span className="kr-glint" style={{ left: "74%", top: "93%", animationDelay: "-0.6s" }} />
            </div>
          </div>
          <div className="kr-side kr-right">
            <div className="kr-island kr-bob-1">
              <img
                src="/landing/scene/pho-canh.webp"
                alt="Thành phố hiện đại: sông, cầu dây văng, tàu cao tốc, khu nhà và các tháp chọc trời"
                width={1039}
                height={1400}
                draggable={false}
              />
              {/* Đài phun nước: các giọt nước bắn lên rồi rơi xuống bồn */}
              <span className="kr-fountain" style={{ left: "52%", top: "60.5%" }}>
                {[-1, -0.5, 0, 0.5, 1].map((d, i) => (
                  <i key={i} style={{ "--dx": d, animationDelay: `${-i * 0.27}s` } as CSSProperties} />
                ))}
              </span>
              <span className="kr-glint" style={{ left: "28%", top: "83%" }} />
              <span className="kr-glint" style={{ left: "12%", top: "74%", animationDelay: "-1.3s" }} />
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
