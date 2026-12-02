# NanieHSK — Landing page: gói bàn giao cho Claude Code

Bản thiết kế đã chốt ngày 2026-12-02 trên canvas Claude Design:
https://claude.ai/artifact/GxjsC9GkiSHej5TWD3C1B4

Mục tiêu: dựng lại trang này thành trang chủ (`/`) của dự án **hsk-harmony-hub** (React), dùng đúng token và component của **NanieHSK Design System**.

## Trong gói có gì

| Thư mục | Nội dung |
|---|---|
| `design/landing-desktop.dc.html` | Mã nguồn bản thiết kế desktop (1440). **Nguồn sự thật** cho bố cục, khoảng cách, câu chữ. |
| `design/landing-mobile.dc.html` | Cùng mã, khung xem 390px (bố cục mobile nằm trong `@media (max-width:760px)`). |
| `ds/tokens.css`, `ds/tokens.json` | Token màu, chữ, khoảng cách, bo góc, bóng "lip", easing, duration. |
| `ds/components/src/**.jsx` | Mã nguồn JSX của 13 component (Button, Card, Sticker, StampRow, WordCard, ChoiceTile, FeedbackBanner, HanziBlock, Illustration…). |
| `ds/components/<Comp>/README.md`, `<Comp>.d.ts`, `index.d.ts` | Hướng dẫn dùng và props của từng component. |
| `ds/components/bundle.css` | Font chữ Hán (LXGW WenKai, ZCOOL KuaiLe, Noto Sans SC) và keyframes `nanie-stamp`, `nanie-pop`, `nanie-wiggle`. |
| `ds/components/bundle.js` | Bản build sẵn của design system (chỉ để tham khảo; trong app nên import từ `src`). |
| `assets/` | Ảnh: nền hero, nền lineart, mascot, logo, 4 ảnh làng; có sẵn bản `.webp` đã nén. |
| `fonts/` | Baloo 2 và Noto Sans (variable, OFL). |

## Cách đọc file `.dc.html`

- `<x-import component-from-global-scope="NanieHSKDesignSystem_cebbc9.Button" size="lg">Bắt đầu học</x-import>` = `<Button size="lg">Bắt đầu học</Button>`. Thuộc tính kebab-case → props camelCase (`show-labels` → `showLabels`, `han-viet` → `hanViet`).
- `{{tên}}` lấy giá trị từ `renderVals()` ở cuối file (mảng `forYou`, `diffs`, `collocations`, các số `one`, `five`…).
- `<sc-for list="{{diffs}}" as="item">` = `diffs.map(item => …)`.
- Style inline là giá trị thật đã chốt; lớp CSS trong `<helmet><style>` là phần responsive và animation.
- `ds/naniehsk/...` trong file → tương ứng `ds/...` và `assets/...` trong gói này. Nền hero `/_blob/2186c305…` = `assets/hero/village-city.jpg`.

## Cấu trúc trang (theo thứ tự)

1. **Hero** — ảnh nền `assets/hero/village-city.*` (làng → sông, cầu → khu đô thị), tỉ lệ 2752/1536, `min-height: 720px`, `background-size: cover`.
   - Thanh menu dạng sticker (nền trắng, viền 3px `--cherry`, bo 12px, `box-shadow: var(--lip-sticker)`), nằm đè lên ảnh: logo · Phương pháp · Học thử · Khác biệt · nút `secondary sm` "Đăng nhập" · nút `sm` "Bắt đầu học".
   - Khung giới thiệu (cùng kiểu sticker), `left: max(32px, 50% - 640px)`, `top: 150px`, rộng **844px**, lưới 2 cột `minmax(0,1fr) 340px`, `align-items: end`:
     - Cột trái: nhãn `Sticker tilt` "Dành cho người Việt học tiếng Trung" (chồi lên mép trên, `rotate -4`), H1 "Nắm chắc / từng từ." (Baloo 2 800, 64px, lh .95, `--cherry`), "拿捏 HSK!!" (`--font-hanzi-display` 32px `--red`), dòng đậm "Học tiếng Trung bằng tiếng Việt, từ HSK 1 đến HSK 6." (19px 700 `--ink`), đoạn mô tả (17px `--ink-soft`), nút `lg` "Bắt đầu học" + nút `lg secondary` "Tôi đã có tài khoản".
     - Cột phải: Nanie (`assets/mascot/nanie-mascot-transparent`) rộng 340px; trên đầu là `Sticker bubble` (`rotate -3`) gồm "拿捏HSK，跟上时代" (hanzi-display 24px) và "Nắm chắc HSK, nắm chắc cơ hội" (14px 600), lệch phải 70px, đè lên đầu nhân vật 14px.
