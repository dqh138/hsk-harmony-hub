import { GrammarPoint } from "./grammarTypes";

export const hsk1Grammar: GrammarPoint[] = [
  {
    id: "h1-01", level: 1, category: "basic-sentence",
    pattern: "是", name: "Động từ 是 (là)",
    explanation: "是 dùng để nối chủ ngữ với một danh từ hoặc cụm danh từ, nghĩa là là, tương tự động từ là trong tiếng Việt.",
    structure: "Chủ ngữ + 是 + Danh từ",
    examples: [
      { chinese: "我是学生。", pinyin: "Wǒ shì xuéshēng.", vi: "Tôi là sinh viên." },
      { chinese: "她是老师。", pinyin: "Tā shì lǎoshī.", vi: "Cô ấy là giáo viên." },
    ],
  },
  {
    id: "h1-02", level: 1, category: "negation",
    pattern: "不", name: "Phủ định với 不",
    explanation: "不 đứng trước động từ hoặc tính từ để phủ định. Không dùng 不 với 有.",
    structure: "Chủ ngữ + 不 + Động từ/Tính từ",
    examples: [
      { chinese: "我不喝咖啡。", pinyin: "Wǒ bù hē kāfēi.", vi: "Tôi không uống cà phê." },
      { chinese: "他不高兴。", pinyin: "Tā bù gāoxìng.", vi: "Anh ấy không vui." },
    ],
  },
  {
    id: "h1-03", level: 1, category: "negation",
    pattern: "没（有）", name: "Phủ định với 没(有)",
    explanation: "没(有) dùng để phủ định 有 (có) hoặc để chỉ hành động chưa xảy ra.",
    structure: "Chủ ngữ + 没(有) + Động từ/Tân ngữ",
    examples: [
      { chinese: "我没有钱。", pinyin: "Wǒ méiyǒu qián.", vi: "Tôi không có tiền." },
      { chinese: "他没去学校。", pinyin: "Tā méi qù xuéxiào.", vi: "Anh ấy không đến trường." },
    ],
  },
  {
    id: "h1-04", level: 1, category: "questions",
    pattern: "吗", name: "Câu hỏi có/không với 吗",
    explanation: "Thêm 吗 vào cuối câu trần thuật để biến câu đó thành câu hỏi có/không.",
    structure: "Câu trần thuật + 吗？",
    examples: [
      { chinese: "你是中国人吗？", pinyin: "Nǐ shì Zhōngguó rén ma?", vi: "Bạn là người Trung Quốc phải không?" },
      { chinese: "你喜欢猫吗？", pinyin: "Nǐ xǐhuan māo ma?", vi: "Bạn có thích mèo không?" },
    ],
  },
  {
    id: "h1-05", level: 1, category: "questions",
    pattern: "什么/谁/哪/哪儿", name: "Từ nghi vấn 什么/谁/哪/哪儿",
    explanation: "Từ nghi vấn giữ nguyên vị trí của phần cần trả lời trong câu, không chuyển lên đầu câu.",
    structure: "Chủ ngữ + Động từ + Từ nghi vấn？",
    examples: [
      { chinese: "你叫什么名字？", pinyin: "Nǐ jiào shénme míngzi?", vi: "Bạn tên là gì?" },
      { chinese: "谁是你的老师？", pinyin: "Shéi shì nǐ de lǎoshī?", vi: "Ai là giáo viên của bạn?" },
      { chinese: "你住在哪儿？", pinyin: "Nǐ zhù zài nǎr?", vi: "Bạn sống ở đâu?" },
    ],
  },
  {
    id: "h1-06", level: 1, category: "particles",
    pattern: "的", name: "Sở hữu với 的",
    explanation: "的 biểu thị quan hệ sở hữu, tương đương với của trong tiếng Việt.",
    structure: "Danh từ/Đại từ + 的 + Danh từ",
    examples: [
      { chinese: "这是我的书。", pinyin: "Zhè shì wǒ de shū.", vi: "Đây là sách của tôi." },
      { chinese: "妈妈的朋友很好。", pinyin: "Māma de péngyou hěn hǎo.", vi: "Bạn bè của mẹ rất tốt." },
    ],
  },
  {
    id: "h1-07", level: 1, category: "particles",
    pattern: "了", name: "Hành động đã hoàn thành với 了",
    explanation: "了 đặt sau động từ để biểu thị hành động đã hoàn thành.",
    structure: "Chủ ngữ + Động từ + 了 + Tân ngữ",
    examples: [
      { chinese: "我吃了饭。", pinyin: "Wǒ chī le fàn.", vi: "Tôi đã ăn cơm." },
      { chinese: "她买了三本书。", pinyin: "Tā mǎi le sān běn shū.", vi: "Cô ấy đã mua ba quyển sách." },
    ],
  },
  {
    id: "h1-08", level: 1, category: "adverbs",
    pattern: "很", name: "Phó từ 很 đi với tính từ",
    explanation: "很 đứng trước tính từ. Trong câu khẳng định đơn giản, 很 thường bắt buộc có mặt và không nhất thiết mang nghĩa rất.",
    structure: "Chủ ngữ + 很 + Tính từ",
    examples: [
      { chinese: "天气很好。", pinyin: "Tiānqì hěn hǎo.", vi: "Thời tiết tốt." },
      { chinese: "这个菜很好吃。", pinyin: "Zhège cài hěn hǎochī.", vi: "Món ăn này rất ngon." },
    ],
  },
  {
    id: "h1-09", level: 1, category: "measure-words",
    pattern: "量词 (个/本/杯...)", name: "Lượng từ (个/本/杯...)",
    explanation: "Tiếng Trung bắt buộc có lượng từ giữa số từ hoặc đại từ chỉ định với danh từ, giống như cái, quyển, cốc trong tiếng Việt.",
    structure: "Số từ + Lượng từ + Danh từ",
    examples: [
      { chinese: "三个人", pinyin: "sān gè rén", vi: "Ba người" },
      { chinese: "两杯茶", pinyin: "liǎng bēi chá", vi: "Hai cốc trà" },
      { chinese: "一本书", pinyin: "yī běn shū", vi: "Một quyển sách" },
    ],
  },
  {
    id: "h1-10", level: 1, category: "time",
    pattern: "时间词的位置", name: "Vị trí của từ chỉ thời gian",
    explanation: "Từ chỉ thời gian có thể đứng trước hoặc sau chủ ngữ, nhưng luôn đứng trước động từ.",
    structure: "Chủ ngữ + Thời gian + Động từ + Tân ngữ",
    examples: [
      { chinese: "我明天去北京。", pinyin: "Wǒ míngtiān qù Běijīng.", vi: "Ngày mai tôi đi Bắc Kinh." },
      { chinese: "他昨天没来。", pinyin: "Tā zuótiān méi lái.", vi: "Hôm qua anh ấy không đến." },
    ],
  },
  {
    id: "h1-11", level: 1, category: "prepositions",
    pattern: "在", name: "Địa điểm với 在",
    explanation: "在 chỉ địa điểm, nghĩa là ở, tại, trên.",
    structure: "Chủ ngữ + 在 + Địa điểm + Động từ",
    examples: [
      { chinese: "我在家吃饭。", pinyin: "Wǒ zài jiā chīfàn.", vi: "Tôi ăn cơm ở nhà." },
      { chinese: "他在学校学习。", pinyin: "Tā zài xuéxiào xuéxí.", vi: "Anh ấy học ở trường." },
    ],
  },
  {
    id: "h1-12", level: 1, category: "auxiliary-verbs",
    pattern: "想/要", name: "Muốn làm với 想/要",
    explanation: "想 (muốn, định) và 要 (muốn, sẽ) diễn tả mong muốn hoặc dự định.",
    structure: "Chủ ngữ + 想/要 + Động từ + Tân ngữ",
    examples: [
      { chinese: "我想喝水。", pinyin: "Wǒ xiǎng hē shuǐ.", vi: "Tôi muốn uống nước." },
      { chinese: "她要去商店。", pinyin: "Tā yào qù shāngdiàn.", vi: "Cô ấy muốn đi cửa hàng." },
    ],
  },
  {
    id: "h1-13", level: 1, category: "auxiliary-verbs",
    pattern: "会/能/可以", name: "Khả năng với 会/能/可以",
    explanation: "会 chỉ kỹ năng học được, 能 chỉ khả năng về thể chất hoặc sự được phép, 可以 chỉ sự cho phép hoặc khả năng xảy ra.",
    structure: "Chủ ngữ + 会/能/可以 + Động từ",
    examples: [
      { chinese: "我会说中文。", pinyin: "Wǒ huì shuō Zhōngwén.", vi: "Tôi biết nói tiếng Trung." },
      { chinese: "你可以坐这儿。", pinyin: "Nǐ kěyǐ zuò zhèr.", vi: "Bạn có thể ngồi ở đây." },
    ],
  },
  {
    id: "h1-14", level: 1, category: "special-structures",
    pattern: "也/都", name: "Cũng/đều với 也 và 都",
    explanation: "也 nghĩa là cũng, 都 nghĩa là đều, tất cả. Cả hai đứng trước động từ.",
    structure: "Chủ ngữ + 也/都 + Động từ",
    examples: [
      { chinese: "我也喜欢。", pinyin: "Wǒ yě xǐhuan.", vi: "Tôi cũng thích." },
      { chinese: "他们都是学生。", pinyin: "Tāmen dōu shì xuéshēng.", vi: "Họ đều là sinh viên." },
    ],
  },
  {
    id: "h1-15", level: 1, category: "particles",
    pattern: "呢", name: "Câu hỏi tiếp nối với 呢",
    explanation: "呢 dùng để hỏi tiếp, nghĩa là còn ... thì sao?",
    structure: "Danh từ/Đại từ + 呢？",
    examples: [
      { chinese: "我很好，你呢？", pinyin: "Wǒ hěn hǎo, nǐ ne?", vi: "Tôi khỏe, còn bạn?" },
      { chinese: "他去了，她呢？", pinyin: "Tā qù le, tā ne?", vi: "Anh ấy đi rồi, còn cô ấy thì sao?" },
    ],
  },
];
