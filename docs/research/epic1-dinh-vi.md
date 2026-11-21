# Epic 1: Nghiên cứu & định vị (bản nháp 1, 2026-11-21)

## 1.1 Tính năng hiện có (đọc từ source)

| Nhóm | Tính năng | Route / file |
|---|---|---|
| Học theo giáo trình | Ngữ pháp HSK 1–6 | `/grammar`, `/hsk/:level` |
| | Từ vựng HSK 1–6 | `/vocabulary/:level` |
| | Bảng pinyin + phát âm | `/pinyin` |
| | Hoạt hình thứ tự nét | `HanziStrokeAnimation` |
| Luyện kỹ năng | Hội thoại theo cấp, karaoke, AI chấm phát âm | `/conversations` |
| | Chép chính tả video YouTube (đã có 10 đề HSK6) | `/dictation` |
| | Thi thử HSK (10 đề, HSK6 có audio) | `/mock-exams` |
| Ôn tập | Sổ tay từ | `/saved-words` |
| | Flashcard SRS | `/flashcards` |
| Đọc & văn hóa | Tin tức Trung Quốc | `/news` |
| | Bản đồ Khám phá Trung Quốc (34 tỉnh, bài đọc) | `/explore-china` |
| Công cụ xuyên suốt | Bôi đen để tra từ / lưu từ | `SelectionPopover` |
| | MCP server cho trợ lý AI | `src/lib/mcp` |
| Đang nghiên cứu | Ghép từ: chữ → nhóm nghĩa → từ ghép (Sankey chữ 束) | artifact |
| Ý tưởng mới | Du lịch nhập vai trên bản đồ | (chưa có) |

## 1.2 Chỗ trùng lặp

1. **Ba nơi cho "từ của tôi"**: Từ vựng, Sổ tay từ, Flashcard. Người học phải tự hiểu khác biệt. Đề xuất gộp: "Từ của tôi" = sổ tay + ôn SRS trong cùng một màn.
2. **Hội thoại vs Du lịch nhập vai**: cùng là luyện hội thoại có nhân vật. Nếu làm riêng sẽ thành 2 hệ thống dữ liệu. Đề xuất: Du lịch nhập vai là một "chế độ" của Hội thoại, dùng chung kiểu dữ liệu và trình phát.
3. **Thi thử HSK6 vs Dictation HSK**: cùng nội dung đề nghe HSK6. Đề xuất: liên kết hai chiều (làm đề xong → chép chính tả lại phần nghe).
4. **Tin tức vs bài đọc trong Khám phá TQ**: cùng là đọc hiểu có tra từ. Có thể dùng chung một khung "bài đọc".
5. **`/grammar` và `/hsk/:level`**: hai đường vào cùng nội dung ngữ pháp.

## 1.3 Thị trường: tính năng nào đã có, tính năng nào hiếm

| Tính năng | Đã có trên thị trường? | Mức khác biệt |
|---|---|---|
| Lộ trình HSK, ngữ pháp, từ vựng, flashcard | Rất phổ biến: HelloChinese, SuperChinese, Hanzii | Thấp |
| Thi thử HSK | Phổ biến (HanziiGo có mock test) | Thấp |
| Chép chính tả từ video | **Đã có**: HanziiGo (của Hanzii, Việt Nam) có "video dictation"; Baolingo, Chinese Dictation có dictation | Thấp–trung bình |
| AI nhập vai tình huống du lịch | **Đã có**: Talk Chinese, Speak Chinese, ChinaTravel·Learn | Trung bình |
| Bản đồ + nhập vai | GoSpeak có bản đồ, nhưng theo vị trí người dùng, không phải địa danh Trung Quốc; chưa thấy app tiếng Trung nào làm bản đồ địa danh + cảnh nhập vai | **Cao** (nhưng nội dung tốn kém) |
| Họ từ của một chữ (từ ghép chứa chữ đó) | Có dạng danh sách: iHanzim (thanh trượt theo tần suất), YellowBridge, Ninchanese | Trung bình |
| Ghép từ theo **nhóm nghĩa + Hán Việt + tần suất** cho người Việt | **Chưa thấy app nào** | **Cao** |

