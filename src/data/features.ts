import {
  BookOpen,
  Bookmark,
  ClipboardCheck,
  Compass,
  Languages,
  Layers,
  MessageSquare,
  Network,
  Newspaper,
  PenLine,
  Type,
  type LucideIcon,
} from "lucide-react";

/** Một tính năng đã dùng được ngay trong app (dùng chung cho trang chủ và trang /hoc). */
export interface Feature {
  to: string;
  title: string;
  body: string;
  icon: LucideIcon;
  /** cần đăng nhập để dùng (vì lưu tiến độ / từ của người học) */
  needsLogin?: boolean;
}

export const FEATURES: Feature[] = [
  { to: "/grammar", title: "Ngữ pháp HSK 1–6", icon: BookOpen,
    body: "Tra toàn bộ điểm ngữ pháp theo từng cấp, có cấu trúc, giải thích và câu ví dụ." },
  { to: "/vocabulary", title: "Từ vựng theo cấp", icon: Languages,
    body: "Danh sách từ theo chuẩn HSK 3.0 (cấp 1–9), kèm pinyin, từ loại, nghĩa và ví dụ." },
  { to: "/ghep-tu", title: "Ghép từ", icon: Network,
    body: "Chọn một chữ Hán để xem chữ đó ghép thành những từ nào, theo từng nghĩa, từ nào hay gặp nhất." },
  { to: "/mock-exams", title: "Thi thử HSK", icon: ClipboardCheck,
    body: "Làm đề đủ Nghe – Đọc – Viết, bấm giờ như thi thật, xem đáp án mẫu." },
  { to: "/dictation", title: "Chép chính tả", icon: PenLine,
    body: "Nghe video tiếng Trung, chép lại từng câu rồi so đáp án. Có cả 10 đề nghe HSK 6." },
  { to: "/news", title: "Đọc tin Trung Quốc", icon: Newspaper,
    body: "Tin nóng mỗi ngày từ báo và mạng xã hội Trung Quốc. Bôi đen chữ lạ là ra nghĩa." },
  { to: "/conversations", title: "Luyện hội thoại", icon: MessageSquare,
    body: "Đọc theo hội thoại kiểu karaoke, AI chấm phát âm từng câu." },
  { to: "/flashcards", title: "Sổ từ và flashcard", icon: Layers, needsLogin: true,
    body: "Lưu từ gặp trong bài, ôn lại bằng flashcard để không quên." },
  { to: "/pinyin", title: "Bảng pinyin", icon: Type,
    body: "Bấm một âm tiết để nghe đủ bốn thanh điệu, kèm chữ Hán ví dụ." },
];

/** Menu "Công cụ học" (giống Navbar). */
export const NAV_TOOLS: { to: string; label: string; icon: LucideIcon }[] = [
  { to: "/dictation", label: "Chép chính tả", icon: PenLine },
  { to: "/news", label: "Tin tức Trung Quốc", icon: Newspaper },
  { to: "/conversations", label: "Hội thoại", icon: MessageSquare },
  { to: "/flashcards", label: "Flashcard", icon: Layers },
  { to: "/pinyin", label: "Bảng pinyin", icon: Type },
  { to: "/ghep-tu", label: "Ghép từ", icon: Network },
  { to: "/explore-china", label: "Khám phá Trung Quốc", icon: Compass },
  { to: "/saved-words", label: "Sổ từ vựng", icon: Bookmark },
];
