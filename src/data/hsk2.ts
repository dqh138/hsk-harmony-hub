import { GrammarPoint } from "./grammarTypes";

export const hsk2Grammar: GrammarPoint[] = [
  {
    id: "h2-01", level: 2, category: "time",
    pattern: "正在...呢", name: "正在...呢 (đang...)",
    explanation: "Biểu thị hành động đang diễn ra, tương đương với đang trong tiếng Việt.",
    structure: "Chủ ngữ + 正在 + Động từ + (Tân ngữ) + 呢",
    examples: [
      { chinese: "他正在看书呢。", pinyin: "Tā zhèngzài kàn shū ne.", vi: "Anh ấy đang đọc sách." },
      { chinese: "我正在吃饭呢。", pinyin: "Wǒ zhèngzài chīfàn ne.", vi: "Tôi đang ăn cơm." },
    ],
  },
  {
    id: "h2-02", level: 2, category: "time",
    pattern: "过", name: "过 (đã từng)",
    explanation: "过 đặt sau động từ để biểu thị đã từng trải qua việc gì đó ít nhất một lần.",
    structure: "Chủ ngữ + Động từ + 过 + Tân ngữ",
    examples: [
      { chinese: "我去过中国。", pinyin: "Wǒ qù guo Zhōngguó.", vi: "Tôi đã từng đến Trung Quốc." },
      { chinese: "你吃过北京烤鸭吗？", pinyin: "Nǐ chī guo Běijīng kǎoyā ma?", vi: "Bạn đã từng ăn vịt quay Bắc Kinh chưa?" },
    ],
  },
  {
    id: "h2-03", level: 2, category: "comparison",
    pattern: "比", name: "So sánh với 比",
    explanation: "比 dùng để so sánh hai sự vật. Tính từ đứng sau đối tượng thứ hai.",
    structure: "A + 比 + B + Tính từ",
    examples: [
      { chinese: "他比我高。", pinyin: "Tā bǐ wǒ gāo.", vi: "Anh ấy cao hơn tôi." },
      { chinese: "今天比昨天冷。", pinyin: "Jīntiān bǐ zuótiān lěng.", vi: "Hôm nay lạnh hơn hôm qua." },
    ],
  },
  {
    id: "h2-04", level: 2, category: "complement",
    pattern: "得", name: "Bổ ngữ mức độ với 得",
    explanation: "得 nối động từ với bổ ngữ mô tả mức độ hoặc cách thức thực hiện hành động.",
    structure: "Động từ + 得 + Tính từ/Mô tả",
    examples: [
      { chinese: "她唱得很好。", pinyin: "Tā chàng de hěn hǎo.", vi: "Cô ấy hát rất hay." },
      { chinese: "你说得太快了。", pinyin: "Nǐ shuō de tài kuài le.", vi: "Bạn nói quá nhanh." },
    ],
  },
  {
    id: "h2-05", level: 2, category: "adverbs",
    pattern: "就/才", name: "Nhấn mạnh với 就 và 才",
    explanation: "就 cho thấy việc xảy ra sớm hoặc dễ hơn dự kiến; 才 cho thấy việc xảy ra muộn hoặc khó hơn dự kiến.",
    structure: "Chủ ngữ + 就/才 + Động từ",
    examples: [
      { chinese: "他八点就来了。", pinyin: "Tā bā diǎn jiù lái le.", vi: "Anh ấy tám giờ đã đến rồi." },
      { chinese: "她十点才来。", pinyin: "Tā shí diǎn cái lái.", vi: "Cô ấy mười giờ mới đến." },
    ],
  },
  {
    id: "h2-06", level: 2, category: "conjunctions",
    pattern: "因为...所以...", name: "因为...所以... (vì... nên...)",
    explanation: "因为 đưa ra nguyên nhân, còn 所以 đưa ra kết quả.",
    structure: "因为 + Nguyên nhân, 所以 + Kết quả",
    examples: [
      { chinese: "因为下雨了，所以我没出去。", pinyin: "Yīnwèi xià yǔ le, suǒyǐ wǒ méi chūqù.", vi: "Vì trời mưa nên tôi không ra ngoài." },
      { chinese: "因为太贵了，所以我没买。", pinyin: "Yīnwèi tài guì le, suǒyǐ wǒ méi mǎi.", vi: "Vì quá đắt nên tôi không mua." },
    ],
  },
  {
    id: "h2-07", level: 2, category: "conjunctions",
    pattern: "虽然...但是...", name: "虽然...但是... (tuy... nhưng...)",
    explanation: "虽然 đưa ra ý nhượng bộ, còn 但是 đưa ra ý đối lập.",
    structure: "虽然 + Nhượng bộ, 但是 + Đối lập",
    examples: [
      { chinese: "虽然很累，但是很开心。", pinyin: "Suīrán hěn lèi, dànshì hěn kāixīn.", vi: "Tuy mệt nhưng tôi rất vui." },
      { chinese: "虽然贵，但是质量好。", pinyin: "Suīrán guì, dànshì zhìliàng hǎo.", vi: "Tuy đắt nhưng chất lượng tốt." },
    ],
  },
  {
    id: "h2-08", level: 2, category: "prepositions",
    pattern: "从...到...", name: "从...到... (từ... đến...)",
    explanation: "从 chỉ điểm bắt đầu, 到 chỉ điểm kết thúc, dùng được cho cả thời gian và địa điểm.",
    structure: "从 + Điểm bắt đầu + 到 + Điểm kết thúc",
    examples: [
      { chinese: "从北京到上海。", pinyin: "Cóng Běijīng dào Shànghǎi.", vi: "Từ Bắc Kinh đến Thượng Hải." },
      { chinese: "从早上到晚上。", pinyin: "Cóng zǎoshang dào wǎnshang.", vi: "Từ sáng đến tối." },
    ],
  },
  {
    id: "h2-09", level: 2, category: "special-structures",
    pattern: "要...了", name: "要...了 (sắp...)",
    explanation: "Biểu thị việc gì đó sắp xảy ra trong thời gian gần.",
    structure: "Chủ ngữ + 要 + Động từ + 了",
    examples: [
      { chinese: "火车要开了。", pinyin: "Huǒchē yào kāi le.", vi: "Tàu sắp khởi hành rồi." },
      { chinese: "要下雨了。", pinyin: "Yào xià yǔ le.", vi: "Sắp mưa rồi." },
    ],
  },
  {
    id: "h2-10", level: 2, category: "special-structures",
    pattern: "...的时候", name: "...的时候 (lúc..., khi...)",
    explanation: "...的时候 dùng để diễn tả thời điểm khi xảy ra một sự việc nào đó.",
    structure: "Động từ/Mệnh đề + 的时候",
    examples: [
      { chinese: "吃饭的时候不要说话。", pinyin: "Chīfàn de shíhou bùyào shuōhuà.", vi: "Khi ăn cơm không nói chuyện." },
      { chinese: "我小的时候住在北京。", pinyin: "Wǒ xiǎo de shíhou zhù zài Běijīng.", vi: "Khi tôi còn nhỏ, tôi sống ở Bắc Kinh." },
    ],
  },
  {
    id: "h2-11", level: 2, category: "adverbs",
    pattern: "最", name: "最 (nhất)",
    explanation: "最 nghĩa là nhất, đứng trước tính từ để tạo cấu trúc so sánh nhất.",
    structure: "最 + Tính từ",
    examples: [
      { chinese: "她是最漂亮的。", pinyin: "Tā shì zuì piàoliang de.", vi: "Cô ấy đẹp nhất." },
      { chinese: "我最喜欢夏天。", pinyin: "Wǒ zuì xǐhuan xiàtiān.", vi: "Tôi thích mùa hè nhất." },
    ],
  },
  {
    id: "h2-12", level: 2, category: "prepositions",
    pattern: "给", name: "给 (cho, dành cho)",
    explanation: "给 có nghĩa là cho, tặng, hoặc dùng như giới từ chỉ người nhận hành động (cho ai, với ai).",
    structure: "Chủ ngữ + 给 + Người + Động từ + Tân ngữ",
    examples: [
      { chinese: "请给我一杯水。", pinyin: "Qǐng gěi wǒ yī bēi shuǐ.", vi: "Làm ơn rót cho tôi một cốc nước." },
      { chinese: "妈妈给我做饭。", pinyin: "Māma gěi wǒ zuòfàn.", vi: "Mẹ nấu cơm cho tôi." },
    ],
  },
  {
    id: "h2-13", level: 2, category: "complement",
    pattern: "到", name: "Bổ ngữ kết quả 到",
    explanation: "到 đặt sau động từ để chỉ hành động đạt được kết quả hoặc đến một địa điểm.",
    structure: "Động từ + 到 + Kết quả/Địa điểm",
    examples: [
      { chinese: "我找到了我的钥匙。", pinyin: "Wǒ zhǎodào le wǒ de yàoshi.", vi: "Tôi đã tìm thấy chìa khóa của mình." },
      { chinese: "他学到了很多。", pinyin: "Tā xuédào le hěn duō.", vi: "Anh ấy học được rất nhiều." },
    ],
  },
  {
    id: "h2-14", level: 2, category: "special-structures",
    pattern: "一边...一边...", name: "一边...一边... (vừa... vừa...)",
    explanation: "Diễn tả hai hành động cùng diễn ra song song trong cùng một lúc.",
    structure: "Chủ ngữ + 一边 + Động từ 1 + 一边 + Động từ 2",
    examples: [
      { chinese: "他一边吃饭一边看电视。", pinyin: "Tā yībiān chīfàn yībiān kàn diànshì.", vi: "Anh ấy vừa ăn cơm vừa xem tivi." },
      { chinese: "我一边走一边想。", pinyin: "Wǒ yībiān zǒu yībiān xiǎng.", vi: "Tôi vừa đi vừa suy nghĩ." },
    ],
  },
  {
    id: "h2-15", level: 2, category: "questions",
    pattern: "多 + Adj", name: "多 + Tính từ (hỏi mức độ)",
    explanation: "多 đứng trước tính từ để hỏi về mức độ, như bao nhiêu tuổi, dài bao nhiêu.",
    structure: "多 + Tính từ？",
    examples: [
      { chinese: "你多大了？", pinyin: "Nǐ duō dà le?", vi: "Bạn bao nhiêu tuổi rồi?" },
      { chinese: "这条河多长？", pinyin: "Zhè tiáo hé duō cháng?", vi: "Con sông này dài bao nhiêu?" },
    ],
  },
];
