# Roadmap NanieHSK (bản làm việc)

Bảng theo dõi trực quan: artifact "NanieHSK Roadmap" (đồng bộ với file này).
Cách dùng: làm lần lượt từng epic. Khi chủ dự án báo "xong", đánh dấu và chuyển epic kế.
Trạng thái: `[ ]` chưa làm · `[~]` đang làm · `[x]` xong

## Epic 1. Nghiên cứu & định vị sản phẩm  `[~]`
Báo cáo: `docs/research/epic1-dinh-vi.md`
- [x] 1.1 Kiểm kê tính năng hiện có trong source code
- [x] 1.2 Tìm chỗ trùng lặp / chồng chéo giữa các tính năng
- [x] 1.3 Nghiên cứu đối thủ: tính năng nào đã có trên thị trường, tính năng nào hiếm
- [x] 1.4 Người dùng mục tiêu: người Việt 18–30 ôn HSK 3–6, ngợp vì khối lượng từ
- [x] 1.5 Định vị: "nắm chắc từ vựng HSK" (拿捏). Mọi tính năng là một cách nắm từ
- [x] 1.6 Tên: **NanieHSK** (拿捏). Logo + màu chủ đạo đỏ/nâu mực/kem/vàng đã chốt; đã thay logo, favicon, tên trong app
- [ ] 1.6b Kiểm tra trùng tên trên App Store/CH Play, tên miền, nhãn hiệu
- [~] 1.7 Chốt định hướng: giữ / gộp / bỏ tính năng nào, thứ tự ưu tiên
  - [x] Gộp Từ vựng + Sổ tay từ + Flashcard vào một chỗ ("Từ của tôi" có ôn tập)
  - [x] Gộp Hội thoại cũ vào Du lịch nhập vai trên bản đồ (bản đồ = nơi luyện hội thoại). Tham khảo themandarinlab.vn, nhưng dùng pixel art / đồ họa 2D nhẹ thay vì 3D; đồ họa thống nhất với tên và định vị
  - [x] Thi thử HSK và Dictation: mục đích khác nhau, tạm giữ riêng
  - [x] Bài đọc trong bản đồ bỏ, vì bản đồ chuyển thành hội thoại
  - [~] Tin tức: đã kiểm tra (6/8 nguồn chạy, baidu treo, cls hỏng, đọc toàn văn lẫn menu, không phân cấp độ). Chờ quyết giữ/sửa/bỏ
  - [~] Phương pháp "5 con dấu" mỗi từ (认 听 说 拆 记), con dấu đỏ hợp logo. Chốt chi tiết khi làm Epic 3
  - Đối thủ gần nhất: The Mandarin Lab (thành phố 3D, ghép bộ thủ, HSK 3.0), xem báo cáo

## Epic 2. Design system cho web giáo dục  `[~]`
Tài liệu: `docs/design/brand-nanie.md` · Chuẩn thiết kế: artifact "NanieHSK Design System"
- [x] 2.1 Kiểm kê UI hiện tại (font chữ Hán cho tiếng Việt, 9 token không dùng, đỏ lỗi trùng đỏ nút, 49 màu thô, 25 chỗ chữ 9–11px…)
- [x] 2.2 Font: Baloo 2 (tiêu đề), Noto Sans (chữ thường + pinyin), Noto Serif SC (chữ Hán học). Đã kiểm tra glyph; loại Be Vietnam Pro vì thiếu dấu thanh 3
- [ ] 2.2b Chốt đồ họa bản đồ: 2D sticker (đề xuất) hay pixel
- [x] 2.3 Token màu sáng/tối (đạt AA), bóng sticker, bo góc; đặt trong `.theme-nanie`
- [x] 2.4 Component học: StampRow, WordCard, HanziBlock, FeedbackBanner, HskBadge, DialogueBubble (`src/components/learn/`)
- [x] 2.5 Trang mẫu `/design`: bỏ, vì đã lệch kiểu mới; artifact "NanieHSK Design System" là chuẩn duy nhất
- [x] 2.5c Trang chủ bản Karl (làng quê + thành phố mở màn, Nanie giới thiệu bài đầu) thay landing cũ trên `/`; landing cũ ở `/demo/cu`. Design system dạng artifact "NanieHSK Design System" (màu, chữ, component, câu chữ trang chủ để sửa)
- [x] 2.5b Trang chủ mới (landing) theo `docs/design/landing/HANDOFF.md`: `/` = landing, trang tính năng cũ chuyển sang `/hoc`; component DS ở `src/components/nanie/`, token giới hạn trong `.nanie-ds`; meta/canonical/sitemap theo naniehsk.com (đã push 7fba5e5)
- [~] 2.6 Áp dụng: đưa token lên toàn app, thay font/gradient cũ, chuyển màu thô sang token, bỏ chữ < 12px
  - [x] Token NanieHSK lên `:root`/`.dark`, font Baloo 2 + Noto Sans + LXGW WenKai, bỏ Cormorant và chữ gradient
  - [x] Nút, thẻ, ô nhập, tab dùng chung kiểu sticker (bo 12px, gờ nổi); nền mực tàu cũ thay bằng nền nét mảnh làng/thành phố
  - [x] Trang Auth làm lại (thẻ viền cherry, Nanie, nền thành phố); nền nét mảnh thành phố mới `public/landing/backgrounds/city-lineart.*`
  - [ ] Chuyển 49 màu Tailwind thô (Dictation, ConversationPractice…) sang success/error
  - [ ] Bỏ 25 chỗ chữ 9–11px; soát lại từng trang (/hoc, từ vựng, hội thoại, thi thử, tin tức)

