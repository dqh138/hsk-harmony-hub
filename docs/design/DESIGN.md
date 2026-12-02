# NanieHSK — Style Reference
> Bàn dán sticker trên giấy kem: khung vui, nội dung học yên tĩnh. 拿捏 HSK · Nắm chắc từng từ.

**Theme:** light (có bản dark)
**Phiên bản:** 1.0 · 2026-12-01 · Trang mẫu sống: `/design` · Mã nguồn token: `src/index.css` (`.theme-nanie`), `tailwind.config.ts`

NanieHSK là app giúp người Việt 18–30 nắm chắc từ vựng HSK 3–6. Giao diện rút trực tiếp từ logo: chữ bong bóng đỏ, viền nâu mực dày, bàn tay nhón "拿捏", lấp lánh vàng. Nền là giấy kem ấm, không phải trắng lạnh. Đỏ logo là giọng thương hiệu; đỏ đậm và nâu mực chủ yếu làm **viền và nét**, để một app nhiều đỏ vẫn không gắt. Con dấu đỏ (印章) là hình ảnh xuyên suốt, gắn với phương pháp "5 con dấu" mỗi từ (认 Nhận · 听 Nghe · 说 Nói · 拆 Hiểu gốc · 记 Nhớ lâu).

**Quy tắc vàng: trang trí ở khung ngoài, nội dung học thì yên tĩnh.** Viền dày, bóng sticker, ngôi sao nổ, bong bóng thoại dùng cho header, thẻ, nút, phần thưởng. Khối chữ Hán, câu ví dụ, bài nghe dùng nền phẳng, chữ lớn, không hiệu ứng.

### Tham khảo (Refero Styles)
| Style | Lấy gì | Không lấy |
|---|---|---|
| Duolingo | Khung app học: chữ tiêu đề tròn đậm, chữ thường dịu để màu nhấn làm cảm xúc, bo 12px đồng loạt, nút chữ đậm, xanh lá = đúng | Xanh lá làm màu chính (thay bằng đỏ logo) |
| Fictional | Lớp trang trí: nền kem, chữ tròn cỡ rất lớn, sticker ngôi sao nổ, bong bóng thoại, nhãn xéo rải lệch góc | Bố cục phá lưới trong màn học |
| Mr. Pops | Đỏ cherry đậm dùng chủ yếu làm viền/nét trên nền kem | Chữ condensed, ảnh full-bleed |
| Miranda | Một màu nhấn như "con dấu đóng tay" | Serif báo cổ, mực đen chủ đạo |

## Tokens — Colors

Màu gốc logo: đỏ `#FF3838`, nâu mực `#7A0E05`, kem `#FFF1E3`, hồng `#FC9496`, vàng `#FDDA4C`.

### Light
| Tên | Giá trị | Token | Vai trò |
|---|---|---|---|
| Kem giấy | `#FFF6EC` | `--background` | Nền trang |
| Bề mặt | `#FFFFFF` | `--card` | Thẻ, khối nội dung học |
| Mực | `#3A1410` | `--foreground` | Chữ chính (15,3:1 trên kem) |
| Mực nhạt | `#6B4A44` | `--muted-foreground` | Pinyin, ghi chú (7,3:1) |
| Đỏ logo | `#FF3838` | `--brand` | Logo, mảng lớn, tiêu đề ≥ 32px. **Không dùng cho chữ nhỏ** (3,6:1) |
| Đỏ nút | `#D41A24` | `--primary` | Nút chính, link, dấu đã đạt (chữ trắng 5,3:1) |
| Nâu mực | `#7A0E05` | `--edge` | Viền sticker, viền thẻ, nét minh họa |
| Hồng | `#FC9293` | `--blush` | Minh họa, mảng nhấn mềm |
| Hồng nhạt | `#FFE4E0` | `--blush-soft`, `--secondary` | Nền nút phụ, mảng nhấn |
| Vàng lấp lánh | `#FDDA4E` | `--spark` | Phần thưởng, streak, "mới". Chữ trên vàng dùng `--foreground` |
| Vàng nhạt | `#FFF4C7` | `--spark-soft`, `--accent` | Nền "gần đúng", hover |
| Kem đậm | `#F7EADE` | `--muted` | Nền phụ, thanh tiến độ rỗng |
| Viền nhạt | `#EBD6C6` | `--border`, `--input` | Viền khối học, ô nhập |

### Dark
| Tên | Giá trị | Token |
|---|---|---|
| Nền | `#1B100E` | `--background` (nâu rất tối, không đen) |
| Bề mặt | `#291815` | `--card` |
| Chữ | `#F4E6DC` | `--foreground` (15,2:1) |
| Chữ phụ | `#B7998F` | `--muted-foreground` (7,1:1) |
| Đỏ nút | `#FF5A55` | `--primary` (chữ nền tối trên nút) |
| Viền sticker | `#F0A299` | `--edge` |
| Viền nhạt | `#4A302B` | `--border` |

