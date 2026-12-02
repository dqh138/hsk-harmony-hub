# NanieHSK — Style Reference
> Bàn dán sticker trên giấy kem: khung vui, nội dung học yên tĩnh. 拿捏 HSK · Nắm chắc từng từ.

**Phiên bản:** 2.0 · cập nhật 2026-12-02 · thay cho bản nháp 1.0 (2026-12-01)
**Nguồn gốc:** NanieHSK Design System trên Claude Design (https://claude.ai/artifact/YE8Sq9szBS3eQtSc7vHiic), bàn giao trong `docs/design/landing/` (`ds/tokens.css`, `ds/tokens.json`, `HANDOFF.md`).
**Trong code:** token HSL ở `src/index.css` (`:root`, `.dark`) cho toàn app · token hex ở `src/styles/nanie.css` (`.nanie-ds`, chỉ trang chủ) · Tailwind ở `tailwind.config.ts`.
**Xem trực tiếp:** trang mẫu `/design` · trang chủ `/` · trang chọn công cụ `/hoc`.

NanieHSK giúp người Việt học tiếng Trung **bằng tiếng Việt**, từ HSK 1 đến HSK 6. Giao diện rút từ logo: chữ bong bóng đỏ, viền cherry dày, bàn tay "拿捏", lấp lánh vàng, nền giấy kem ấm. Toàn bộ chữ giao diện và nội dung học là tiếng Việt; không dùng chữ tiếng Anh.

**Quy tắc vàng: trang trí ở khung ngoài, nội dung học thì yên tĩnh.** Viền cherry, gờ bóng cứng, nhãn nghiêng, Nanie, nền nét mảnh dùng cho menu, phần đầu trang, thẻ chọn tính năng, phần thưởng. Khối chữ Hán, câu ví dụ, bài nghe, đề thi giữ nền phẳng, chữ lớn, không hiệu ứng.

## Tokens — Màu

Màu gốc của logo: đỏ `#FF3838`, hồng `#FC9496`, vàng `#FDDA4C`, kem `#FFF1E3`.
Tỉ lệ tương phản đo trên nền kem `#FFFAF3` / bề mặt trắng. Chữ thường cần tối thiểu 4,5:1.

### Sáng
| Tên | Hex | Token app (`index.css`) | Token trang chủ (`nanie.css`) | Dùng cho | Tương phản |
|---|---|---|---|---|---|
| Kem | `#FFFAF3` | `--background` | `--cream` | Nền trang | |
| Trắng | `#FFFFFF` | `--card`, `--popover` | `--paper` | Thẻ, khung, menu | |
| Lõm | `#FBF3EA` | `--muted` | `--sunken` | Nền phụ, ô nhập, khối học | |
| Mực | `#3A1215` | `--foreground` | `--ink` | Chữ chính | 15,8:1 |
| Mực nhạt | `#7A5A55` | `--muted-foreground` | `--ink-soft` | Chữ phụ, pinyin | 5,9:1 |
| Mực mờ | `#A88B84` | — | `--ink-faint` | Chỉ cho chữ trang trí, số thứ tự | 3,0:1 (không dùng cho chữ đọc) |
| Đỏ | `#E01E2B` | `--primary`, `--hsk5` | `--red` | Nút chính, link, số thứ tự nổi bật | 4,6:1 · chữ trắng trên đỏ 4,8:1 |
| Cherry | `#B00E2F` | `--edge`, `--ring` | `--cherry` | Viền sticker, gờ bóng, tiêu đề trang, vòng focus | 6,9:1 |
| Đỏ logo | `#FF3838` | `--brand` | `--red-logo` | Mảng lớn, logo. **Không dùng cho chữ** | 3,4:1 |
| Hồng | `#FC9496` | `--blush` | `--pink` | Nhãn nghiêng, minh họa | cherry trên hồng 3,3:1 (xem ghi chú) |
| Hồng nhạt | `#FFE1DC` | `--secondary`, `--blush-soft` | `--pink-soft` | Ô biểu tượng, nút phụ, hover | cherry trên hồng nhạt 5,8:1 |
| Vàng | `#FDDA4C` | `--spark` | `--yellow` | Phần thưởng, lấp lánh, "gần đúng" | mực trên vàng 12,0:1 |
| Vàng nhạt | `#FFF3C4` | `--accent`, `--spark-soft` | `--yellow-soft` | Nhãn "Tin cũ", "Cần đăng nhập" | |
| Viền nhạt | `#F1E2D3` | `--border` | `--line` | Viền khối học, đường kẻ | |
| Viền đậm | `#E3C2A4` | `--input` | `--line-strong` | Ô nhập, gờ nút phụ | |

**Ghi chú:** nhãn nghiêng (chữ cherry trên nền hồng, 3,3:1) chỉ dùng làm trang trí cho một thông tin đã có ở tiêu đề ngay bên dưới, chữ đậm. Không dùng tổ hợp này cho thông tin chỉ xuất hiện một lần.

### Tối
| Tên | Hex | Token | Tương phản |
|---|---|---|---|
| Nền | `#1B100E` | `--background` | |
| Bề mặt | `#291815` | `--card` | |
| Chữ | `#F4E6DC` | `--foreground` | 15,3:1 |
| Chữ phụ | `#B7998F` | `--muted-foreground` | 7,1:1 |
| Đỏ | `#FF5A55` | `--primary` (chữ nền tối trên nút) | 5,5:1 trên bề mặt |
| Viền sticker | `#F0A299` | `--edge` | |
| Gờ bóng | `rgb(0 0 0 / .45)` | `--sticker-shadow` | |

### Màu ngữ nghĩa
Thương hiệu đã là đỏ, nên **"sai" không bao giờ dùng đỏ**. Phản hồi luôn có biểu tượng + chữ, không chỉ dựa vào màu.

| Trạng thái | Màu | Nền mềm | Token | Tương phản |
|---|---|---|---|---|
| Đúng | `#1A7F35` | `#DFF5D6` | `--success`, `--success-soft` | 4,9:1 |
| Gần đúng | `#FDDA4C` + chữ mực | `#FFF3C4` | `--spark`, `--spark-soft` | 12,0:1 |
| Sai / lỗi | `#C2410C` (cam) | `#FFE6D2` | `--error`, `--destructive`, `--error-soft` | 5,0:1 |

### Màu cấp HSK
| Cấp | Hex | Token | Tương phản (chữ trắng) |
|---|---|---|---|
| HSK 1 | `#1A7F35` | `--hsk1` | 5,1:1 |
| HSK 2 | `#1F6FB2` | `--hsk2` | 5,3:1 |
| HSK 3 | `#6B46C1` | `--hsk3` | 6,4:1 |
| HSK 4 | `#B45309` | `--hsk4` | 5,0:1 |
| HSK 5 | `#E01E2B` | `--hsk5` | 4,8:1 |
| HSK 6 | `#7E0A21` | `--hsk6` | 10,8:1 |

## Tokens — Chữ

| Vai trò | Font | Tailwind | Ghi chú |
|---|---|---|---|
| Tiêu đề, nút lớn, nhãn sticker | **Baloo 2** 700–800 | `font-display` (cũng là `font-serif` cũ) | Chữ tròn, đậm, hợp logo. Có đủ dấu tiếng Việt và pinyin |
| Chữ thường, giao diện, pinyin | **Noto Sans** 400–700 | `font-sans`, `font-body` | Đủ dấu tiếng Việt và mọi dấu thanh pinyin (ǎ ǐ ǒ ǔ ǖ ǘ ǚ ǜ) |
| Chữ Hán để học | **LXGW WenKai** (霞鹜文楷) | `font-hanzi`, `:lang(zh)` | Nét rõ, gần chữ viết tay. Dự phòng: Noto Serif SC |
| Chữ Hán trang trí, bong bóng | **ZCOOL KuaiLe** | `--font-hanzi-display` | Chỉ cho khẩu hiệu kiểu 拿捏 HSK!! |
| Chữ Hán giao diện nhỏ | Noto Sans SC | | |

Đã loại: Be Vietnam Pro, Plus Jakarta Sans (thiếu dấu thanh 3), Nunito, Mulish, Lexend, Quicksand (thiếu dấu ǖ ǘ ǚ ǜ), Fredoka (thiếu dấu tiếng Việt), Cormorant Garamond (serif cổ, lệch logo).

### Cỡ chữ
| Vai trò | Cỡ / dòng | Weight |
|---|---|---|
| Tiêu đề hero trang chủ | 64–76px / 0,95 | 800 |
| Tiêu đề mục trang chủ | 44–52px / 1,1 (điện thoại 36px) | 800 |
| Tiêu đề trang con (`PageHero`) | 30–36px / 1,2 | 800 |
| Tiêu đề thẻ | 20–24px / 1,2 | 800 |
| Chữ thường | 15–17px / 1,6 | 400 |
| Chữ nhỏ, nhãn | 13–15px | 600–700 |
| **Tối thiểu** | **12px** | |
| Chữ Hán trong câu | ≥ 24px | 400 |
| Chữ Hán đứng riêng | 44–96px | 400 |

## Tokens — Hình khối

| Thuộc tính | Giá trị |
|---|---|
| Bo góc | 12px cho nút, thẻ, khung, ô nhập (`rounded-xl`, `--radius: .75rem`); 999px cho nhãn, chip, huy hiệu |
| Viền sticker | 3px cherry (`border-[3px] border-edge`) |
| Viền khối học | 2px `--border` |
| Gờ bóng sticker | `0 5px 0 #B00E2F` (`shadow-[0_5px_0_hsl(var(--edge))]`, `--lip-sticker`) |
| Gờ bóng nút | `0 4px 0` màu cherry (nút chính), viền đậm (nút phụ); khi bấm nút lún xuống 4px và mất gờ |
| Focus | vòng 3px cherry, cách 3px |
| Khoảng cách | 4 · 8 · 12 · 16 · 20 · 24 · 32 · 48 · 64px; lề điện thoại 16px |
| Bề rộng nội dung | 1200px (trang chủ), `container` của Tailwind cho trang con |

## Thành phần

### Thanh menu (`src/components/Navbar.tsx`; trang chủ có bản riêng)
Nền trắng, viền dưới 3px cherry, logo NanieHSK (không lặp chữ), chữ menu Noto Sans 700 màu cherry. Mục: **Ngữ pháp · Từ vựng · Thi thử · Công cụ học ▾** (Chép chính tả, Tin tức Trung Quốc, Hội thoại, Flashcard, Bảng pinyin, Khám phá Trung Quốc, Sổ từ vựng). Bấm logo về trang chủ.

### Phần đầu trang (`src/components/PageHero.tsx`)
Dùng cho mọi trang con. Khung trắng viền cherry 3px, gờ bóng cứng; nhãn nghiêng (−3°) chồi lên mép trên; ô biểu tượng hồng nhạt viền cherry; tiêu đề Baloo 2 màu cherry; phụ đề chữ phụ; chỗ cho nút hoặc mẹo; Nanie 130–145px ở góc phải (ẩn trên điện thoại).

### Khung tính năng (trang chủ mục "Học gì trên NanieHSK?" và `/hoc`; dữ liệu ở `src/data/features.ts`)
Thẻ sticker cả khung là link: ô biểu tượng, tiêu đề Baloo 22px, mô tả 15px, "Vào học →" màu đỏ, nhãn vàng "Cần đăng nhập" nếu cần. Lưới 4 cột → 2 cột (≤ 1100px) → 1 cột (≤ 520px). Nổi lên 3px khi rê chuột.

### Nút (`src/components/ui/button.tsx`, bản trang chủ `src/components/nanie/core/Button.jsx`)
Bo 12px, chữ đậm. Chính: nền đỏ, gờ cherry. Phụ/outline: nền trắng viền 2px, gờ viền đậm. Hồng nhạt: gờ hồng. Lỗi: nền cam. Ghost và link không có gờ. Mỗi màn chỉ một nút chính.

### Thẻ, ô nhập, tab (`ui/card.tsx`, `ui/input.tsx`, `ui/tabs.tsx`)
Thẻ: viền 2px, bo 12px, không bóng mờ. Ô nhập: cao 44px, viền 2px viền đậm. Tab: nền lõm, tab đang chọn nền trắng chữ đỏ.

### Sticker trang trí (`src/components/nanie/decor/Sticker.jsx`)
`tilt` (nhãn nghiêng nền hồng), `bubble` (bong bóng thoại viền cherry có đuôi), `burst` (ngôi sao nổ), `seal` (con dấu đỏ). Chỉ ở khung ngoài, không trong màn học.

### Thành phần học (`src/components/nanie/learn/`, `src/components/learn/`)
HanziBlock (pinyin → chữ Hán → Hán Việt → nghĩa), ChoiceTile (đúng xanh, sai cam, có gờ), FeedbackBanner (biểu tượng + chữ), HskBadge (màu cấp), DialogueBubble (người học bên phải nền đỏ), WordCard. StampRow và WordCard có "5 con dấu" **đang tạm gác**, chưa dùng ở trang nào.

### Thanh tra nghĩa (`src/components/SelectionPopover.tsx`)
Bôi đen chữ Hán ở các trang học: Tô sáng · Pinyin, nghĩa · Lưu · Tra sau · Google · Đóng. Chỉ hỏi đăng nhập khi Lưu / Tra sau, đăng nhập xong quay lại đúng trang.

## Hình ảnh và nền

| Tài nguyên | File | Dùng ở |
|---|---|---|
| Ảnh nền làng → phố 16:9 | `public/landing/hero/village-city-{960,1600,2752}.webp` | Hero trang chủ, màn tỉ lệ thường |
| Ảnh nền rộng 21:9 | `public/landing/hero/village-city-wide-{2400,3584}.webp` | Hero, màn rộng hơn 1,79:1 |
| Video nền lặp 4 giây | `public/landing/hero/village-city-wide-loop.{webm,mp4}` | Hero, màn rộng, khi không bật giảm chuyển động / tiết kiệm dữ liệu |
| Nền nét mảnh làng | `public/landing/backgrounds/village-lineart.*` | Trang chủ (mục Khác biệt), nền mọi trang con |
| Nền nét mảnh thành phố | `public/landing/backgrounds/city-lineart.*` (tạo bằng `scripts/make-city-lineart.py`) | Trang đăng nhập |
| Linh vật Nanie (giơ nắm tay) | `public/landing/mascot/nanie-mascot-transparent.webp` | Hero trang chủ |
| 7 tư thế Nanie | `public/landing/mascot/poses/nanie-{cheer,wave,study,thumbs,graduate,lantern,confused}.webp` | `PageHero` (prop `mascot`), đăng nhập, 404 |
| Logo | `public/landing/brand/logo-nanie-hsk-v2.webp` | Menu |
| Minh họa làng | `public/landing/village/*.webp` | Thẻ "Khác biệt" |

**Tư thế Nanie theo trang** (đừng dùng một hình cho mọi nơi):

| Tư thế | Dùng ở |
|---|---|
| `cheer` giơ nắm tay | Trang chủ, Chép chính tả |
| `wave` vẫy tay | `/hoc`, Hội thoại, Đăng nhập |
| `study` ôm sách suy nghĩ | Ngữ pháp, Bảng pinyin |
| `thumbs` giơ ngón cái | Từ vựng, Flashcard |
| `graduate` mũ tốt nghiệp | Thi thử HSK |
| `lantern` đèn lồng | Tin tức, Khám phá Trung Quốc |
| `confused` gãi đầu | Trang 404, trạng thái lỗi |

Phong cách minh họa: 2D chibi kiểu sticker, viền nâu đỏ đậm, màu phẳng một vệt bóng, góc nhìn 3/4 từ trên xuống. Bản gốc và quy trình tạo ở `docs/design/assets/` (chưa đưa lên git).

## Chuyển động
- **Mở trang chủ (máy tính):** cảnh nền hiện trọn ngay, chạy một mình ~2,5 giây, rồi khung giới thiệu nhô lên (0,6s), Nanie bật ra, bóng chat; Nanie nhún nhẹ liên tục. Điện thoại vào nhanh.
- **Nút:** lún 4px khi bấm (80ms). **Thẻ tính năng:** nổi 3px khi rê chuột.
- **Con dấu:** `nanie-stamp` (đập xuống, xoay −6°); **bật ra:** `nanie-pop`.
- `prefers-reduced-motion: reduce` tắt mọi hiệu ứng và video; trạng thái cuối luôn là trạng thái mặc định.

## Ngôn ngữ và câu chữ
- Toàn bộ giao diện và nội dung học bằng **tiếng Việt**. Không chữ tiếng Anh, không song ngữ Anh–Việt. Chữ Hán đi kèm khi chính nó là nội dung học.
- Nghĩa từ vựng ngắn như mục từ điển ("yêu; thích"), câu ví dụ dịch từ câu tiếng Trung.
- Từ loại hiển thị tiếng Việt (`src/lib/posVi.ts`): động từ, danh từ, tính từ, phó từ, lượng từ…
- Không bắt đăng nhập để học; chỉ khi lưu (từ, điểm thi, tiến độ flashcard).

## Nên / Không nên
**Nên**
- Dùng `--primary` (đỏ) cho chữ, nút; `--edge` (cherry) cho viền, tiêu đề.
- Giữ màn học yên tĩnh: nền phẳng, chữ Hán lớn, không sticker.
- Luôn kèm biểu tượng + chữ khi báo đúng/sai.
- Dùng `PageHero` cho phần đầu mọi trang con mới.

**Không nên**
- Dùng đỏ thương hiệu để báo lỗi (dùng cam).
- Dùng chữ dưới 12px, chữ gradient, font serif Latin.
- Dùng màu Tailwind thô (`red-500`, `emerald-600`…): dùng token. *(Còn khoảng 49 chỗ cũ ở Dictation, Hội thoại cần chuyển, việc 2.6.)*
- Dùng đỏ logo `#FF3838` cho chữ thường.

## Mẫu Tailwind
```tsx
// Thẻ sticker / khung
<div className="rounded-xl border-[3px] border-edge bg-card p-5 shadow-[0_5px_0_hsl(var(--edge))]">…</div>

// Phần đầu trang con
<PageHero eyebrow="Luyện nghe" icon={PenLine} title="Chép chính tả" subtitle="…" />

// Nhãn nghiêng
<span className="-rotate-3 rounded-full border-2 border-edge bg-blush px-4 py-0.5 font-display font-extrabold text-edge">Dành cho người Việt học tiếng Trung</span>

// Phản hồi đúng
<div role="status" className="flex items-center gap-2 rounded-xl bg-success-soft p-3 text-success">✓ Chính xác!</div>
```