## Epic 3. Ghép từ (word-building) đưa vào app  `[~]`  ← ĐANG LÀM
Nguồn: artifact Sankey chữ 束 (chữ → nhóm nghĩa → từ ghép, tần suất jieba/wordfreq, Hán Việt, CC-CEDICT, Jev phân loại). Đã đổi sang phong cách NanieHSK, nhãn từ ghép = chữ Hán + pinyin + %.
- [x] 3.1 Chốt trải nghiệm: **chỉ tra cứu (khám phá)**, không làm trò chơi ghép
- [x] 3.2 Pipeline dữ liệu cho nhiều chữ (ưu tiên chữ HSK 1–6), lưu dạng tĩnh (JSON chia theo chữ trên CDN Vercel, không phụ thuộc Supabase; Supabase chỉ giữ dữ liệu riêng của người dùng)
  - [x] Thử HSK 1–2: `scripts/ghep-tu/` (CC-CEDICT + wordfreq → nhóm nghĩa, nghĩa Việt bằng Claude Haiku 5.5 qua OpenRouter, 0,71 USD) → 493 chữ trong `public/ghep-tu/` (1,2 MB; tạm bỏ âm Hán Việt). Bước 2b `fix_pinyin.py`: 131 từ nhiều cách đọc được mô hình chọn pinyin theo nghĩa (0,03 USD), 13 từ tách hai dòng; trang lọc theo âm cho chữ nhiều âm
  - [x] Chạy HSK 3–6: sửa lỗi đọc file từ vựng HSK 3–4 (chữ Hán ghi dạng mã `\uXXXX` hoặc trong backtick); HSK 5–6 lấy danh sách HSK 2.0 từ complete-hsk-vocabulary (MIT) qua `HSK_EXTRA`, vì app chưa có từ vựng HSK 5–6. Tổng 2.495 chữ HSK 1–6 trong `public/ghep-tu/` (4,4 MB), bỏ 138 chữ chỉ có dưới 2 từ ghép (vd 尴, 尬, 徘). Chi phí lượt này ~2,04 USD (Haiku 5.5, gồm bước chọn pinyin 0,03 USD)
  - [x] Kiểm tra chất lượng bằng Jev (jev-latest), **chỉ để gắn cờ, không chia nhóm**: thử cho Jev chia nhóm thì kém Haiku (gom về nhóm rộng nhất). Soát 41.258 từ, khớp Haiku 86,6%, 0,44 USD. Áp dụng có duyệt: `group_fix.json` (182 từ chuyển nhóm: từ ở "khác" Jev chắc ≥ 0,9 và dòng tách pinyin bị xếp nhầm) và `word_fix.json` (~85 nghĩa: 43 nghĩa trống, nghĩa sai rõ; giữ nghĩa lóng, ghi "(lóng)"). 721 chỗ Jev bất đồng mạnh còn lại chưa xử lý
  - [ ] Khi app có từ vựng HSK 5–6 chính thức: chạy lại bước 1 và 3 (không tốn tiền) để nhãn HSK của từ khớp danh sách app
- [~] 3.3 Trang/khối Ghép từ trong app (cây + thẻ, bảng), dùng design system
  - [x] Trang `/ghep-tu`: chọn/gõ chữ, bảng từ, bấm để nghe; có trong menu Công cụ học, /hoc và sitemap
  - [x] Thử 3 kiểu (Sankey dọc, cây + thẻ, Sankey ngang), chốt **cây + thẻ**: chữ → nút lọc theo âm đọc (kèm %) → nút lọc nhóm nghĩa → thẻ mỗi nhóm (5 từ đầu, mở thêm được). Chữ nhiều âm có màn tổng quan theo âm, % của từ tính trong âm đang xem
  - [x] Bộ lọc "Chỉ hiện từ chiếm" (Tất cả / ≥ 0,5% / ≥ 1% / ≥ 2%, mặc định 0,5%) cho cả thẻ và bảng, có dòng báo số từ đang ẩn và nút hiện tất cả