Bối cảnh Việt Nam:
- Một báo nêu Việt Nam có hơn 146.000 lượt thi HSK năm 2025, đông nhất thế giới (số liệu chưa đầy đủ, một nguồn).
- Tin tuyển dụng yêu cầu tiếng Trung năm 2025 tăng khoảng 49% (JobOKO, qua báo chí).
- **HSK 3.0 (9 cấp) sắp thay HSK 2.0 (6 cấp)** mà app đang dùng; các nguồn ghi mốc khác nhau (tháng 7/2026 hoặc 13/12/2026). Cần kiểm tra lại với nguồn chính thức vì ảnh hưởng toàn bộ nội dung.
- Nghiên cứu về người Việt học HSK cho thấy âm Hán Việt giúp đoán nghĩa từ, nhưng cũng gây chuyển di sai (từ giống âm khác nghĩa).

## 1.4 Người dùng mục tiêu (đề xuất)

- **Chính:** người Việt 18–30 tuổi ôn HSK 3–6 (sinh viên ngành tiếng Trung, người đi làm cần chứng chỉ). Đã qua giai đoạn nhập môn, đang vướng ở khối lượng từ vựng lớn.
- **Phụ:** người mới học muốn tận dụng Hán Việt để học nhanh hơn.

## 1.5 Đề xuất flagship

**Ghép từ dựa trên Hán Việt** ("hiểu một chữ, mở ra cả họ từ"):
- Chưa có đối thủ làm đúng kiểu này cho người Việt, và có cơ sở nghiên cứu về lợi thế Hán Việt.
- Đánh trúng nỗi đau của người ôn HSK 3–6: quá nhiều từ ghép.
- Nội dung sinh từ dữ liệu (jieba, wordfreq, CC-CEDICT, phân loại tự động), nên mở rộng ra hàng nghìn chữ với chi phí thấp.
- Hiện có thể gắn vào mọi nơi đã có tra từ (popover, từ vựng, dictation).

**Du lịch nhập vai trên bản đồ**: làm tính năng "wow" thứ hai, dùng để marketing và tạo động lực. Khác biệt cao nhưng mỗi cảnh cần kịch bản, hình ảnh, audio, nên khó mở rộng nhanh. Nên làm 1–2 thành phố mẫu trước.

**Dictation**: giữ làm công cụ luyện nghe hằng ngày; không nên làm flagship vì Hanzii/HanziiGo đã có.

## 1.6 Tên app (brainstorm, chưa kiểm tra trùng)

Hướng "gốc chữ / Hán Việt":
- **Gốc Chữ**: dễ nhớ, nói đúng flagship.
- **Hán Lộ** (漢路, con đường chữ Hán).
- **HanRoot**: tên quốc tế, dễ làm domain.
- **Chữ Mở Chữ**.

Hướng "du lịch / khám phá":
- **Du Hán** (游汉): vừa "du lịch", vừa "du ngoạn chữ Hán".
- **Trung Du**.

Bước sau: kiểm tra trùng tên trên App Store / Google Play, tên miền .vn/.com, nhãn hiệu.

## Cập nhật 2026-11-21 (sau phản hồi lần 1)

### Đối thủ trực tiếp: The Mandarin Lab (themandarinlab.vn)
Web + app của người Việt, định vị rất gần HSK Hub:
- **"Thành phố 3D"**: cả thành phố chỉ nói tiếng Trung, đi tàu, gọi món, mua đồ, nói với nhân vật bằng micro. Chơi miễn phí trên web.
- **"Bảng tuần hoàn bộ thủ"**: ghép 2–3 bộ thủ thành chữ (女 + 子 → 好). Đây là ghép ở mức **bộ thủ → chữ**; HSK Hub định làm ghép ở mức **chữ → từ ghép + Hán Việt**, nên vẫn khác lớp, nhưng người dùng dễ thấy giống.
- Lộ trình theo **HSK 3.0** (7 cấp, 11.000 từ), danh hiệu khoa bảng (Đồng Sinh → Trạng Nguyên), từ vựng 7 bước + ôn giãn cách, hội thoại đóng vai, chấm phát âm từng chữ, trợ lý AI "Tiểu Bao", giáo viên giao bài.
- Gói Pro từ 58.000đ/tháng; app iOS, Android sắp ra.

Hệ quả: Du lịch nhập vai không còn là "chưa ai làm" ở Việt Nam. Muốn khác biệt phải dựa vào phong cách (pixel/2D nhẹ, chạy mượt trên máy tính) và nội dung gắn địa danh thật, chứ không chỉ "có thành phố để nói chuyện".

