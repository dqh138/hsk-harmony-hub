import { GrammarPoint } from "./grammarTypes";

export const hsk5Grammar: GrammarPoint[] = [
  {
    id: "h5-01", level: 5, category: "conjunctions",
    pattern: "与其...不如...", name: "Cấu trúc 与其...不如... (thà... còn hơn...)",
    explanation: "与其 nêu phương án ít được ưa thích hơn, còn 不如 nêu phương án được chọn.",
    structure: "与其 + A, 不如 + B",
    examples: [
      { chinese: "与其在家看电视，不如出去走走。", pinyin: "Yǔqí zài jiā kàn diànshì, bùrú chūqù zǒuzǒu.", vi: "Thay vì ở nhà xem tivi, thà ra ngoài đi dạo còn hơn." },
      { chinese: "与其抱怨，不如行动。", pinyin: "Yǔqí bàoyuàn, bùrú xíngdòng.", vi: "Thay vì than phiền, thà hành động còn hơn." },
    ],
  },
  {
    id: "h5-02", level: 5, category: "conjunctions",
    pattern: "宁可...也不/也要...", name: "Cấu trúc 宁可...也不/也要... (thà... cũng không/cũng phải...)",
    explanation: "宁可 thể hiện sự lựa chọn dứt khoát: sẵn sàng chịu đựng điều gì đó để tránh hoặc để đạt được điều khác.",
    structure: "宁可 + A, 也不/也要 + B",
    examples: [
      { chinese: "我宁可走路，也不坐他的车。", pinyin: "Wǒ nìngkě zǒulù, yě bú zuò tā de chē.", vi: "Tôi thà đi bộ còn hơn ngồi xe của anh ấy." },
      { chinese: "她宁可少睡觉，也要把工作做完。", pinyin: "Tā nìngkě shǎo shuìjiào, yě yào bǎ gōngzuò zuòwán.", vi: "Cô ấy thà ngủ ít hơn, cũng phải làm xong việc." },
    ],
  },
  {
    id: "h5-03", level: 5, category: "conjunctions",
    pattern: "不仅...反而...", name: "Cấu trúc 不仅...反而... (không những không... mà còn ngược lại...)",
    explanation: "不仅 nêu điều được mong đợi, còn 反而 cho thấy điều ngược lại đã xảy ra.",
    structure: "不仅 + 没/不 + A, 反而 + B",
    examples: [
      { chinese: "他不仅没生气，反而笑了。", pinyin: "Tā bùjǐn méi shēngqì, fǎn'ér xiào le.", vi: "Anh ấy không những không giận, mà còn cười." },
      { chinese: "问题不仅没解决，反而更严重了。", pinyin: "Wèntí bùjǐn méi jiějué, fǎn'ér gèng yánzhòng le.", vi: "Vấn đề không những không được giải quyết, mà còn nghiêm trọng hơn." },
    ],
  },
  {
    id: "h5-04", level: 5, category: "special-structures",
    pattern: "所 + Verb", name: "Cấu trúc 所 + Động từ (điều mà...)",
    explanation: "所 đặt trước động từ khiến cụm này có chức năng như danh từ, nghĩa là cái được hoặc điều được làm việc gì đó.",
    structure: "所 + Động từ + 的 + Danh từ",
    examples: [
      { chinese: "这不是我所希望的。", pinyin: "Zhè búshì wǒ suǒ xīwàng de.", vi: "Đây không phải là điều tôi mong muốn." },
      { chinese: "他所说的都是真的。", pinyin: "Tā suǒ shuō de dōu shì zhēn de.", vi: "Tất cả những gì anh ấy nói đều là thật." },
    ],
  },
  {
    id: "h5-05", level: 5, category: "formal-expressions",
    pattern: "以", name: "Giới từ 以 (bằng, để)",
    explanation: "以 là giới từ mang tính trang trọng, nghĩa là bằng, với, hoặc để nhằm mục đích nào đó.",
    structure: "以 + Phương thức/Mục đích + Động từ",
    examples: [
      { chinese: "以防万一。", pinyin: "Yǐ fáng wànyī.", vi: "Đề phòng vạn nhất." },
      { chinese: "他以优异的成绩毕业了。", pinyin: "Tā yǐ yōuyì de chéngjì bìyè le.", vi: "Anh ấy tốt nghiệp với thành tích xuất sắc." },
    ],
  },
  {
    id: "h5-06", level: 5, category: "special-structures",
    pattern: "之所以...是因为...", name: "Cấu trúc 之所以...是因为... (sở dĩ... là vì...)",
    explanation: "之所以 nêu kết quả trước, sau đó 是因为 đưa ra nguyên nhân.",
    structure: "Chủ ngữ + 之所以 + Kết quả, 是因为 + Nguyên nhân",
    examples: [
      { chinese: "我之所以学中文，是因为对中国文化感兴趣。", pinyin: "Wǒ zhī suǒyǐ xué Zhōngwén, shì yīnwèi duì Zhōngguó wénhuà gǎn xìngqù.", vi: "Tôi học tiếng Trung là vì có hứng thú với văn hóa Trung Quốc." },
      { chinese: "他之所以成功，是因为努力。", pinyin: "Tā zhī suǒyǐ chénggōng, shì yīnwèi nǔlì.", vi: "Sở dĩ anh ấy thành công là vì chăm chỉ." },
    ],
  },
  {
    id: "h5-07", level: 5, category: "special-structures",
    pattern: "由", name: "Giới từ 由 (do, bởi)",
    explanation: "由 chỉ chủ thể thực hiện, nguồn gốc hoặc thành phần cấu tạo của sự vật.",
    structure: "由 + Chủ thể/Nguồn + Động từ",
    examples: [
      { chinese: "这个活动由学校组织。", pinyin: "Zhège huódòng yóu xuéxiào zǔzhī.", vi: "Hoạt động này do nhà trường tổ chức." },
      { chinese: "水由氢和氧组成。", pinyin: "Shuǐ yóu qīng hé yǎng zǔchéng.", vi: "Nước được tạo thành từ hiđrô và ôxi." },
    ],
  },
  {
    id: "h5-08", level: 5, category: "emphasis",
    pattern: "难道...吗？", name: "Cấu trúc 难道...吗？ (chẳng lẽ... sao?)",
    explanation: "难道 làm cho câu hỏi mang tính tu từ, ngầm ý rằng đáp án đã quá rõ ràng.",
    structure: "难道 + Nhận định + 吗？",
    examples: [
      { chinese: "难道你不知道吗？", pinyin: "Nándào nǐ bù zhīdào ma?", vi: "Chẳng lẽ bạn không biết sao? (Lẽ ra bạn phải biết chứ!)" },
      { chinese: "难道这不重要吗？", pinyin: "Nándào zhè bú zhòngyào ma?", vi: "Chẳng lẽ điều này không quan trọng sao? (Dĩ nhiên là quan trọng!)" },
    ],
  },
  {
    id: "h5-09", level: 5, category: "formal-expressions",
    pattern: "从而", name: "Liên từ 从而 (nhờ đó, từ đó)",
    explanation: "从而 nối nguyên nhân với kết quả, thường dùng trong văn viết hoặc văn phong trang trọng.",
    structure: "Hành động, 从而 + Kết quả",
    examples: [
      { chinese: "他努力学习，从而取得了好成绩。", pinyin: "Tā nǔlì xuéxí, cóng'ér qǔdé le hǎo chéngjì.", vi: "Anh ấy học tập chăm chỉ, nhờ đó đạt được điểm cao." },
      { chinese: "政府采取了措施，从而减少了污染。", pinyin: "Zhèngfǔ cǎiqǔ le cuòshī, cóng'ér jiǎnshǎo le wūrǎn.", vi: "Chính phủ đưa ra các biện pháp, từ đó giảm ô nhiễm." },
    ],
  },
  {
    id: "h5-10", level: 5, category: "conjunctions",
    pattern: "一方面...另一方面...", name: "Cấu trúc 一方面...另一方面... (một mặt... mặt khác...)",
    explanation: "Dùng để trình bày hai khía cạnh của cùng một tình huống.",
    structure: "一方面 + A, 另一方面 + B",
    examples: [
      { chinese: "一方面想去，另一方面没时间。", pinyin: "Yī fāngmiàn xiǎng qù, lìng yī fāngmiàn méi shíjiān.", vi: "Một mặt muốn đi, mặt khác lại không có thời gian." },
      { chinese: "一方面要学习，另一方面也要注意休息。", pinyin: "Yī fāngmiàn yào xuéxí, lìng yī fāngmiàn yě yào zhùyì xiūxi.", vi: "Một mặt phải học, mặt khác cũng cần nghỉ ngơi." },
    ],
  },
  {
    id: "h5-11", level: 5, category: "special-structures",
    pattern: "以...为...", name: "Cấu trúc 以...为... (lấy... làm...)",
    explanation: "以...为... nghĩa là coi A là B, hoặc lấy A làm B.",
    structure: "以 + A + 为 + B",
    examples: [
      { chinese: "他以教学为乐。", pinyin: "Tā yǐ jiāoxué wéi lè.", vi: "Anh ấy lấy việc dạy học làm niềm vui." },
      { chinese: "我们以质量为第一。", pinyin: "Wǒmen yǐ zhìliàng wéi dìyī.", vi: "Chúng tôi lấy chất lượng làm hàng đầu." },
    ],
  },
  {
    id: "h5-12", level: 5, category: "adverbs",
    pattern: "毕竟", name: "Phó từ 毕竟 (dù sao thì, rốt cuộc)",
    explanation: "毕竟 nhấn mạnh một sự thật cơ bản cần được cân nhắc.",
    structure: "毕竟 + Nhận định",
    examples: [
      { chinese: "毕竟他还是个孩子。", pinyin: "Bìjìng tā háishì gè háizi.", vi: "Dù sao thì cậu ấy vẫn chỉ là một đứa trẻ." },
      { chinese: "毕竟这不是一件容易的事。", pinyin: "Bìjìng zhè búshì yī jiàn róngyì de shì.", vi: "Rốt cuộc đây không phải là việc dễ dàng." },
    ],
  },
  {
    id: "h5-13", level: 5, category: "special-structures",
    pattern: "何况", name: "Liên từ 何况 (huống chi)",
    explanation: "何况 đưa ra một trường hợp mạnh hơn để củng cố luận điểm.",
    structure: "A, 何况 + B",
    examples: [
      { chinese: "大人都做不到，何况小孩？", pinyin: "Dàrén dōu zuò bú dào, hékuàng xiǎohái?", vi: "Người lớn còn không làm được, huống chi là trẻ con." },
      { chinese: "走路都很远，何况骑车？", pinyin: "Zǒulù dōu hěn yuǎn, hékuàng qí chē?", vi: "Đi bộ đã thấy xa, huống chi là đi xe đạp." },
    ],
  },
  {
    id: "h5-14", level: 5, category: "formal-expressions",
    pattern: "不得不", name: "Phó từ 不得不 (đành phải)",
    explanation: "不得不 là cấu trúc phủ định kép, mang nghĩa phải làm việc gì đó vì không còn lựa chọn khác.",
    structure: "Chủ ngữ + 不得不 + Động từ",
    examples: [
      { chinese: "我不得不承认他说得对。", pinyin: "Wǒ bùdébù chéngrèn tā shuō de duì.", vi: "Tôi không thể không thừa nhận anh ấy nói đúng." },
      { chinese: "由于天气原因，航班不得不取消。", pinyin: "Yóuyú tiānqì yuányīn, hángbān bùdébù qǔxiāo.", vi: "Do thời tiết xấu, chuyến bay buộc phải hủy." },
    ],
  },
  {
    id: "h5-15", level: 5, category: "special-structures",
    pattern: "动不动就...", name: "Cấu trúc 动不动就... (cứ động một tí là...)",
    explanation: "动不动就 chỉ việc ai đó làm điều gì quá dễ dàng hoặc quá thường xuyên.",
    structure: "Chủ ngữ + 动不动就 + Động từ",
    examples: [
      { chinese: "她动不动就哭。", pinyin: "Tā dòngbudòng jiù kū.", vi: "Cô ấy cứ động một tí là khóc." },
      { chinese: "他动不动就生气。", pinyin: "Tā dòngbudòng jiù shēngqì.", vi: "Anh ấy cứ động một tí là nổi giận." },
    ],
  },
];