- [ ] 3.4 Nối với các phần khác: popover tra từ, trang từ vựng, sổ tay từ
- [-] 3.5 Chế độ luyện tập: bỏ (3.1 chọn chỉ tra cứu)
- [ ] 3.6 Cụm kết hợp song ngữ (搭配: 受到约束, 遵守规则, 提高水平): pipeline offline phân tích cú pháp + chấm điểm + dịch Haiku + Hán Việt, hiển thị mục "Hay đi với" trên thẻ từ. Chỉ dữ liệu, không chấm người dùng

## Epic 4. Du lịch nhập vai trên bản đồ  `[ ]`
- [ ] 4.1 Kịch bản mẫu: 1 thành phố, 1–2 địa danh, nhân vật, mục tiêu học (từ/ngữ pháp theo cấp)
- [ ] 4.2 Cấu trúc dữ liệu cảnh: ảnh/minh họa, hội thoại phân nhánh, lựa chọn của người học
- [ ] 4.3 Hình ảnh cảnh (nguồn ảnh có bản quyền rõ hoặc ảnh tự tạo)
- [ ] 4.4 Màn trải nghiệm: vào cảnh, hội thoại, chọn câu trả lời, nghe/nói, chấm phát âm
- [ ] 4.5 Nối từ bản đồ: bấm tỉnh/thành → chọn địa danh → vào cảnh
- [ ] 4.6 Mở rộng nội dung cho các thành phố khác

## Epic 5. Hạ tầng & nợ kỹ thuật  `[ ]`
- [x] 5.1 Deploy các edge function còn thiếu: dictation-translate, youtube-captions đã lên Supabase hskhub (dumybqgvyiovvqqnyepa), đã gọi thử. mcp bỏ qua (không trang nào dùng)
- [ ] 5.2 Chống Supabase free bị tạm dừng (ping định kỳ hoặc nâng gói)
- [ ] 5.3 Tách bundle (dữ liệu dictation ~2MB đang nằm trong bundle chính)
- [ ] 5.4 README thật cho dự án
- [x] 5.6 Gắn tên miền naniehsk.com: DNS ở Spaceship (A @ 216.198.79.1, CNAME www), Vercel đặt naniehsk.com là chính, thêm vào Redirect URLs của Supabase
- [x] 5.5 Bỏ AI của Lovable: dictation-translate chuyển từ cổng Lovable (Gemini) sang Anthropic Claude Haiku; pinyin-translate lên claude-haiku-5-5. Secret ANTHROPIC_API_KEY đã có trên Supabase hskhub, pinyin-translate và dictation-translate đã chạy bằng Claude

## Epic 6. Chuyển hạ tầng sang Cloudflare (Workers + D1 + Better Auth)  `[ ]`
Mục tiêu: gom web, API, dữ liệu về Cloudflare, được dùng thương mại, chi phí 0–5 USD/tháng (thay cho Supabase Pro 25 USD + Vercel Pro 20 USD).
Làm theo giai đoạn, Supabase chạy song song đến khi chuyển xong. Nên làm trước khi có nhiều người dùng. Tra từ ghép (Epic 3) không phụ thuộc epic này.
- [ ] 6.1 Hạ tầng: project Workers (Hono) phát web tĩnh + API; wrangler, môi trường dev/prod; tên miền naniehsk.com trỏ sang Workers (½ ngày)
- [ ] 6.2 Schema D1: chuyển 6 migration Postgres sang SQLite (uuid → text, timestamptz → text/integer, jsonb → text) cho 5 bảng saved_words, highlights, flashcard_progress, flashcard_reviews, exam_results
- [ ] 6.3 API: chuyển 7 edge function (article-content, chinese-news, fetch-article, dictation-translate, pinyin-translate, soniox-token, youtube-captions) sang route Workers; secret ANTHROPIC/SONIOX/JINA (½–1 ngày). Rủi ro: YouTube có thể chặn IP Cloudflare
- [ ] 6.4 Đăng nhập Better Auth: email/mật khẩu, Google, email xác nhận + quên mật khẩu (Resend hoặc tương đương); viết lại Auth.tsx, AuthContext (1 ngày). Gói Workers 5 USD để băm mật khẩu không vượt giới hạn CPU
- [ ] 6.5 Lớp dữ liệu: 22 policy RLS → kiểm tra quyền phía server; viết lại savedWords.ts, examResults.ts, Flashcards, highlights (SelectionPopover, ConversationPractice) gọi API mới (1–1½ ngày)
- [ ] 6.6 Chuyển người dùng: xuất bảng + auth.users từ Supabase, nhập D1; giữ hash bcrypt (verify tùy biến), tài khoản Google nối lại theo email; kiểm thử rồi chuyển hẳn (½ ngày + test)
- [ ] 6.7 MCP: quyết định tạm bỏ hay dựng lại (OAuth qua Better Auth + MCP server trên Workers); gỡ @lovable.dev/mcp-js, @lovable.dev/cloud-auth-js
- [ ] 6.8 Dọn dẹp: gỡ client Supabase, vercel.json, Lovable preview bridge; tắt project Supabase sau khi sao lưu
