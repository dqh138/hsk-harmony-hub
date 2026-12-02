import { GrammarPoint } from "./grammarTypes";

export const hsk4Grammar: GrammarPoint[] = [
  {
    id: "h4-01", level: 4, category: "causative",
    pattern: "让/使/叫", name: "Câu sai khiến 让/使/叫 (khiến ai làm gì)",
    explanation: "让/使/叫 cho biết một người khiến hoặc cho phép người khác thực hiện một hành động nào đó. 使 mang sắc thái trang trọng hơn.",
    structure: "Chủ ngữ + 让/使/叫 + Người + Động từ",
    examples: [
      { chinese: "老师让我们写作业。", pinyin: "Lǎoshī ràng wǒmen xiě zuòyè.", vi: "Thầy giáo bảo chúng tôi làm bài tập về nhà." },
      { chinese: "这个消息使我很高兴。", pinyin: "Zhège xiāoxi shǐ wǒ hěn gāoxìng.", vi: "Tin tức này khiến tôi rất vui." },
    ],
  },
  {
    id: "h4-02", level: 4, category: "conjunctions",
    pattern: "不管...都...", name: "Cấu trúc 不管...都... (bất kể... vẫn...)",
    explanation: "不管 đưa ra một điều kiện, nhưng điều kiện đó không làm thay đổi kết quả. Kết quả vẫn giữ nguyên.",
    structure: "不管 + Điều kiện, Chủ ngữ + 都 + Kết quả",
    examples: [
      { chinese: "不管多忙，我都要锻炼。", pinyin: "Bùguǎn duō máng, wǒ dōu yào duànliàn.", vi: "Dù bận đến đâu, tôi vẫn tập thể dục." },
      { chinese: "不管天气怎么样，他都出去。", pinyin: "Bùguǎn tiānqì zěnmeyàng, tā dōu chūqù.", vi: "Bất kể thời tiết thế nào, anh ấy vẫn ra ngoài." },
    ],
  },
  {
    id: "h4-03", level: 4, category: "conjunctions",
    pattern: "既然...就...", name: "Cấu trúc 既然...就... (đã... thì...)",
    explanation: "既然 nêu một sự việc đã biết hoặc đã xảy ra, còn 就 đưa ra kết luận hợp lý từ sự việc đó.",
    structure: "既然 + Sự thật, (Chủ ngữ) + 就 + Kết luận",
    examples: [
      { chinese: "既然你来了，就多待一会儿吧。", pinyin: "Jìrán nǐ lái le, jiù duō dāi yīhuìr ba.", vi: "Đã đến rồi thì ở lại chơi thêm một lát nhé." },
      { chinese: "既然决定了，就不要后悔。", pinyin: "Jìrán juédìng le, jiù búyào hòuhuǐ.", vi: "Đã quyết định rồi thì đừng hối hận." },
    ],
  },
  {
    id: "h4-04", level: 4, category: "conjunctions",
    pattern: "只要...就...", name: "Cấu trúc 只要...就... (chỉ cần... là...)",
    explanation: "只要 đưa ra điều kiện đủ để có kết quả, thường đi kèm 就 ở vế sau.",
    structure: "只要 + Điều kiện, Chủ ngữ + 就 + Kết quả",
    examples: [
      { chinese: "只要努力，就会成功。", pinyin: "Zhǐyào nǔlì, jiù huì chénggōng.", vi: "Chỉ cần cố gắng là sẽ thành công." },
      { chinese: "只要你开心，我就满意。", pinyin: "Zhǐyào nǐ kāixīn, wǒ jiù mǎnyì.", vi: "Chỉ cần bạn vui là tôi hài lòng rồi." },
    ],
  },
  {
    id: "h4-05", level: 4, category: "conjunctions",
    pattern: "即使...也...", name: "Cấu trúc 即使...也... (cho dù... cũng...)",
    explanation: "即使 nêu một giả định mang tính nhượng bộ, còn 也 cho thấy giả định đó không làm thay đổi kết quả.",
    structure: "即使 + Giả định, Chủ ngữ + 也 + Kết quả",
    examples: [
      { chinese: "即使很难，我也不放弃。", pinyin: "Jíshǐ hěn nán, wǒ yě bú fàngqì.", vi: "Dù khó khăn, tôi cũng không bỏ cuộc." },
      { chinese: "即使下雨，比赛也会继续。", pinyin: "Jíshǐ xià yǔ, bǐsài yě huì jìxù.", vi: "Dù trời mưa, trận đấu vẫn tiếp tục." },
    ],
  },
  {
    id: "h4-06", level: 4, category: "complement",
    pattern: "可能补语", name: "Bổ ngữ khả năng 可能补语",
    explanation: "Động từ + 得/不 + Bổ ngữ biểu thị khả năng có thể hoặc không thể đạt được một kết quả nào đó. 得 là có thể, 不 là không thể.",
    structure: "Động từ + 得/不 + Bổ ngữ",
    examples: [
      { chinese: "我看得见。", pinyin: "Wǒ kàn de jiàn.", vi: "Tôi nhìn thấy được." },
      { chinese: "这个字我写不好。", pinyin: "Zhège zì wǒ xiě bù hǎo.", vi: "Chữ này tôi viết không tốt." },
      { chinese: "你听得懂吗？", pinyin: "Nǐ tīng de dǒng ma?", vi: "Bạn nghe có hiểu được không?" },
    ],
  },
  {
    id: "h4-07", level: 4, category: "special-structures",
    pattern: "越...越...", name: "Cấu trúc 越...越... (càng... càng...)",
    explanation: "越 A 越 B nghĩa là A càng tăng thì B càng tăng theo.",
    structure: "越 + A + 越 + B",
    examples: [
      { chinese: "越吃越胖。", pinyin: "Yuè chī yuè pàng.", vi: "Ăn càng nhiều thì càng béo." },
      { chinese: "中文越学越有意思。", pinyin: "Zhōngwén yuè xué yuè yǒu yìsi.", vi: "Học tiếng Trung càng lâu càng thấy thú vị." },
    ],
  },
  {
    id: "h4-08", level: 4, category: "emphasis",
    pattern: "不是...而是...", name: "Cấu trúc 不是...而是... (không phải... mà là...)",
    explanation: "Dùng để đính chính một hiểu lầm hoặc làm rõ một ý.",
    structure: "不是 + A + 而是 + B",
    examples: [
      { chinese: "我不是不想去，而是没时间。", pinyin: "Wǒ búshì bù xiǎng qù, érshì méi shíjiān.", vi: "Không phải tôi không muốn đi, mà là tôi không có thời gian." },
      { chinese: "问题不是钱，而是时间。", pinyin: "Wèntí búshì qián, érshì shíjiān.", vi: "Vấn đề không phải là tiền, mà là thời gian." },
    ],
  },
  {
    id: "h4-09", level: 4, category: "special-structures",
    pattern: "对...来说", name: "Cấu trúc 对...来说 (đối với... mà nói)",
    explanation: "对...来说 nghĩa là đối với ai đó, hoặc xét từ góc nhìn của ai đó.",
    structure: "对 + Người + 来说",
    examples: [
      { chinese: "对我来说，这很重要。", pinyin: "Duì wǒ lái shuō, zhè hěn zhòngyào.", vi: "Đối với tôi, việc này rất quan trọng." },
      { chinese: "对外国人来说，汉字很难。", pinyin: "Duì wàiguó rén lái shuō, hànzì hěn nán.", vi: "Đối với người nước ngoài, chữ Hán rất khó." },
    ],
  },
  {
    id: "h4-10", level: 4, category: "special-structures",
    pattern: "拿...来说", name: "Cấu trúc 拿...来说 (lấy... làm ví dụ)",
    explanation: "Dùng để đưa ra một ví dụ nhằm minh họa cho luận điểm đang nói.",
    structure: "拿 + Ví dụ + 来说",
    examples: [
      { chinese: "拿中国来说，方言很多。", pinyin: "Ná Zhōngguó lái shuō, fāngyán hěn duō.", vi: "Lấy Trung Quốc làm ví dụ, phương ngữ ở đây rất nhiều." },
      { chinese: "拿我自己来说，我每天学习两个小时。", pinyin: "Ná wǒ zìjǐ lái shuō, wǒ měitiān xuéxí liǎng gè xiǎoshí.", vi: "Lấy bản thân tôi làm ví dụ, mỗi ngày tôi học hai tiếng." },
    ],
  },
  {
    id: "h4-11", level: 4, category: "prepositions",
    pattern: "关于", name: "Giới từ 关于 (về, liên quan đến)",
    explanation: "关于 nghĩa là về hoặc liên quan đến, dùng để giới thiệu chủ đề.",
    structure: "关于 + Chủ đề, ...",
    examples: [
      { chinese: "关于这个问题，我有不同的看法。", pinyin: "Guānyú zhège wèntí, wǒ yǒu bùtóng de kànfǎ.", vi: "Về vấn đề này, tôi có quan điểm khác." },
      { chinese: "关于中国文化，你了解多少？", pinyin: "Guānyú Zhōngguó wénhuà, nǐ liǎojiě duōshao?", vi: "Về văn hóa Trung Quốc, bạn biết bao nhiêu?" },
    ],
  },
  {
    id: "h4-12", level: 4, category: "adverbs",
    pattern: "到底", name: "Phó từ 到底 (rốt cuộc)",
    explanation: "到底 nhấn mạnh trong câu hỏi, thể hiện sự sốt ruột hoặc muốn có câu trả lời dứt khoát.",
    structure: "Chủ ngữ + 到底 + Câu hỏi",
    examples: [
      { chinese: "你到底去不去？", pinyin: "Nǐ dàodǐ qù bú qù?", vi: "Rốt cuộc bạn có đi hay không?" },
      { chinese: "到底发生了什么？", pinyin: "Dàodǐ fāshēng le shénme?", vi: "Rốt cuộc đã xảy ra chuyện gì vậy?" },
    ],
  },
  {
    id: "h4-13", level: 4, category: "special-structures",
    pattern: "据说", name: "Phó từ 据说 (nghe nói)",
    explanation: "据说 dùng để đưa ra thông tin nghe được từ người khác, chưa được xác minh.",
    structure: "据说 + Nhận định",
    examples: [
      { chinese: "据说明天会下雪。", pinyin: "Jùshuō míngtiān huì xià xuě.", vi: "Nghe nói ngày mai trời sẽ có tuyết rơi." },
      { chinese: "据说这家餐厅很有名。", pinyin: "Jùshuō zhè jiā cāntīng hěn yǒumíng.", vi: "Nghe nói nhà hàng này rất nổi tiếng." },
    ],
  },
  {
    id: "h4-14", level: 4, category: "special-structures",
    pattern: "反而", name: "Phó từ 反而 (ngược lại)",
    explanation: "反而 cho biết kết quả trái ngược với điều được mong đợi.",
    structure: "Chủ ngữ + 反而 + Kết quả ngoài dự đoán",
    examples: [
      { chinese: "我帮了他，他反而生气了。", pinyin: "Wǒ bāng le tā, tā fǎn'ér shēngqì le.", vi: "Tôi giúp anh ấy, anh ấy lại tức giận." },
      { chinese: "吃了药，病反而更重了。", pinyin: "Chī le yào, bìng fǎn'ér gèng zhòng le.", vi: "Sau khi uống thuốc, bệnh lại nặng hơn." },
    ],
  },
  {
    id: "h4-15", level: 4, category: "adverbs",
    pattern: "恐怕", name: "Phó từ 恐怕 (e rằng)",
    explanation: "恐怕 làm giảm nhẹ một dự đoán tiêu cực hoặc một kết quả không mong muốn.",
    structure: "恐怕 + Nhận định",
    examples: [
      { chinese: "恐怕来不及了。", pinyin: "Kǒngpà lái bù jí le.", vi: "E rằng không kịp nữa rồi." },
      { chinese: "恐怕他不会同意。", pinyin: "Kǒngpà tā bú huì tóngyì.", vi: "E rằng anh ấy sẽ không đồng ý." },
    ],
  },
];
