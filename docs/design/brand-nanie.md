# NanieHSK: thương hiệu và đề xuất design system (bản nháp 1, 2026-11-21)

## Định vị
- **Tên:** NanieHSK. "Nanie" đọc từ 拿捏 (ná niē): tiếng lóng mạng Trung Quốc, nghĩa là nắm chắc, làm chủ hoàn toàn.
- **Lời hứa:** nắm chắc từ vựng HSK. Mỗi tính năng là một cách để "拿捏" từ.
- **Slogan gợi ý:** "拿捏 HSK · Nắm chắc từng từ" hoặc "Học từ nào, nắm chắc từ đó".
- **Logo:** bàn tay làm động tác "nhón" + "HSK!!" + 拿捏, phong cách sticker hoạt hình.

## Phong cách chủ đạo: "Sticker pop"
Rút từ logo:
- Viền nâu mực dày, bo tròn lớn, khối màu phẳng, một vệt bóng nhẹ.
- Nền kem ấm thay vì trắng lạnh.
- Vui, có năng lượng ("!!", tia lấp lánh), nhưng phần học vẫn sạch, dễ đọc lâu.
- Con dấu đỏ (印章) là hình ảnh xuyên suốt: hợp màu logo và khớp phương pháp "5 con dấu" mỗi từ.

Quy tắc giữ cân bằng: **trang trí ở khung ngoài, nội dung học thì yên tĩnh.** Viền dày, sticker, lấp lánh dùng cho header, thẻ, nút, phần thưởng. Khối chữ Hán, câu ví dụ, bài nghe dùng nền phẳng, chữ lớn, không hiệu ứng.

### Đồ họa bản đồ nhập vai
Logo là hoạt hình mềm, có bóng, viền nâu. Pixel art (vuông, cứng) sẽ lệch với logo. Đề xuất: **minh họa 2D phẳng kiểu sticker**, viền nâu, cùng bảng màu; vẫn nhẹ, chạy mượt trên máy tính. Nếu vẫn muốn pixel, nên dùng pixel art bo mềm, cùng bảng màu và viền tối để không lệch tông.

## Bảng màu (token)

Màu gốc lấy từ logo: đỏ #FF3838, nâu mực #7A0E05, kem #FFF1E3, hồng #FC9496, vàng #FDDA4C.

### Sáng
| Token | Giá trị | Dùng cho | Tương phản |
|---|---|---|---|
| `--brand` | #FF3838 | Logo, mảng màu lớn, tiêu đề cỡ lớn | 3,57:1 trên trắng: **không dùng cho chữ nhỏ** |
| `--primary` | #D41A24 | Nút chính, link, chữ nhấn | 5,29:1 với trắng (đạt AA) |
| `--ink` | #3A1410 | Chữ chính | 15,3:1 trên nền kem |
| `--ink-muted` | #6B4A44 | Chữ phụ | 7,3:1 trên nền kem |
| `--outline` | #7A0E05 | Viền sticker, viền thẻ | 10,4:1 trên nền kem |
| `--bg` | #FFF6EC | Nền trang | |
| `--surface` | #FFFFFF | Thẻ, khung nội dung học | |
| `--blush` | #FC9496 | Mảng nhấn mềm, minh họa | |
| `--spark` | #FDDA4C | Phần thưởng, streak, "mới" (chữ trên nền vàng dùng `--ink`, 11,9:1) | |

### Tối
| Token | Giá trị | Ghi chú |
|---|---|---|
| `--bg` | #1C100E | Nâu rất tối thay vì đen |
| `--surface` | #2A1815 | |
| `--ink` | #F4E6DC | 15,2:1 |
| `--ink-muted` | #B89A90 | 7,1:1 |
| `--primary` | #FF5A55 | 6,1:1 trên nền tối |
| `--spark` | #FDDA4C | 13,6:1 |

### Màu ngữ nghĩa cho học tập
Thương hiệu đã là màu đỏ, nên **"sai" không được dùng cùng màu đỏ thương hiệu**, nếu không người học sẽ thấy cả app như đang báo lỗi.
- Đúng: xanh lá (ví dụ #1F9D55) + biểu tượng ✓.
- Sai: cam đậm hoặc đỏ mận khác hẳn đỏ thương hiệu, luôn kèm biểu tượng ✗ và chữ, không chỉ dựa vào màu.
- Gần đúng / sai thanh điệu: vàng `--spark` + chữ `--ink`.
- Màu cấp HSK: 6 (hoặc 9 với HSK 3.0) màu phân biệt được, dùng cho huy hiệu cấp.

## Chữ
| Vai trò | Đề xuất | Ghi chú |
|---|---|---|
| Tiêu đề, logo chữ | Font tròn, đậm (ví dụ Baloo 2) | Khớp chữ bong bóng của logo |
| Chữ thường tiếng Việt | Be Vietnam Pro | Thiết kế cho tiếng Việt, dễ đọc lâu |
| Chữ Hán giao diện | Noto Sans SC | |
| Chữ Hán để học (cỡ lớn) | LXGW WenKai (霞鹜文楷) hoặc Noto Serif SC | Nét rõ, gần chữ viết tay, dễ nhìn cấu tạo |
| Pinyin | Cùng font chữ thường | |

Cần kiểm tra trước khi chốt: từng font có đủ dấu tiếng Việt và dấu thanh pinyin (ǎ, ǐ, ǚ, ǜ) không.

Cỡ chữ: chữ Hán học tối thiểu 24px trong câu, 48–72px khi đứng riêng; chữ thường 16px; dòng 1.6.

## Hình khối
- Bo góc: 12px (nút, ô nhập), 20px (thẻ), 999px (huy hiệu, chip).
- Viền: 2px `--outline` cho thẻ kiểu sticker; 1px viền nhạt cho khối nội dung học.
- Đổ bóng "sticker": bóng cứng lệch xuống, ví dụ `0 4px 0 rgb(122 14 5 / .18)`, thay cho bóng mờ.
- Chuyển động: nảy nhẹ khi nhận dấu, lấp lánh khi đủ 5 dấu; tắt khi người dùng chọn giảm chuyển động.

## Thành phần riêng cho app học
1. **Thẻ từ** có hàng 5 con dấu (认 听 说 拆 记): dấu đỏ khi đạt, viền rỗng khi chưa.
2. **Khối Hán–pinyin–nghĩa** dùng chung mọi nơi (hội thoại, dictation, tin tức).
3. **Bong bóng hội thoại** theo nhân vật cho bản đồ nhập vai.
4. **Phản hồi đúng/sai** theo màu ngữ nghĩa ở trên.
5. **Huy hiệu cấp HSK**, thanh tiến độ, bộ đếm streak.
6. **Sankey họ từ / cặp động–tân** theo cùng bảng màu.
