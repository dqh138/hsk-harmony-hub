import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import DialogueBubble from "@/components/learn/DialogueBubble";
import FeedbackBanner from "@/components/learn/FeedbackBanner";
import HanziBlock from "@/components/learn/HanziBlock";
import HskBadge from "@/components/learn/HskBadge";
import StampRow from "@/components/learn/StampRow";
import WordCard from "@/components/learn/WordCard";

const SWATCHES: { token: string; name: string; use: string; contrast?: string }[] = [
  { token: "brand", name: "Đỏ logo", use: "Mảng lớn, logo, tiêu đề cỡ to", contrast: "3,6:1 (không dùng cho chữ nhỏ)" },
  { token: "primary", name: "Đỏ nút", use: "Nút chính, link, dấu đã đạt", contrast: "5,3:1 với chữ trắng" },
  { token: "edge", name: "Nâu mực", use: "Viền sticker" },
  { token: "foreground", name: "Chữ chính", use: "Nội dung", contrast: "15,3:1" },
  { token: "muted-foreground", name: "Chữ phụ", use: "Pinyin, ghi chú", contrast: "7,3:1" },
  { token: "background", name: "Nền kem", use: "Nền trang" },
  { token: "card", name: "Bề mặt", use: "Thẻ, khối học" },
  { token: "blush", name: "Hồng", use: "Minh họa, mảng nhấn mềm" },
  { token: "spark", name: "Vàng lấp lánh", use: "Phần thưởng, streak" },
  { token: "success", name: "Đúng", use: "Phản hồi đúng", contrast: "5,0:1" },
  { token: "error", name: "Sai", use: "Phản hồi sai (cam, không dùng đỏ logo)", contrast: "5,2:1" },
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
    <div className={cn("theme-nanie min-h-screen", dark && "dark")}>
      <div className="mx-auto max-w-5xl space-y-14 px-4 py-10 md:py-14">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src={logo} alt="NanieHSK" className="h-20 w-auto" />
            <div>
              <h1 className="text-4xl font-extrabold text-foreground">NanieHSK design system</h1>
              <p className="text-muted-foreground">Phong cách "Sticker pop": khung vui, nội dung học yên tĩnh.</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => setDark((d) => !d)} className="gap-2">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {dark ? "Xem bản sáng" : "Xem bản tối"}
          </Button>
        </header>

        <Section title="Màu" note="Lấy từ logo. Tỉ lệ tương phản đo trên nền kem / bề mặt trắng của bản sáng; chữ thường cần tối thiểu 4,5:1.">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {SWATCHES.map((s) => (
              <div key={s.token} className="overflow-hidden rounded-xl border-2 border-border bg-card">
                <div className="h-14 border-b-2 border-border" style={{ background: `hsl(var(--${s.token}))` }} />
                <div className="space-y-0.5 p-3 text-sm">
                  <p className="font-semibold">{s.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">--{s.token}</p>
                  <p className="text-muted-foreground">{s.use}</p>
                  {s.contrast && <p className="text-xs text-muted-foreground">{s.contrast}</p>}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Chữ" note="Đã kiểm tra trực tiếp file font: Baloo 2 và Noto Sans có đủ dấu tiếng Việt và mọi dấu thanh pinyin (ǎ ǐ ǒ ǔ ǚ ǜ). Be Vietnam Pro bị loại vì thiếu dấu thanh 3.">
          <div className="space-y-6 rounded-[20px] border-2 border-border bg-card p-6">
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
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Chữ Hán để học · Noto Serif SC</p>
              <HanziBlock hanzi="采取措施" pinyin="cǎiqǔ cuòshī" hanViet="thải thủ thố thi" meaning="áp dụng biện pháp" size="hero" />
            </div>
          </div>
        </Section>

        <Section title="Hình khối" note="Viền nâu 2px + bóng cứng lệch xuống cho khung. Khối nội dung học dùng viền nhạt, không bóng.">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-[20px] border-2 border-edge bg-card p-5 shadow-sticker">
              <p className="font-semibold">Thẻ sticker</p>
              <p className="text-sm text-muted-foreground">Bo 20px, viền --edge, shadow-sticker</p>
            </div>
            <div className="rounded-[20px] border border-border bg-card p-5">
              <p className="font-semibold">Khối nội dung học</p>
              <p className="text-sm text-muted-foreground">Viền nhạt, không bóng</p>
            </div>
            <div className="rounded-[20px] bg-blush-soft p-5">
              <p className="font-semibold">Mảng nhấn mềm</p>
              <p className="text-sm text-muted-foreground">Nền --blush-soft</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button className="border-2 border-edge shadow-sticker">Học tiếp</Button>
            <Button variant="secondary">Để sau</Button>
            <Button variant="outline">Xem lại</Button>
            <Button variant="ghost">Bỏ qua</Button>
          </div>
        </Section>

        <Section title="Thẻ từ và 5 con dấu" note="Ví dụ hiển thị, nội dung minh họa. Dấu đỏ = đã đạt, viền đứt = chưa đạt.">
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
          <div className="max-w-xl space-y-3 rounded-[20px] border border-border bg-muted/50 p-5">
            <DialogueBubble speaker="Nhân viên quán" avatar="🍜" hanzi="您好！请问几位？" pinyin="Nín hǎo! Qǐngwèn jǐ wèi?" meaning="Xin chào! Quý khách đi mấy người?" />
            <DialogueBubble speaker="Bạn" self hanzi="两位，谢谢。" pinyin="Liǎng wèi, xièxie." meaning="Hai người, cảm ơn." />
          </div>
        </Section>
      </div>
    </div>
  );
};

export default StyleGuide;