### Màu ngữ nghĩa cho học tập
Thương hiệu đã là đỏ, nên **"sai" không bao giờ dùng đỏ thương hiệu**, nếu không cả app trông như đang báo lỗi. Phản hồi luôn có **biểu tượng + chữ**, không chỉ dựa vào màu.

| Trạng thái | Light | Dark | Nền mềm | Icon |
|---|---|---|---|---|
| Đúng | `#1A7F4B` `--success` (5,0:1) | `#4ADE80` | `#E2F4E9` `--success-soft` | ✓ Check |
| Gần đúng / sai thanh | `--spark` + chữ `--foreground` | | `#FFF4C7` `--spark-soft` | ✦ Sparkles |
| Sai | `#C2410C` `--error` (cam, 5,2:1) | `#FB923C` | `#FFEDD6` `--error-soft` | ✗ X |

### Cấp HSK
| Cấp | Light | Token |
|---|---|---|
| HSK 1 | `#1A7F4B` | `--hsk1` |
| HSK 2 | `#1F70B2` | `--hsk2` |
| HSK 3 | `#6C47C2` | `--hsk3` |
| HSK 4 | `#B35309` | `--hsk4` |
| HSK 5 | `#D41A24` | `--hsk5` |
| HSK 6 | `#7A0E05` | `--hsk6` |
Huy hiệu: nền màu cấp, chữ trắng (bản dark: màu sáng hơn, chữ tối).

## Tokens — Typography

### Baloo 2 — Tiêu đề, wordmark, sticker "shout"
Chữ tròn, đậm, khớp chữ bong bóng của logo. Weight 700–800. letter-spacing 0. · `font-display`
### Noto Sans — Chữ thường, UI, pinyin
Đủ dấu tiếng Việt và mọi dấu thanh pinyin (ǎ ǐ ǒ ǔ ǖ ǘ ǚ ǜ). Đi cặp với Noto Sans SC nên dòng trộn Hán–Việt đều nhau. Weight 400/500/600/700. · `font-body`
### Noto Serif SC — Chữ Hán để học
Nét rõ, dễ nhìn cấu tạo chữ. Chữ Hán giao diện nhỏ dùng Noto Sans SC. · `font-hanzi`

> Đã loại: Be Vietnam Pro, Plus Jakarta Sans (thiếu ǎ ǐ ǒ ǔ ǖ ǘ ǚ ǜ); Nunito, Mulish (thiếu ǐ ǒ ǖ…); Lexend, Quicksand (thiếu ǖ ǘ ǚ ǜ); Fredoka (thiếu nhiều dấu Việt). Kiểm tra bằng bảng glyph trong file font.

### Type Scale
| Vai trò | Font | Cỡ / dòng | Weight |
|---|---|---|---|
| Hero / wordmark | Baloo 2 | 48–72px / 1.0 | 800 |
| H1 | Baloo 2 | 36px / 1.15 | 800 |
| H2 | Baloo 2 | 24px / 1.25 | 700 |
| H3 | Baloo 2 | 20px / 1.3 | 700 |
| Body | Noto Sans | 16px / 1.6 | 400 |
| Small | Noto Sans | 14px / 1.5 | 400–600 |
| Caption (tối thiểu) | Noto Sans | 12px / 1.4 | 600 |
| Chữ Hán trong câu | Noto Serif SC | ≥ 24px | 400–600 |
| Chữ Hán đứng riêng | Noto Serif SC | 48–72px | 600 |
| Pinyin | Noto Sans | 14–16px, màu `--muted-foreground` | 500 |

**Không dùng chữ dưới 12px.** Không dùng chữ gradient.

## Tokens — Spacing & Shapes

### Border Radius
| Phần tử | Giá trị |
|---|---|
| Nút, ô nhập, link dạng nút, nav item | 12px (`--radius`) |
| Thẻ, khối nội dung | 20px |
| Huy hiệu, chip, con dấu | 999px |

### Viền & bóng
- Thẻ sticker / nút chính: viền **2px `--edge`** + bóng cứng `--sticker-shadow` = `0 4px 0 hsl(5 92% 25% / .18)` (dark: `0 4px 0 rgb(0 0 0 / .45)`). Không dùng bóng mờ.
- Khối nội dung học: viền **1px `--border`**, không bóng.
- Nhấn nút: dịch xuống 2px và giảm bóng còn 2px (cảm giác bấm sticker).

### Layout
- Max-width nội dung: 1024px (trang học), 1200px (trang chủ)
- Khoảng cách section: 56px (mobile 40px)
- Padding thẻ: 20px (mobile 16px)
- Khoảng cách phần tử: 12px
- Gutter mobile: 16px, không cuộn ngang

## Components

### Nút chính
Nền `--primary`, chữ trắng, Noto Sans 700 15–16px, bo 12px, padding 12×20px, viền 2px `--edge`, `shadow-sticker`. Một màn chỉ một nút chính.
### Nút phụ / outline / ghost
Phụ: nền `--blush-soft`, chữ `--foreground`. Outline: viền 2px `--border`, nền trong suốt. Ghost: không viền, hover nền `--muted`.

