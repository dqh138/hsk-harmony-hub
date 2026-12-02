import { GrammarPoint } from "./grammarTypes";

export const hsk3Grammar: GrammarPoint[] = [
  {
    id: "h3-01", level: 3, category: "special-structures",
    pattern: "把", name: "Câu chữ 把",
    explanation: "把 đưa tân ngữ lên trước động từ để nhấn mạnh việc gì xảy ra với đối tượng đó.",
    structure: "Chủ ngữ + 把 + Tân ngữ + Động từ + Bổ ngữ",
    examples: [
      { chinese: "请把门关上。", pinyin: "Qǐng bǎ mén guānshang.", vi: "Làm ơn đóng cửa lại." },
      { chinese: "他把作业做完了。", pinyin: "Tā bǎ zuòyè zuòwán le.", vi: "Anh ấy đã làm xong bài tập rồi." },
    ],
  },
  {
    id: "h3-02", level: 3, category: "passive",
    pattern: "被", name: "Câu bị động với 被",
    explanation: "被 biểu thị câu bị động, trong đó chủ ngữ là đối tượng nhận tác động của hành động.",
    structure: "Chủ ngữ + 被 + (Tác nhân) + Động từ + Bổ ngữ",
    examples: [
      { chinese: "我的手机被偷了。", pinyin: "Wǒ de shǒujī bèi tōu le.", vi: "Điện thoại của tôi bị lấy trộm rồi." },
      { chinese: "蛋糕被他吃了。", pinyin: "Dàngāo bèi tā chī le.", vi: "Chiếc bánh đã bị anh ấy ăn rồi." },
    ],
  },
  {
    id: "h3-03", level: 3, category: "complement",
    pattern: "结果补语", name: "Bổ ngữ kết quả",
    explanation: "Bổ ngữ kết quả đặt sau động từ để chỉ kết quả của hành động.",
    structure: "Động từ + Bổ ngữ kết quả",
    examples: [
      { chinese: "我听懂了。", pinyin: "Wǒ tīngdǒng le.", vi: "Tôi nghe hiểu rồi." },
      { chinese: "你看见了吗？", pinyin: "Nǐ kànjiàn le ma?", vi: "Bạn có nhìn thấy không?" },
      { chinese: "我记住了他的名字。", pinyin: "Wǒ jìzhù le tā de míngzi.", vi: "Tôi đã nhớ tên anh ấy." },
    ],
  },
  {
    id: "h3-04", level: 3, category: "complement",
    pattern: "方向补语", name: "Bổ ngữ xu hướng",
    explanation: "Các từ chỉ hướng như 上, 下, 进, 出, 回, 过, 起 đặt sau động từ để chỉ phương hướng của hành động.",
    structure: "Động từ + Hướng",
    examples: [
      { chinese: "走进来。", pinyin: "Zǒu jìnlái.", vi: "Đi vào đây." },
      { chinese: "他跑出去了。", pinyin: "Tā pǎo chūqù le.", vi: "Anh ấy chạy ra ngoài rồi." },
    ],
  },
  {
    id: "h3-05", level: 3, category: "comparison",
    pattern: "跟...一样", name: "跟...一样 (giống như...)",
    explanation: "Dùng để nói hai sự vật giống nhau ở một mặt nào đó.",
    structure: "A + 跟 + B + 一样 + (Tính từ)",
    examples: [
      { chinese: "他跟我一样高。", pinyin: "Tā gēn wǒ yīyàng gāo.", vi: "Anh ấy cao bằng tôi." },
      { chinese: "这个跟那个一样。", pinyin: "Zhège gēn nàge yīyàng.", vi: "Cái này giống cái kia." },
    ],
  },
  {
    id: "h3-06", level: 3, category: "comparison",
    pattern: "越来越...", name: "越来越... (ngày càng...)",
    explanation: "越来越 đứng trước tính từ hoặc động từ, nghĩa là ngày càng.",
    structure: "越来越 + Tính từ/Động từ",
    examples: [
      { chinese: "天气越来越冷了。", pinyin: "Tiānqì yuèláiyuè lěng le.", vi: "Thời tiết ngày càng lạnh." },
      { chinese: "他中文越来越好。", pinyin: "Tā Zhōngwén yuèláiyuè hǎo.", vi: "Tiếng Trung của anh ấy ngày càng giỏi." },
    ],
  },
  {
    id: "h3-07", level: 3, category: "conjunctions",
    pattern: "如果...就...", name: "如果...就... (nếu... thì...)",
    explanation: "如果 nêu điều kiện, còn 就 nêu kết quả.",
    structure: "如果 + Điều kiện, (Chủ ngữ) + 就 + Kết quả",
    examples: [
      { chinese: "如果明天下雨，我就不去了。", pinyin: "Rúguǒ míngtiān xià yǔ, wǒ jiù bú qù le.", vi: "Nếu mai trời mưa, tôi sẽ không đi nữa." },
      { chinese: "如果你有时间，就来我家吧。", pinyin: "Rúguǒ nǐ yǒu shíjiān, jiù lái wǒ jiā ba.", vi: "Nếu bạn có thời gian thì đến nhà tôi chơi nhé." },
    ],
  },
  {
    id: "h3-08", level: 3, category: "conjunctions",
    pattern: "不但...而且...", name: "不但...而且... (không những... mà còn...)",
    explanation: "不但 nêu ý thứ nhất, còn 而且 bổ sung thêm ý thứ hai.",
    structure: "不但 + A, 而且 + B",
    examples: [
      { chinese: "她不但漂亮，而且聪明。", pinyin: "Tā búdàn piàoliang, érqiě cōngming.", vi: "Cô ấy không những xinh đẹp mà còn thông minh." },
      { chinese: "不但便宜，而且好吃。", pinyin: "Búdàn piányi, érqiě hǎochī.", vi: "Không những rẻ mà còn ngon." },
    ],
  },
  {
    id: "h3-09", level: 3, category: "adverbs",
    pattern: "又...又...", name: "又...又... (vừa... vừa...)",
    explanation: "Diễn tả một người hoặc sự vật có hai đặc điểm cùng lúc.",
    structure: "又 + Tính từ 1 + 又 + Tính từ 2",
    examples: [
      { chinese: "这个菜又便宜又好吃。", pinyin: "Zhège cài yòu piányi yòu hǎochī.", vi: "Món ăn này vừa rẻ vừa ngon." },
      { chinese: "她又唱又跳。", pinyin: "Tā yòu chàng yòu tiào.", vi: "Cô ấy vừa hát vừa nhảy." },
    ],
  },
  {
    id: "h3-10", level: 3, category: "special-structures",
    pattern: "连...都/也...", name: "连...都/也... (ngay cả... cũng...)",
    explanation: "连...都/也 nhấn mạnh điều bất ngờ hoặc ở mức độ cao.",
    structure: "连 + Danh từ + 都/也 + Động từ",
    examples: [
      { chinese: "他连一个字都不认识。", pinyin: "Tā lián yí gè zì dōu bú rènshi.", vi: "Anh ấy ngay cả một chữ cũng không biết." },
      { chinese: "连小孩也知道。", pinyin: "Lián xiǎohái yě zhīdào.", vi: "Ngay cả trẻ con cũng biết." },
    ],
  },
  {
    id: "h3-11", level: 3, category: "special-structures",
    pattern: "是...的", name: "是...的 (nhấn mạnh)",
    explanation: "Dùng để nhấn mạnh thời gian, địa điểm, cách thức hoặc mục đích của một hành động đã xảy ra.",
    structure: "Chủ ngữ + 是 + (Chi tiết) + Động từ + 的",
    examples: [
      { chinese: "你是什么时候来的？", pinyin: "Nǐ shì shénme shíhou lái de?", vi: "Bạn đến khi nào vậy?" },
      { chinese: "我是坐飞机来的。", pinyin: "Wǒ shì zuò fēijī lái de.", vi: "Tôi đi bằng máy bay đến." },
    ],
  },
  {
    id: "h3-12", level: 3, category: "time",
    pattern: "一...就...", name: "一...就... (vừa... đã...)",
    explanation: "一 + Động từ 1 + 就 + Động từ 2 nghĩa là ngay khi việc 1 xảy ra thì việc 2 diễn ra liền sau đó.",
    structure: "Chủ ngữ + 一 + Động từ 1 + 就 + Động từ 2",
    examples: [
      { chinese: "我一回家就吃饭。", pinyin: "Wǒ yī huí jiā jiù chīfàn.", vi: "Tôi vừa về đến nhà là ăn cơm." },
      { chinese: "他一看书就睡觉。", pinyin: "Tā yī kàn shū jiù shuìjiào.", vi: "Anh ấy vừa đọc sách là ngủ." },
    ],
  },
  {
    id: "h3-13", level: 3, category: "adverbs",
    pattern: "再/又", name: "再 và 又 (lại)",
    explanation: "再 dùng cho việc lặp lại trong tương lai, còn 又 dùng cho việc lặp lại đã xảy ra.",
    structure: "Chủ ngữ + 再/又 + Động từ",
    examples: [
      { chinese: "请再说一次。", pinyin: "Qǐng zài shuō yī cì.", vi: "Xin hãy nói lại một lần nữa." },
      { chinese: "他又迟到了。", pinyin: "Tā yòu chídào le.", vi: "Anh ấy lại đến muộn rồi." },
    ],
  },
  {
    id: "h3-14", level: 3, category: "particles",
    pattern: "着", name: "着 (trạng thái tiếp diễn)",
    explanation: "着 biểu thị trạng thái còn kéo dài sau khi một hành động đã tạo ra kết quả.",
    structure: "Động từ + 着",
    examples: [
      { chinese: "门开着呢。", pinyin: "Mén kāi zhe ne.", vi: "Cửa đang mở đấy." },
      { chinese: "他穿着一件红衣服。", pinyin: "Tā chuān zhe yī jiàn hóng yīfu.", vi: "Anh ấy mặc một chiếc áo đỏ." },
    ],
  },
  {
    id: "h3-15", level: 3, category: "conjunctions",
    pattern: "除了...以外", name: "除了...以外 (ngoài... ra)",
    explanation: "除了...以外 nghĩa là ngoài... ra hoặc trừ... ra, tùy ngữ cảnh; thường đi với 都 hoặc 也.",
    structure: "除了 + X + 以外, Chủ ngữ + 都/也 + Động từ",
    examples: [
      { chinese: "除了中文以外，他也会说日语。", pinyin: "Chúle Zhōngwén yǐwài, tā yě huì shuō Rìyǔ.", vi: "Ngoài tiếng Trung ra, anh ấy còn biết nói tiếng Nhật." },
      { chinese: "除了他以外，大家都去了。", pinyin: "Chúle tā yǐwài, dàjiā dōu qù le.", vi: "Trừ anh ấy ra, mọi người đều đã đi." },
    ],
  },
];