### Tin tức: còn chạy một phần
Test trực tiếp edge function `chinese-news` ngày 2026-11-21:
- Chạy: weibo, zhihu, toutiao, thepaper, juejin, ithome (20–30 tin mỗi nguồn).
- baidu: quá 100 giây không phản hồi.
- cls: nguồn gốc trả 404, app đang hiện tin cũ lưu từ 26/05/2026.
- `article-content` (đọc toàn văn): lấy được chữ nhưng lẫn menu/thanh điều hướng của trang gốc, không có tiêu đề. Trải nghiệm đọc kém.
- Đây là danh sách "hot search" mạng xã hội/tin công nghệ, không phân cấp độ khó, nên khó dùng cho người học HSK 3–4.

### Ghép từ có tạo thói quen lâu dài không?
Rủi ro là có thật: một trang "khám phá họ từ" thường được mở vài lần cho vui rồi bỏ. Người học đã quen tra Hanzii/Pleco; một tính năng tra cứu mới khó thay thói quen đó.

Hướng xử lý: **không làm Ghép từ thành một trang riêng, mà biến nó thành lõi của hệ thống từ vựng** ("Từ của tôi" vừa quyết định gộp):
1. **Bám vào thói quen tra từ có sẵn**: mỗi lần tra một từ (bôi đen ở bất kỳ đâu, ô tìm kiếm), kết quả hiện kèm họ từ của từng chữ. Không bắt người dùng đổi thói quen, chỉ làm lượt tra có giá trị hơn từ điển.
2. **Từ tra → tự vào "Từ của tôi" → ôn SRS** theo họ chữ: ôn một chữ là ôn cả các từ ghép đã gặp của chữ đó.
3. **Vòng lặp hằng ngày "đoán nghĩa từ Hán Việt"**: mỗi ngày vài từ ghép mới thuộc các chữ đã biết, đoán nghĩa trước khi xem. Có cảnh báo riêng cho từ "bẫy" (giống âm Hán Việt nhưng khác nghĩa). Kỹ năng này đo được và tiến bộ theo thời gian.
4. **Tài sản tích lũy**: "Cây chữ" cá nhân, mỗi chữ là một nút, từ đã biết sáng lên; hiển thị độ phủ, ví dụ "180 chữ gốc của bạn mở được 62% từ HSK 4". Đây là lý do quay lại lâu dài.
5. **Mọi nội dung đổ về đây**: từ gặp trong hội thoại nhập vai, dictation, đề thi đều đi qua cùng một lớp Ghép từ.

Như vậy flagship đúng hơn là **"hệ thống từ vựng theo gốc chữ Hán Việt"**: tra từ, sổ từ, ôn tập, đoán nghĩa. Ghép từ (Sankey) là cách hiển thị của hệ thống đó. Bản đồ nhập vai là nơi người học gặp từ trong ngữ cảnh.

## Cập nhật lần 2: định vị "nắm vững từ vựng"

Chủ dự án muốn định vị: **công cụ nắm vững mọi từ vựng theo phương pháp mới**. Các tính năng (tin tức, hội thoại, dictation, ghép từ…) là các cách để nắm vững từ.

### Đối thủ trong mảng từ vựng
- **Mochi Chinese** (Mochidemy, Việt Nam): flashcard theo HSK 1–6, nhắc ôn vào "thời điểm vàng". Mạnh ở ghi nhớ, nhưng một từ chỉ có một kiểu "nhớ / quên".
- **The Mandarin Lab**: mỗi từ đi qua "7 bước học" + ôn giãn cách, nằm trong khóa học có sẵn.
- **Migaku, LingQ** (quốc tế): học từ trong nội dung thật (YouTube, báo), đếm "số từ đã biết", gợi ý câu chỉ có 1 từ lạ. Nhưng "biết" chỉ là bật/tắt, và không có tiếng Việt.

Khoảng trống: chưa ai đo **mức độ nắm vững một từ theo nhiều mặt** rồi dùng nội dung thật để lấp từng mặt còn thiếu, cho người Việt.

### Cơ sở phương pháp
Theo Paul Nation, "biết một từ" gồm nhiều mặt: hình thức (nghe, viết, cấu tạo), nghĩa, cách dùng; chia ra hiểu (nghe, đọc) và dùng (nói, viết). Học qua cặp từ–nghĩa (flashcard) chỉ tạo liên kết ban đầu "mong manh", cần củng cố bằng ngữ cảnh như đọc. Nguồn: Cambridge, "What does it mean to know a word?"; Schmitt (Nottingham).

### Đề xuất phương pháp: "5 con dấu" cho mỗi từ
Mỗi từ có một thẻ với 5 ô. Từ chỉ được tính là **nắm vững** khi đủ 5 ô, mỗi ô do một tính năng đóng dấu:

| Con dấu | Nghĩa | Tính năng đóng dấu |
|---|---|---|
| 认 Nhận | Đọc thấy là hiểu, trong ngữ cảnh | Tin tức / bài đọc, câu trong hội thoại |
| 听 Nghe | Nghe ra và viết đúng chữ | Dictation |
| 说 Nói | Dùng được khi nói, phát âm đạt | Hội thoại nhập vai trên bản đồ, chấm phát âm |
| 拆 Hiểu gốc | Hiểu cấu tạo qua Hán Việt, đoán được từ cùng họ | Ghép từ |
| 记 Nhớ lâu | Vẫn nhớ sau nhiều ngày | Ôn tập giãn cách |

Vòng lặp hằng ngày:
1. Hệ thống chọn các từ đang thiếu dấu.
2. Gợi ý đúng nội dung để lấp dấu đó: từ 约束 thiếu dấu Nghe → mở câu dictation có 约束; thiếu dấu Nói → mở cảnh hội thoại có 约束.
3. Mỗi từ tra hoặc gặp ở bất kỳ đâu đều vào "Từ của tôi" với 0–5 dấu.

Vì sao hấp dẫn và duy trì được:
- Có mục tiêu rõ, đo được: "1.240 từ HSK 4, đã nắm vững 312, còn 87 từ thiếu dấu Nghe".
- Mọi tính năng đều có lý do tồn tại, không còn là các trang rời.
- Không cạnh tranh trực diện với từ điển hay flashcard: tra từ hay ôn từ đều chỉ là một con dấu.

### Gắn với đồ họa và bản đồ
Ẩn dụ **"hộ chiếu từ vựng"**: người học "du lịch" qua các thành phố trên bản đồ pixel, mỗi từ là một trang hộ chiếu, mỗi kỹ năng là một con dấu. Ẩn dụ này buộc đồ họa, bản đồ nhập vai và phương pháp vào cùng một câu chuyện.

### Tên theo hướng này (chưa kiểm tra trùng)
- **Vạn Từ** (万词): "nắm mọi từ vựng".
- **Thông Từ** (通词): thông thạo từ.
- **Hộ Chiếu Hán Ngữ** / **HanPass**: theo ẩn dụ hộ chiếu, đóng dấu.
- **Ấn Từ** (印词): con dấu từ.

## Cập nhật lần 3: cụm kết hợp song ngữ (搭配)

Yêu cầu: hiển thị các cụm hay đi cùng nhau, ví dụ 受到约束 (bị ràng buộc), 遵守规则 (tuân thủ quy tắc), 提高水平 (nâng cao trình độ). Chỉ cần dữ liệu, không chấm người dùng dùng đúng hay sai.

### Cách làm (chạy một lần, offline)
1. **Kho văn bản miễn phí**: Wikipedia tiếng Trung, phụ đề, báo; thêm câu có sẵn trong app (hội thoại, đề HSK, dictation).
2. **Phân tích cú pháp** bằng thư viện mã nguồn mở (HanLP, LTP hoặc spaCy tiếng Trung) để lấy các cặp có quan hệ ngữ pháp, không chỉ đứng cạnh nhau:
   - động từ + tân ngữ: 遵守 + 规则, 提高 + 水平
   - 受到/得到/进行 + danh động từ: 受到 + 约束
   - tính từ + danh từ: 严格 + 规则
   - lượng từ + danh từ, động từ + bổ ngữ
3. **Chấm điểm "hay đi cùng"**: tần suất + độ liên kết (logDice/PMI), lọc cặp quá hiếm hoặc quá chung chung.
4. **Lọc theo cấp HSK**: ưu tiên cặp mà cả hai từ đều thuộc cấp người học (hoặc cao hơn 1 cấp).
5. **Song ngữ**: dịch cả cụm (không dịch từng từ) bằng Claude Haiku, kèm âm Hán Việt tự động. Nhiều cụm đọc Hán Việt ra luôn nghĩa (遵守规则 = tuân thủ quy tắc); đánh dấu những cụm này vì là điểm mạnh riêng cho người Việt.
6. **Câu ví dụ ngắn** lấy từ kho văn bản, chọn câu dễ.
7. **Lưu file tĩnh** theo từ (JSON), tải khi mở thẻ từ.

**Làm rõ yêu cầu (chủ dự án):** trọng tâm là **cặp động từ + tân ngữ dùng nhiều nhất**, tính theo tỉ lệ. Ví dụ với 采取: trong tất cả lần 采取 có tân ngữ, bao nhiêu % là 措施, bao nhiêu % là 方法, 行动… Cách tính:

- Đếm mọi cặp (động từ, tân ngữ) trong kho văn bản đã phân tích cú pháp.
- Tỉ lệ = số lần (采取, 措施) ÷ tổng số lần 采取 có tân ngữ.
- Gộp phần đuôi nhỏ vào "khác" như artifact Sankey hiện tại.
- Chiều ngược lại: với một danh từ, động từ nào hay đi với nó (措施 ← 采取, 制定, 落实…).

Hiển thị bằng chính kiểu Sankey đã có: động từ → các tân ngữ, độ dày = tỉ lệ. Dữ liệu chỉ để xem, không chấm người dùng.

Trên thẻ từ hiển thị mục "Hay đi với": 约束 → 受到约束 · 遵守约束 · 约束力. Đây đúng là mặt "kết hợp từ" (collocation) trong khung của Paul Nation.

### Chi phí
| Khoản | Ước tính |
|---|---|
| Kho văn bản, thư viện phân tích | Miễn phí (mã nguồn mở / giấy phép mở) |
| Chạy phân tích | Máy cá nhân, vài giờ, một lần |
| Dịch ~30.000 cụm bằng Claude Haiku 5.5 ($0,10 / $0,50 mỗi triệu token vào/ra, Batch API giảm 50%) | Khoảng dưới 1 USD; thêm câu ví dụ thì vài USD |
| Lưu trữ | Vài MB file tĩnh trên Vercel, không tốn thêm |
| Chi phí khi người dùng dùng | 0: không gọi AI, không chấm điểm, không cần Supabase |

Chi phí thật nằm ở công làm pipeline và kiểm tra tay các cụm phổ biến nhất.

Lưu ý giấy phép: dữ liệu rút ra từ Wikipedia và CC-CEDICT theo CC BY-SA, cần ghi nguồn và giữ cùng giấy phép cho phần dữ liệu đó.

## Nguồn
- The Mandarin Lab: https://www.themandarinlab.vn/
- Bảng giá Claude: theo tài liệu Claude API (bản lưu 2026-11-03)
- Trích cặp động từ–tân ngữ bằng phân tích cú pháp: https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7689412
- Ngân hàng collocation tiếng Trung: https://preview.aclanthology.org/fix_video/W07-1511.pdf
- zhTenTen / word sketch (Sketch Engine, trả phí): https://www.sketchengine.eu/zhtenten-chinese-corpus/
- Mochi Chinese: https://apps.apple.com/us/app/id6476804874
- Migaku: https://migaku.com/learn-chinese
- LingQ known words: https://www.lingq.com/en/forum/open-forum/how-exactly-does-the-known-wor/
- Nation, word knowledge: https://www.cambridge.org/highereducation/books/vocabulary-in-language-teaching/1C01668DA6F51F9CC8192A70F21FE2EB/what-does-it-mean-to-know-a-word/BE821971CC3F27050C42C8C2281143AC
- Schmitt: https://nottingham-repository.worktribe.com/OutputFile/738915
- HelloChinese vs SuperChinese: https://www.lingoace.com/guides/compare/hellochinese-vs-superchinese/
- Hanzii: https://hanzii.net/other/introduction
- HanziiGo (App Store): https://apps.apple.com/mk/app/id6780963930
- Talk Chinese: https://apps.apple.com/us/app/id6756775706
- GoSpeak: https://apps.apple.com/ug/app/gospeak-ai-language-learning/id6745502478
- ChinaTravel·Learn / Speak Chinese: https://apps.apple.com/ca/app/id6468914724
- iHanzim: https://apps.apple.com/gb/app/ihanzim/id553311934
- YellowBridge: https://www.yellowbridge.com/chinese/chinese-dictionary-intro.php
- Baolingo: https://apps.apple.com/app/id6762506053
- Chinese Dictation: https://apps.apple.com/app/id6748252116
- Số lượt thi HSK, HSK 3.0: https://tienphong.vn/hsk-30-ap-dung-tu-1312-nguoi-moi-hoc-tieng-trung-nen-bat-dau-the-nao-post1891793.tpo , https://prepedu.com/vi/blog/chung-chi-hsk-la-gi
- Hán Việt và HSK1: https://files02.duytan.edu.vn/svruploads/dtu-duytan/upload/file/639192112776707450-17(76).-Hiện-tượng-chuyển-di-ngữ-nghĩa-trong-từ-vựng-HSK1-(phiên-bản-3.0)-của-sinh-viên-Việt-Nam-dưới-ảnh-hưởng-của-từ-Hán-Việt.pdf
