import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import DialogueBubble from "@/components/learn/DialogueBubble";
import FeedbackBanner from "@/components/learn/FeedbackBanner";
import HanziBlock from "@/components/learn/HanziBlock";
import HskBadge from "@/components/learn/HskBadge";
import StampRow from "@/components/learn/StampRow";
import WordCard from "@/components/learn/WordCard";
import PageHero, { type MascotPose } from "@/components/PageHero";
import { FEATURES } from "@/data/features";
import { PenLine } from "lucide-react";

const SWATCHES: { token: string; hex: string; name: string; use: string; contrast?: string }[] = [
  { token: "background", hex: "#FFFAF3", name: "Kem", use: "Nền trang" },
  { token: "card", hex: "#FFFFFF", name: "Trắng", use: "Thẻ, khung, menu" },
  { token: "foreground", hex: "#3A1215", name: "Mực", use: "Chữ chính", contrast: "15,8:1" },
  { token: "muted-foreground", hex: "#7A5A55", name: "Mực nhạt", use: "Chữ phụ, pinyin", contrast: "5,9:1" },
  { token: "primary", hex: "#E01E2B", name: "Đỏ", use: "Nút chính, link", contrast: "4,6:1 · chữ trắng 4,8:1" },
  { token: "edge", hex: "#B00E2F", name: "Cherry", use: "Viền sticker, gờ bóng, tiêu đề trang", contrast: "6,9:1" },
  { token: "brand", hex: "#FF3838", name: "Đỏ logo", use: "Mảng lớn, logo. Không dùng cho chữ", contrast: "3,4:1" },
  { token: "blush", hex: "#FC9496", name: "Hồng", use: "Nhãn nghiêng, minh họa" },
  { token: "secondary", hex: "#FFE1DC", name: "Hồng nhạt", use: "Ô biểu tượng, nút phụ", contrast: "cherry trên nền này 5,8:1" },
  { token: "spark", hex: "#FDDA4C", name: "Vàng", use: "Phần thưởng, lấp lánh", contrast: "mực trên vàng 12,0:1" },
  { token: "success", hex: "#1A7F35", name: "Đúng", use: "Phản hồi đúng", contrast: "4,9:1" },
  { token: "error", hex: "#C2410C", name: "Sai", use: "Phản hồi sai (cam, không dùng đỏ)", contrast: "5,0:1" },
];

const POSES: { pose: MascotPose; name: string; use: string }[] = [
  { pose: "cheer", name: "Giơ nắm tay", use: "Trang chủ, Chép chính tả" },
  { pose: "wave", name: "Vẫy tay", use: "/hoc, Hội thoại, Đăng nhập" },
  { pose: "study", name: "Ôm sách suy nghĩ", use: "Ngữ pháp, Bảng pinyin" },
  { pose: "thumbs", name: "Giơ ngón cái", use: "Từ vựng, Flashcard" },
  { pose: "graduate", name: "Đội mũ tốt nghiệp", use: "Thi thử HSK" },
  { pose: "lantern", name: "Cầm đèn lồng", use: "Tin tức, Khám phá Trung Quốc" },
  { pose: "confused", name: "Gãi đầu bối rối", use: "Trang 404, trạng thái lỗi" },
];