2. **NanieHSK dành cho bạn nếu…** — nền `--cream`, viền trên 3px `--cherry`; lưới 2 cột, 4 dòng có dấu tích tròn đỏ (xem `forYou`).
3. **5 con dấu cho mỗi từ** (`#phuong-phap`) — nền trắng; trái: tiêu đề 52px + đoạn + `StampRow size="lg" showLabels earned={5 dấu}`; phải: `WordCard` 约束 / yuēshù / ước thúc / "ràng buộc, kiềm chế", `level=5`, `earned=['recognize','listen','root']`, `collocations` như trong file.
4. **Thử ngay một câu** (`#hoc-thu`) — nền `--sunken`; trái: tiêu đề + đoạn + `HanziBlock` 采取 / cǎiqǔ / thải thủ (`size="word"`); phải: 4 `ChoiceTile` (đáp án 2 "áp dụng, thực hiện" ở `state="correct"`) + `FeedbackBanner kind="correct"` "Được thêm dấu 认 Nhận."
5. **Khác gì các app học tiếng Trung khác?** (`#khac-biet`) — nền `assets/backgrounds/village-lineart` (`100% auto`, neo đáy, chừa 300px đáy); lưới 2×2 `Card variant="sticker" padding={24}`, mỗi thẻ có `Illustration` (dinh/chua/nui/song, 76px) + tiêu đề 24px + đoạn (xem `diffs`). Dưới cùng: "Bài học đầu tiên đang chờ bạn", "Bắt đầu hôm nay, lấy con dấu đầu tiên cho từ đầu tiên.", nút `lg` "Bắt đầu với HSK 1".
6. **Footer** — viền trên 3px `--cherry`, "拿捏 HSK · Nắm chắc từng từ" (Baloo 2 800 18px `--cherry`).

Toàn bộ câu chữ: lấy nguyên văn trong `design/landing-desktop.dc.html` (không viết lại).

## Hiệu ứng mở trang (desktop)

| Thời điểm | Việc |
|---|---|
| 0 → 3.6s | Nền hero: `nanie-pan` (`cubic-bezier(.65,0,.35,1)`): phóng 165%, lia từ làng (0% 62%) sang phố (100% 58%) đến 55%, rồi lùi về toàn cảnh `100% auto, 50% 50%`. |
| 3.3s | Menu trượt xuống (`nanie-in-d`, .5s `--ease-out`). |
| 3.6s | Khung giới thiệu trượt từ trái (`nanie-in-l`, .6s). |
| 4.0s | Nanie bật ra (`nanie-pop`, .5s `--ease-bounce`), từ 4.6s nhún nhẹ liên tục (`nanie-float` 3.2s). |
| 4.4s | Bóng chat bật ra (`nanie-pop`). |

Keyframes nằm trong `<helmet>` của file thiết kế và `ds/components/bundle.css`. **Bắt buộc** tôn trọng `prefers-reduced-motion: reduce` (bundle.css đã tắt mọi animation; trạng thái cuối phải là trạng thái mặc định, dùng `animation-fill-mode: both`). Nên chỉ chạy đoạn lia máy một lần mỗi phiên (lưu cờ vào `sessionStorage`).

## Responsive (≤ 760px)

- Hero thành dải ảnh `100% auto` nằm dưới menu (`padding-top: calc(56.2vw + 150px)`), **không** lia máy; ẩn link chữ trên menu.
- Khung giới thiệu về luồng thường (`position: static; margin: 16px`), lưới 1 cột; Nanie 170px lên đầu khung, bóng chat ngay trên đầu.
- H1 52px, tiêu đề mục 36px; mọi lưới 2 cột về 1 cột; thẻ "Khác gì" xếp hình trên chữ dưới; nền lineart `200% auto`.
- Vùng 761–1380px: kiểm tra lại khung giới thiệu 844px không tràn (gợi ý: `width: min(844px, 100% - 64px)` và cột Nanie co về 260px dưới 1100px).

## Ghép vào hsk-harmony-hub

1. Chép `ds/components/src/**` vào `src/components/nanie/` (hoặc tạo package nội bộ); chép `ds/tokens.css` và phần `@import`/keyframes của `ds/components/bundle.css` vào CSS toàn cục; chép `fonts/` và `assets/` vào `public/`.
2. Dựng `src/pages/Landing.tsx` (hoặc route `/`) từ các phần trên, dùng component thật — **không** vẽ lại Button/Card/Sticker bằng markup riêng.
3. Ảnh: dùng `<picture>`/`srcset` với `village-city-960/1600/2752.webp`, `preload` ảnh hero 1600; ảnh dưới màn hình đầu `loading="lazy"`; mascot/logo dùng `.webp`.
4. Gắn link thật cho các nút ("Bắt đầu học", "Đăng nhập", "Tôi đã có tài khoản", "Bắt đầu với HSK 1") theo route đăng ký/đăng nhập hiện có.

## Kiểm định trước khi merge

- **Truy cập:** `lang="vi"`; khối chữ Trung có `lang="zh-CN"`; hero ảnh có `aria-label` mô tả; nút/link thật, focus ring 3px `--cherry`; tương phản theo ghi chú token (lưu ý: chữ cherry trên nhãn hồng chỉ 3.33:1).
- **SEO:** `<title>` + meta description tiếng Việt, một H1 duy nhất, Open Graph dùng ảnh hero 1600; canonical `https://naniehsk.com/`; `sitemap.xml`, `robots.txt`.
- **Bảo mật:** không nhúng script ngoài ngoài font (jsDelivr `lxgw-wenkai-webfont@1.7.0`, Google Fonts); đặt CSP tương ứng; không dùng `dangerouslySetInnerHTML` cho câu chữ.
- **Hiệu năng:** LCP là ảnh hero → preload + webp; tránh layout shift bằng `aspect-ratio`.
- Chụp màn hình 390px và 1440px, so với canvas.

## Tài nguyên khác

- Asset thành phố (sticker tháp, sông-cầu, công viên, hàng cây, tàu) và các phương án ảnh nền: `docs/design/assets/city/` trong repo (xem README ở đó).
- Design System đầy đủ: https://claude.ai/artifact/YE8Sq9szBS3eQtSc7vHiic