### Thẻ từ (WordCard)
Khung sticker (bo 20px, viền `--edge`, bóng sticker). Bên trong phẳng: HanziBlock (pinyin → chữ Hán → Hán Việt → nghĩa), huy hiệu HSK góc phải, hàng 5 con dấu + "n/5", mục **"Hay đi với"** (cụm động–tân, thanh tỉ lệ % màu `--primary` khi có dữ liệu).

### Hàng 5 con dấu (StampRow)
Năm dấu tròn 认 听 说 拆 记. Đã đạt: nền `--primary`, chữ trắng, xoay −6°, bóng sticker, như đóng tay. Chưa đạt: viền đứt 2px `--border`, chữ `--muted-foreground`. Đủ 5 dấu: lấp lánh vàng + "拿捏!".

### HanziBlock
Thứ tự: pinyin (nhỏ, `--muted-foreground`) → chữ Hán (Noto Serif SC) → Hán Việt (in nghiêng nhẹ) → nghĩa. Ba cỡ: `sentence`, `word`, `hero`. Luôn có `lang="zh-CN"` cho chữ Hán.

### Phản hồi (FeedbackBanner)
Bo 12px, nền màu `-soft` theo trạng thái, viền trái 4px màu trạng thái, icon + câu ngắn. `role="status"`.

### Huy hiệu HSK
Pill 999px, nền `--hskN`, chữ trắng 12–13px weight 700, "HSK 4".

### Bong bóng hội thoại (DialogueBubble)
Nhân vật: bên trái, nền `--card`, viền 2px `--edge`, avatar tròn. Người học: bên phải, nền `--primary`, chữ trắng. Mỗi bong bóng: chữ Hán + pinyin + nghĩa (có thể ẩn).

### Sticker trang trí (chỉ cho khung, không vào màn học)
- **Ngôi sao nổ:** nền `--spark`, viền 2px `--edge`, chữ Baloo 2 800, xoay −8° đến 8°. Dùng cho "Mới!", "+1 dấu", "拿捏!".
- **Bong bóng thoại:** nền `--card`, viền `--edge`, đuôi nhọn; dùng ở trang chủ, onboarding.
- **Nhãn xéo:** pill `--blush` xoay 4–6°, cho tag nổi bật.
- **Lấp lánh ✦:** vàng `--spark` viền `--edge`, cụm 2–3 cái quanh phần thưởng (giống logo).

### Tiến độ
Thanh cao 8–10px, bo 999px, nền `--muted`, phần đầy `--primary`. Nhãn "HSK 4 · đã nắm chắc 312 / 1.200 từ".

## Motion
- Nhận dấu: nảy (scale 0.8 → 1.1 → 1, 300ms) + xoay về −6°.
- Đủ 5 dấu: lấp lánh 600ms.
- Nhấn nút: dịch 2px, 80ms.
- Tôn trọng `prefers-reduced-motion`: tắt nảy/lấp lánh, chỉ đổi màu.

## Imagery — bản đồ du lịch nhập vai
Minh họa 2D phẳng kiểu sticker: viền nâu mực, khối màu phẳng, một vệt bóng nhẹ, cùng bảng màu trên. Nhẹ, chạy mượt trên máy tính. Nếu dùng pixel art: pixel bo mềm, cùng bảng màu và viền tối để không lệch tông với logo. *(Đang chờ chốt — ROADMAP 2.2b.)*

## Do / Don't
**Do**
- Dùng `--primary` (không phải `--brand`) cho chữ và nút cỡ thường.
- Giữ màn học yên tĩnh: nền phẳng, chữ Hán lớn, không sticker.
- Luôn kèm icon + chữ khi báo đúng/sai.
- Kiểm tra tương phản ≥ 4,5:1 cho mọi chữ thường.

**Don't**
- Không dùng đỏ thương hiệu để báo lỗi.
- Không dùng chữ < 12px, chữ gradient, font serif Latin.
- Không dùng màu Tailwind thô (`red-500`, `emerald-600`…) — dùng token.
- Không rải sticker trong bài nghe, bài thi, thẻ ôn tập.

## Mẫu Tailwind
```html
<!-- Thẻ sticker -->
<article class="rounded-[20px] border-2 border-edge bg-card p-5 shadow-sticker">…</article>

<!-- Nút chính -->
<button class="rounded-xl border-2 border-edge bg-primary px-5 py-3 font-bold text-primary-foreground shadow-sticker active:translate-y-0.5">Học tiếp</button>

<!-- Phản hồi đúng -->
<div role="status" class="flex items-center gap-2 rounded-xl border-l-4 border-success bg-success-soft p-3 text-foreground">✓ Được thêm dấu 听 Nghe.</div>

<!-- Ngôi sao nổ -->
<span class="inline-block -rotate-6 rounded-full border-2 border-edge bg-spark px-3 py-1 font-display font-extrabold text-foreground">拿捏!</span>
```