const Section = ({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) => (
  <section className="space-y-4">
    <div>
      <h2 className="text-2xl font-bold">{title}</h2>
      {note && <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{note}</p>}
    </div>
    {children}
  </section>
);

/** Trang mẫu design system NanieHSK ("Sticker pop"), để duyệt trước khi áp dụng cho toàn app. */
const StyleGuide = () => {
  const [dark, setDark] = useState(false);

  return (
    <div className={cn("min-h-screen bg-background text-foreground", dark && "dark")}>
      <div className="mx-auto max-w-5xl space-y-14 px-4 py-10 md:py-14">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src="/landing/brand/logo-nanie-hsk-v2.webp" alt="NanieHSK" className="h-20 w-auto" />
            <div>
              <h1 className="text-4xl font-extrabold text-foreground">NanieHSK design system</h1>
              <p className="text-muted-foreground">Phong cách "Sticker pop": khung vui, nội dung học yên tĩnh. Tài liệu đầy đủ: docs/design/DESIGN.md.</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setDark((d) => !d)} className="gap-2">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {dark ? "Xem bản sáng" : "Xem bản tối"}
          </Button>
        </header>

        <Section title="Màu" note="Token của NanieHSK Design System (Claude Design). Tương phản đo trên nền kem #FFFAF3; chữ thường cần tối thiểu 4,5:1.">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {SWATCHES.map((s) => (
              <div key={s.token} className="overflow-hidden rounded-xl border-2 border-border bg-card">
                <div className="h-14 border-b-2 border-border" style={{ background: `hsl(var(--${s.token}))` }} />
                <div className="space-y-0.5 p-3 text-sm">
                  <p className="font-semibold">{s.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">{s.hex} · --{s.token}</p>
                  <p className="text-muted-foreground">{s.use}</p>
                  {s.contrast && <p className="text-xs text-muted-foreground">{s.contrast}</p>}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Chữ" note="Baloo 2 (tiêu đề) và Noto Sans (chữ thường, pinyin) có đủ dấu tiếng Việt và mọi dấu thanh pinyin. Chữ Hán học dùng LXGW WenKai, khẩu hiệu dùng ZCOOL KuaiLe.">
          <div className="space-y-6 rounded-xl border-2 border-border bg-card p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Tiêu đề · Baloo 2</p>
              <p className="font-display text-4xl font-extrabold">Nắm chắc từng từ · 拿捏 HSK!!</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Chữ thường · Noto Sans, 16px, dòng 1.6</p>
              <p className="max-w-2xl text-base leading-relaxed">
                Mỗi từ có 5 con dấu. Gặp từ trong hội thoại, bài nghe hay bài đọc là có thêm dấu. Pinyin cùng font, không bị lẫn:
                nǚ'ér, lǜsè, xiǎng, yuēshù, cǎiqǔ cuòshī.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Chữ Hán để học · LXGW WenKai</p>
              <HanziBlock hanzi="采取措施" pinyin="cǎiqǔ cuòshī" hanViet="thải thủ thố thi" meaning="áp dụng biện pháp" size="hero" />
            </div>
          </div>
        </Section>

        <Section title="Phần đầu trang" note="PageHero: dùng cho mọi trang con. Khung trắng viền cherry 3px, gờ bóng cứng, nhãn nghiêng, ô biểu tượng, Nanie đổi tư thế theo trang.">
          <PageHero mascot="cheer" eyebrow="Luyện nghe" icon={PenLine} title="Chép chính tả" subtitle="Chọn video trong thư viện hoặc dán link YouTube tiếng Trung." className="mt-4" />
        </Section>

        <Section title="Linh vật Nanie" note="7 tư thế ở public/landing/mascot/poses/. Mỗi trang dùng tư thế hợp nội dung, không lặp một hình mặc định.">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
            {POSES.map((p) => (
              <figure key={p.pose} className="rounded-xl border-2 border-border bg-card p-3 text-center">
                <img src={`/landing/mascot/poses/nanie-${p.pose}.webp`} alt={`Nanie ${p.name.toLowerCase()}`} className="mx-auto h-28 w-auto" />
                <figcaption className="mt-2 text-sm font-bold">{p.name}</figcaption>
                <p className="text-xs text-muted-foreground">{p.use}</p>
              </figure>
            ))}
          </div>
        </Section>

        <Section title="Khung tính năng" note="Thẻ sticker cả khung là link (src/data/features.ts). Dùng ở mục Học gì trên NanieHSK? và trang /hoc.">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.slice(0, 4).map((f) => (
              <div key={f.to} className="flex flex-col gap-2.5 rounded-xl border-[3px] border-edge bg-card p-5 shadow-[0_5px_0_hsl(var(--edge))]">
                <span className="grid h-12 w-12 place-items-center rounded-xl border-2 border-edge bg-secondary text-edge"><f.icon className="h-6 w-6" /></span>
                <p className="font-display text-xl font-extrabold">{f.title}</p>
                <p className="flex-1 text-[15px] text-muted-foreground">{f.body}</p>
                <span className="text-[15px] font-extrabold text-primary">Vào học →</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Nhãn và sticker" note="Chỉ ở khung ngoài. Nhãn nghiêng: chữ cherry trên hồng (3,3:1) chỉ để trang trí cho thông tin đã có ở tiêu đề.">
          <div className="flex flex-wrap items-center gap-4">
            <span className="-rotate-3 rounded-full border-2 border-edge bg-blush px-4 py-0.5 font-display font-extrabold text-edge">Dành cho người Việt học tiếng Trung</span>
            <span className="rounded-full bg-spark-soft px-3 py-1 text-xs font-bold">Cần đăng nhập</span>
            <span className="rounded-full bg-spark-soft px-3 py-1 text-xs font-bold">Tin cũ</span>
            <span lang="zh-CN" className="-rotate-6 rounded-xl border-[3px] border-edge bg-primary px-3 py-1 text-2xl text-primary-foreground shadow-[0_4px_0_hsl(var(--edge))]">拿捏</span>
          </div>
        </Section>

        <Section title="Hình khối" note="Bo 12px. Viền cherry 3px + gờ bóng cứng cho khung. Khối nội dung học dùng viền nhạt 2px, không bóng.">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border-[3px] border-edge bg-card p-5 shadow-[0_5px_0_hsl(var(--edge))]">
              <p className="font-semibold">Thẻ sticker</p>
              <p className="text-sm text-muted-foreground">Bo 12px, viền 3px --edge, gờ 5px</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="font-semibold">Khối nội dung học</p>
              <p className="text-sm text-muted-foreground">Viền nhạt, không bóng</p>
            </div>
            <div className="rounded-xl bg-blush-soft p-5">
              <p className="font-semibold">Mảng nhấn mềm</p>
              <p className="text-sm text-muted-foreground">Nền --blush-soft</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button>Học tiếp</Button>
            <Button variant="secondary">Để sau</Button>
            <Button variant="outline">Xem lại</Button>
            <Button variant="ghost">Bỏ qua</Button>
          </div>
        </Section>

        <Section title="Thẻ từ và 5 con dấu (tạm gác)" note="Phương pháp 5 con dấu đang tạm gác, chưa dùng ở trang nào. Giữ ở đây để tham khảo khi làm lại.">
          <StampRow earned={["recognize", "listen", "root"]} showLabels />
          <div className="grid gap-5 md:grid-cols-2">
            <WordCard
              hanzi="约束"
              pinyin="yuēshù"
              hanViet="ước thúc"
              meaning="ràng buộc, kiềm chế"
              level={5}
              earned={["recognize", "root"]}
              collocations={[
                { phrase: "受到约束", meaning: "bị ràng buộc" },
                { phrase: "约束力", meaning: "hiệu lực ràng buộc" },
                { phrase: "自我约束", meaning: "tự kiềm chế" },
              ]}
            />
            <WordCard
              hanzi="提高"
              pinyin="tígāo"
              hanViet="đề cao"
              meaning="nâng cao"
              level={3}
              earned={["recognize", "listen", "speak", "root", "retain"]}
              collocations={[
                { phrase: "提高水平", meaning: "nâng cao trình độ" },
                { phrase: "提高效率", meaning: "nâng cao hiệu suất" },
              ]}
            />
          </div>
        </Section>

        <Section title="Phản hồi" note="Luôn có biểu tượng + chữ. Sai dùng màu cam để không trùng đỏ thương hiệu.">
          <div className="grid gap-3 md:grid-cols-3">
            <FeedbackBanner kind="correct">Được thêm dấu 听 Nghe.</FeedbackBanner>
            <FeedbackBanner kind="close">Đúng chữ, sai thanh ở 取 (qǔ).</FeedbackBanner>
            <FeedbackBanner kind="wrong">Đáp án: 采取措施.</FeedbackBanner>
          </div>
        </Section>

        <Section title="Cấp HSK và tiến độ">
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5, 6].map((l) => (
              <HskBadge key={l} level={l} />
            ))}
          </div>
          <div className="max-w-md space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-semibold">HSK 4 · đã nắm chắc</span>
              <span className="text-muted-foreground">312 / 1.200 từ (ví dụ)</span>
            </div>
            <Progress value={26} />
          </div>
        </Section>

        <Section title="Hội thoại nhập vai" note="Bong bóng viền nâu kiểu sticker; lời của người học nằm bên phải, nền đỏ.">
          <div className="max-w-xl space-y-3 rounded-xl border border-border bg-muted/50 p-5">
            <DialogueBubble speaker="Nhân viên quán" avatar="🍜" hanzi="您好！请问几位？" pinyin="Nín hǎo! Qǐngwèn jǐ wèi?" meaning="Xin chào! Quý khách đi mấy người?" />
            <DialogueBubble speaker="Bạn" self hanzi="两位，谢谢。" pinyin="Liǎng wèi, xièxie." meaning="Hai người, cảm ơn." />
          </div>
        </Section>
      </div>
    </div>
  );
};

export default StyleGuide;
