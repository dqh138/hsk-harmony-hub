import { GrammarPoint } from "./grammarTypes";

export const hsk6Grammar: GrammarPoint[] = [
  {
    id: "h6-01", level: 6, category: "formal-expressions",
    pattern: "以免", name: "Liên từ 以免 (để tránh)",
    explanation: "以免 nêu kết quả không mong muốn mà hành động trước đó nhằm ngăn chặn.",
    structure: "Hành động, 以免 + Kết quả không mong muốn",
    examples: [
      { chinese: "多穿点，以免感冒。", pinyin: "Duō chuān diǎn, yǐmiǎn gǎnmào.", vi: "Mặc thêm áo ấm vào, để tránh bị cảm." },
      { chinese: "早点出发，以免迟到。", pinyin: "Zǎo diǎn chūfā, yǐmiǎn chídào.", vi: "Đi sớm một chút, để tránh bị muộn." },
    ],
  },
  {
    id: "h6-02", level: 6, category: "formal-expressions",
    pattern: "何必", name: "Phó từ 何必 (cần gì phải)",
    explanation: "何必 là cách nói tu từ, nghĩa là điều gì đó không cần thiết.",
    structure: "何必 + Động từ/Hành động",
    examples: [
      { chinese: "何必那么着急呢？", pinyin: "Hébì nàme zhāojí ne?", vi: "Cần gì phải vội vàng thế?" },
      { chinese: "何必跟他生气？", pinyin: "Hébì gēn tā shēngqì?", vi: "Cần gì phải giận anh ấy?" },
    ],
  },
  {
    id: "h6-03", level: 6, category: "formal-expressions",
    pattern: "与其说...不如说...", name: "Cấu trúc 与其说...不如说... (thay vì nói... thà nói...)",
    explanation: "Đây là cách so sánh tinh tế hơn, dùng để diễn đạt lại cách miêu tả một sự vật.",
    structure: "与其说 + A, 不如说 + B",
    examples: [
      { chinese: "与其说他聪明，不如说他勤奋。", pinyin: "Yǔqí shuō tā cōngming, bùrú shuō tā qínfèn.", vi: "Thay vì nói anh ấy thông minh, thà nói anh ấy chăm chỉ." },
      { chinese: "与其说是运气，不如说是实力。", pinyin: "Yǔqí shuō shì yùnqi, bùrú shuō shì shílì.", vi: "Thay vì nói là may mắn, thà nói là nhờ năng lực." },
    ],
  },
  {
    id: "h6-04", level: 6, category: "complex-structures",
    pattern: "非...不可", name: "Cấu trúc 非...不可 (nhất định phải)",
    explanation: "非...不可 là cách nhấn mạnh rằng việc gì đó nhất định phải xảy ra.",
    structure: "非 + Động từ + 不可",
    examples: [
      { chinese: "这件事非做不可。", pinyin: "Zhè jiàn shì fēi zuò bùkě.", vi: "Việc này nhất định phải làm." },
      { chinese: "今天非去不可。", pinyin: "Jīntiān fēi qù bùkě.", vi: "Hôm nay tôi nhất định phải đi." },
    ],
  },
  {
    id: "h6-05", level: 6, category: "complex-structures",
    pattern: "无论如何", name: "Phó từ 无论如何 (dù thế nào đi nữa)",
    explanation: "无论如何 nghĩa là bất kể hoàn cảnh ra sao thì kết quả vẫn như vậy.",
    structure: "无论如何, Chủ ngữ + 都/也 + Động từ",
    examples: [
      { chinese: "无论如何，我都会支持你。", pinyin: "Wúlùn rúhé, wǒ dōu huì zhīchí nǐ.", vi: "Dù thế nào, tôi cũng sẽ ủng hộ bạn." },
      { chinese: "无论如何，你得去试试。", pinyin: "Wúlùn rúhé, nǐ děi qù shìshi.", vi: "Dù thế nào, bạn cũng phải thử xem." },
    ],
  },
  {
    id: "h6-06", level: 6, category: "complex-structures",
    pattern: "岂不是", name: "Phó từ 岂不是 (chẳng phải là... sao)",
    explanation: "岂不是 đặt câu hỏi tu từ, ngầm ý đáp án hiển nhiên.",
    structure: "岂不是 + Kết quả + 吗？",
    examples: [
      { chinese: "那岂不是浪费时间吗？", pinyin: "Nà qǐ búshì làngfèi shíjiān ma?", vi: "Vậy chẳng phải là lãng phí thời gian sao?" },
      { chinese: "岂不是更好吗？", pinyin: "Qǐ búshì gèng hǎo ma?", vi: "Chẳng phải như vậy là tốt hơn sao?" },
    ],
  },
  {
    id: "h6-07", level: 6, category: "formal-expressions",
    pattern: "势必", name: "Phó từ 势必 (ắt sẽ, chắc chắn sẽ)",
    explanation: "势必 cho thấy một hệ quả tất yếu, không thể tránh khỏi.",
    structure: "Chủ ngữ + 势必 + Kết quả",
    examples: [
      { chinese: "这样做势必引起争议。", pinyin: "Zhèyàng zuò shìbì yǐnqǐ zhēngyì.", vi: "Làm như vậy ắt sẽ gây ra tranh cãi." },
      { chinese: "环境污染势必影响健康。", pinyin: "Huánjìng wūrǎn shìbì yǐngxiǎng jiànkāng.", vi: "Ô nhiễm môi trường chắc chắn sẽ ảnh hưởng đến sức khỏe." },
    ],
  },
  {
    id: "h6-08", level: 6, category: "complex-structures",
    pattern: "就...而言", name: "Cấu trúc 就...而言 (xét về... thì)",
    explanation: "Cấu trúc này thu hẹp phạm vi thảo luận vào một khía cạnh cụ thể.",
    structure: "就 + Phương diện + 而言",
    examples: [
      { chinese: "就价格而言，这个很便宜。", pinyin: "Jiù jiàgé ér yán, zhège hěn piányi.", vi: "Xét về giá cả, cái này rất rẻ." },
      { chinese: "就目前情况而言，前景不错。", pinyin: "Jiù mùqián qíngkuàng ér yán, qiánjǐng búcuò.", vi: "Xét về tình hình hiện tại, triển vọng khá tốt." },
    ],
  },
  {
    id: "h6-09", level: 6, category: "formal-expressions",
    pattern: "总而言之", name: "Liên từ 总而言之 (tóm lại)",
    explanation: "总而言之 dùng để tóm tắt hoặc kết luận một đoạn lập luận.",
    structure: "总而言之, + Tóm tắt",
    examples: [
      { chinese: "总而言之，学习需要坚持。", pinyin: "Zǒng ér yán zhī, xuéxí xūyào jiānchí.", vi: "Tóm lại, việc học cần phải kiên trì." },
      { chinese: "总而言之，我们需要更多时间。", pinyin: "Zǒng ér yán zhī, wǒmen xūyào gèng duō shíjiān.", vi: "Tóm lại, chúng ta cần thêm thời gian." },
    ],
  },
  {
    id: "h6-10", level: 6, category: "complex-structures",
    pattern: "不可避免", name: "Từ 不可避免 (không thể tránh khỏi)",
    explanation: "不可避免 dùng để nói về điều không thể ngăn chặn được.",
    structure: "Chủ ngữ + 不可避免地 + Động từ",
    examples: [
      { chinese: "全球化不可避免地影响每个国家。", pinyin: "Quánqiúhuà bùkě bìmiǎn de yǐngxiǎng měi gè guójiā.", vi: "Toàn cầu hóa chắc chắn sẽ ảnh hưởng đến mọi quốc gia." },
      { chinese: "变化是不可避免的。", pinyin: "Biànhuà shì bùkě bìmiǎn de.", vi: "Thay đổi là điều không thể tránh khỏi." },
    ],
  },
  {
    id: "h6-11", level: 6, category: "rhetoric",
    pattern: "无非", name: "Phó từ 无非 (chẳng qua là)",
    explanation: "无非 làm nhẹ đi một sự việc, nói rằng đó chỉ là, không có gì hơn.",
    structure: "无非 + (是) + Giải thích",
    examples: [
      { chinese: "他无非是想让你帮忙。", pinyin: "Tā wúfēi shì xiǎng ràng nǐ bāngmáng.", vi: "Anh ấy chẳng qua là muốn bạn giúp đỡ." },
      { chinese: "无非就是两个选择。", pinyin: "Wúfēi jiùshì liǎng gè xuǎnzé.", vi: "Đó chẳng qua chỉ là hai lựa chọn." },
    ],
  },
  {
    id: "h6-12", level: 6, category: "rhetoric",
    pattern: "不过是...罢了", name: "Cấu trúc 不过是...罢了 (chẳng qua chỉ là... thôi)",
    explanation: "Cấu trúc này làm giảm tầm quan trọng của một sự việc.",
    structure: "不过是 + Nhận định + 罢了",
    examples: [
      { chinese: "不过是开个玩笑罢了。", pinyin: "Búguò shì kāi gè wánxiào bàle.", vi: "Chẳng qua chỉ là nói đùa thôi." },
      { chinese: "不过是小事罢了。", pinyin: "Búguò shì xiǎoshì bàle.", vi: "Chẳng qua chỉ là chuyện nhỏ thôi." },
    ],
  },
  {
    id: "h6-13", level: 6, category: "formal-expressions",
    pattern: "乃至", name: "Liên từ 乃至 (thậm chí là)",
    explanation: "乃至 đưa ra ví dụ có mức độ mạnh hơn, cực đoan hơn để nhấn mạnh.",
    structure: "A, 乃至 + B (mức độ mạnh hơn)",
    examples: [
      { chinese: "这影响了整个城市，乃至全国。", pinyin: "Zhè yǐngxiǎng le zhěnggè chéngshì, nǎizhì quánguó.", vi: "Điều này ảnh hưởng đến cả thành phố, thậm chí là cả nước." },
      { chinese: "他的作品影响了亚洲，乃至世界。", pinyin: "Tā de zuòpǐn yǐngxiǎng le Yàzhōu, nǎizhì shìjiè.", vi: "Tác phẩm của anh ấy ảnh hưởng đến châu Á, thậm chí là cả thế giới." },
    ],
  },
  {
    id: "h6-14", level: 6, category: "complex-structures",
    pattern: "归根结底", name: "Cụm từ 归根结底 (suy cho cùng)",
    explanation: "归根结底 đi đến nguyên nhân gốc rễ hoặc kết luận cốt lõi của vấn đề.",
    structure: "归根结底, + Nhận định cốt lõi",
    examples: [
      { chinese: "归根结底，还是教育的问题。", pinyin: "Guīgēn jiédǐ, háishì jiàoyù de wèntí.", vi: "Suy cho cùng, vẫn là vấn đề giáo dục." },
      { chinese: "归根结底，成功靠的是努力。", pinyin: "Guīgēn jiédǐ, chénggōng kào de shì nǔlì.", vi: "Suy cho cùng, thành công dựa vào nỗ lực." },
    ],
  },
  {
    id: "h6-15", level: 6, category: "formal-expressions",
    pattern: "有目共睹", name: "Thành ngữ 有目共睹 (ai cũng thấy rõ)",
    explanation: "有目共睹 nghĩa là điều gì đó rõ ràng trước mắt mọi người.",
    structure: "Chủ ngữ + 是有目共睹的",
    examples: [
      { chinese: "中国的发展是有目共睹的。", pinyin: "Zhōngguó de fāzhǎn shì yǒumù gòngdǔ de.", vi: "Sự phát triển của Trung Quốc ai cũng thấy rõ." },
      { chinese: "他的努力是有目共睹的。", pinyin: "Tā de nǔlì shì yǒumù gòngdǔ de.", vi: "Sự nỗ lực của anh ấy ai cũng thấy rõ." },
    ],
  },
];
