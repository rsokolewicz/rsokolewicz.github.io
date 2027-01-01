// LESSON 3 DATA

const LESSON_3 = {
  id: 3,
  title: "Language & Nationality",
  subtitle: "Lesson 3 · 19 words",
  locked: false,
  dialogues: [
    {
      id: 1,
      lines: [
        { speaker: "A", viet: "Chào chị!", eng: "Hello!" },
        { speaker: "B", viet: "Chào anh! Anh biết tiếng Việt à?", eng: "Hello! Do you know Vietnamese?" },
        { speaker: "A", viet: "Tôi biết tiếng Việt rất ít.", eng: "I know very little Vietnamese." },
        { speaker: "A", viet: "Tôi học tiếng Việt ở Trường tiếng Việt Sài Gòn.", eng: "I study Vietnamese at the Saigon Vietnamese Language School." },
        { speaker: "A", viet: "Tôi là sinh viên năm thứ nhất ở Đại học Quốc gia thành phố Hồ Chí Minh.", eng: "I am a first-year student at Hồ Chí Minh City National University." },
        { speaker: "B", viet: "Ai dạy các anh tiếng Việt?", eng: "Who teaches you Vietnamese?" },
        { speaker: "A", viet: "Hai cô giáo và một thầy giáo người Việt. Tiếng Việt khó lắm.", eng: "Two female teachers and one male teacher who are Vietnamese. Vietnamese is very difficult." },
        { speaker: "B", viet: "Tiếng Anh cũng rất khó.", eng: "English is also very difficult." },
        { speaker: "A", viet: "Chị nói tiếng Anh giỏi lắm.", eng: "You speak English very well." },
        { speaker: "B", viet: "Anh khen tôi quá lời!", eng: "You are flattering me too much!" },
      ]
    },
    {
      id: 2,
      lines: [
        { speaker: "A", viet: "Năm nay cậu học ngoại ngữ nào? Tiếng Pháp hay tiếng Đức?", eng: "What foreign language are you studying this year? French or German?" },
        { speaker: "B", viet: "Năm nay mình định học tiếng Tây Ban Nha.", eng: "This year I plan to study Spanish." },
        { speaker: "B", viet: "Nhiều người nói tiếng Pháp và tiếng Đức khó lắm.", eng: "Many people say French and German are very difficult." },
        { speaker: "A", viet: "Còn tiếng Tây Ban Nha thế nào?", eng: "And what about Spanish?" },
        { speaker: "B", viet: "Tiếng Tây Ban Nha không khó lắm.", eng: "Spanish is not that difficult." },
      ]
    },
  ],
  grammar: [
    {
      num: 1,
      title: "ít and nhiều — quantity words",
      frame: null,
      body: "<em>Ít</em> means \"few, little\" and <em>nhiều</em> means \"many, much.\" They can precede a noun (with no classifier needed between them and the noun) or follow a verb to modify it.",
      examples: [
        { viet: "Tôi biết tiếng Việt rất ít.", eng: "I know very little Vietnamese." },
        { viet: "Nhiều người nói tiếng Pháp và tiếng Đức khó lắm.", eng: "Many people say French and German are very difficult." },
        { viet: "biết ít / biết nhiều", eng: "to know little / to know much" },
      ]
    },
    {
      num: 2,
      title: "Ordinal numbers with thứ",
      frame: "thứ + number  (exception: thứ nhất = 1st, thứ tư = 4th)",
      body: "Ordinal numbers are formed by placing <strong>thứ</strong> before a cardinal number. The exceptions are: <em>một</em> (one) is replaced by <em>nhất</em> for \"first,\" and <em>bốn</em> (four) is replaced by <em>tư</em> for \"fourth.\"",
      examples: [
        { viet: "Tôi là sinh viên năm thứ nhất.", eng: "I am a first-year student (freshman)." },
        { viet: "thứ hai, thứ ba, thứ tư, thứ năm", eng: "second, third, fourth, fifth" },
      ]
    },
    {
      num: 3,
      title: "Plural markers các and những",
      frame: null,
      body: "Both <strong>các</strong> and <strong>những</strong> mark plurality. <em>Các</em> implies the entire set is involved, while <em>những</em> refers to a certain portion of a larger set. Only <em>các</em> is used before personal pronouns in direct address (e.g. <em>Chào các anh các chị!</em>), and in most cases only <em>những</em> is used with <em>người</em>.",
      examples: [
        { viet: "Ai dạy các anh tiếng Việt?", eng: "Who teaches you (all) Vietnamese?" },
        { viet: "các sinh viên", eng: "the students (all of them)" },
        { viet: "những người Pháp ấy", eng: "those French people (some of them)" },
      ]
    },
    {
      num: 4,
      title: "Adverbs of degree: rất, lắm, quá",
      frame: "rất + adj/verb  |  adj/verb + lắm  |  adj/verb + quá",
      body: "<strong>Rất</strong> precedes the adjective or verb and denotes a moderate degree (\"quite, very\"). <strong>Lắm</strong> follows and indicates a greater degree (\"very\"). <strong>Quá</strong> follows and indicates an extreme or excessive degree (\"extremely\"). In negative sentences and <em>có…không</em> questions, <em>rất</em> and <em>quá</em> are replaced by <em>lắm</em>.",
      examples: [
        { viet: "Tiếng Việt khó lắm.", eng: "Vietnamese is very difficult." },
        { viet: "Chị nói tiếng Anh giỏi lắm.", eng: "You speak English very well." },
        { viet: "Anh khen tôi quá lời!", eng: "You are flattering me too much!" },
        { viet: "Tiếng Anh cũng rất khó.", eng: "English is also very difficult." },
      ]
    },
    {
      num: 5,
      title: "hay meaning \"or\"",
      frame: "A hay [là] B?",
      body: "<strong>Hay [là]</strong> means \"or\" and can also function as an interrogative word asking for a choice between two alternatives. When a question contains <em>hay</em>, the <em>có…không</em> interrogative frame is not used.",
      examples: [
        { viet: "Năm nay cậu học ngoại ngữ nào? Tiếng Pháp hay tiếng Đức?", eng: "What foreign language are you studying this year? French or German?" },
        { viet: "Bố đọc sách hay nghỉ?", eng: "Does father read a book or rest?" },
      ]
    },
    {
      num: 6,
      title: "[như] thế nào — \"what is it like? / how?\"",
      frame: "noun group + [như] thế nào?  |  verb + [như] thế nào?",
      body: "The interrogative word <strong>[như] thế nào</strong> meaning \"what, how\" is placed after a noun group (without <em>là</em>) or after a verb to ask about quality or manner.",
      examples: [
        { viet: "Còn tiếng Tây Ban Nha thế nào?", eng: "And what about Spanish?" },
        { viet: "Ngôi nhà này [như] thế nào?", eng: "What is this house like?" },
        { viet: "Hà vẽ [như] thế nào?", eng: "How does Hà draw?" },
      ]
    },
    {
      num: 7,
      title: "Adjective modifying a verb (adverbial use)",
      frame: "verb + adjective",
      body: "When an adjective modifies a verb (functioning like an adverb in English), it follows the verb or verb group.",
      examples: [
        { viet: "Chị nói tiếng Anh giỏi lắm.", eng: "You speak English very well." },
        { viet: "vẽ đẹp", eng: "to draw beautifully" },
        { viet: "hát hay", eng: "to sing well" },
        { viet: "nói tiếng Việt giỏi", eng: "to speak Vietnamese well" },
      ]
    },
    {
      num: 8,
      title: "cũng — \"also, too\"",
      frame: "Subject + cũng + predicate",
      body: "<strong>Cũng</strong> meaning \"also, too\" always precedes the predicate. In negative sentences, <em>cũng không</em> is equivalent to English \"either.\"",
      examples: [
        { viet: "Tiếng Anh cũng rất khó.", eng: "English is also very difficult." },
        { viet: "Tôi cũng là sinh viên.", eng: "I am also a student." },
        { viet: "Tôi cũng không biết tiếng Nhật.", eng: "I do not know Japanese either." },
      ]
    },
    {
      num: 9,
      title: "\"And\" in Vietnamese: và vs. còn",
      frame: null,
      body: "<strong>Và</strong> is used when listing several items in a series (no serial comma before <em>và</em>). <strong>Còn</strong> is used conversationally when the subject changes, equivalent to \"and\" in the sense of \"as for, what about.\"",
      examples: [
        { viet: "Hai cô giáo và một thầy giáo người Việt.", eng: "Two female teachers and one male teacher who are Vietnamese." },
        { viet: "Còn tiếng Tây Ban Nha thế nào?", eng: "And what about Spanish?" },
        { viet: "Cám ơn anh, tôi khoẻ. Còn anh thế nào?", eng: "Thank you, I am fine. And you?" },
      ]
    },
  ],
  culture: {
    note: "Vietnamese is the official language of Vietnam. The Hanoi dialect and the Saigon dialect are the two major dialects. Central Vietnam has many additional dialects due to its long coastline, yet native speakers of different dialects have no difficulty understanding one another. Central television, radio, and newspapers use the Hanoi dialect.",
    saying: {
      viet: "Có công mài sắt có ngày nên kim.",
      eng: "If one polishes iron long enough, some day it will become a needle. [Practice makes perfect.]"
    }
  }
};

const VOCAB_3 = [
  // Dialogue 1 vocabulary
  { id: "it", word: "ít", eng: "little, few", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Tôi biết tiếng Việt rất ít.", eng: "I know very little Vietnamese." },
    ]
  },
  { id: "nam_year", word: "năm", eng: "year", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Tôi là sinh viên năm thứ nhất.", eng: "I am a first-year student." },
    ]
  },
  { id: "thu_nhat", word: "thứ nhất", eng: "first (ordinal)", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Tôi là sinh viên năm thứ nhất ở Đại học Quốc gia thành phố Hồ Chí Minh.", eng: "I am a first-year student at Hồ Chí Minh City National University." },
    ]
  },
  { id: "sinh_vien", word: "sinh viên", eng: "university student", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Tôi là sinh viên năm thứ nhất.", eng: "I am a first-year student." },
    ]
  },
  { id: "thanh_pho", word: "thành phố", eng: "city", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Đại học Quốc gia thành phố Hồ Chí Minh", eng: "Hồ Chí Minh City National University" },
    ]
  },
  { id: "dai_hoc_quoc_gia", word: "Đại học Quốc gia", eng: "National University", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Tôi là sinh viên năm thứ nhất ở Đại học Quốc gia thành phố Hồ Chí Minh.", eng: "I am a first-year student at Hồ Chí Minh City National University." },
    ]
  },
  { id: "day", word: "dạy", eng: "to teach", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Ai dạy các anh tiếng Việt?", eng: "Who teaches you Vietnamese?" },
    ]
  },
  { id: "cac", word: "các", eng: "plural marker (all of a set)", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Ai dạy các anh tiếng Việt?", eng: "Who teaches you (all) Vietnamese?" },
    ]
  },
  { id: "gioi", word: "giỏi", eng: "good; well (skilled)", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Chị nói tiếng Anh giỏi lắm.", eng: "You speak English very well." },
    ]
  },
  { id: "lam", word: "lắm", eng: "very (follows adjective/verb)", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Tiếng Việt khó lắm.", eng: "Vietnamese is very difficult." },
    ]
  },
  { id: "khen", word: "khen", eng: "to praise, to compliment", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Anh khen tôi quá lời!", eng: "You are flattering me too much!" },
    ]
  },
  { id: "qua", word: "quá", eng: "very; excessively (follows adjective/verb)", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Anh khen tôi quá lời!", eng: "You are flattering me too much!" },
    ]
  },
  { id: "qua_loi", word: "quá lời", eng: "to flatter excessively", lesson: 3, dialogue: 1,
    examples: [
      { viet: "Anh khen tôi quá lời!", eng: "You are flattering me too much!" },
    ]
  },
  // Dialogue 2 vocabulary
  { id: "nam_nay", word: "năm nay", eng: "this year", lesson: 3, dialogue: 2,
    examples: [
      { viet: "Năm nay cậu học ngoại ngữ nào?", eng: "What foreign language are you studying this year?" },
    ]
  },
  { id: "cau", word: "cậu", eng: "you (familiar, among peers)", lesson: 3, dialogue: 2,
    examples: [
      { viet: "Năm nay cậu học ngoại ngữ nào? Tiếng Pháp hay tiếng Đức?", eng: "What foreign language are you studying this year? French or German?" },
    ]
  },
  { id: "ngoai_ngu", word: "ngoại ngữ", eng: "foreign language", lesson: 3, dialogue: 2,
    examples: [
      { viet: "Năm nay cậu học ngoại ngữ nào?", eng: "What foreign language are you studying this year?" },
    ]
  },
  { id: "hay_or", word: "hay", eng: "or (choice); also: interesting, good", lesson: 3, dialogue: 2,
    examples: [
      { viet: "Tiếng Pháp hay tiếng Đức?", eng: "French or German?" },
    ]
  },
  { id: "minh", word: "mình", eng: "I (familiar, used among close friends)", lesson: 3, dialogue: 2,
    examples: [
      { viet: "Năm nay mình định học tiếng Tây Ban Nha.", eng: "This year I plan to study Spanish." },
    ]
  },
  { id: "dinh", word: "định", eng: "to plan, to intend", lesson: 3, dialogue: 2,
    examples: [
      { viet: "Năm nay mình định học tiếng Tây Ban Nha.", eng: "This year I plan to study Spanish." },
    ]
  },
  { id: "the_nao", word: "thế nào", eng: "what, how (interrogative — what is it like?)", lesson: 3, dialogue: 2,
    examples: [
      { viet: "Còn tiếng Tây Ban Nha thế nào?", eng: "And what about Spanish?" },
    ]
  },
  { id: "nhieu", word: "nhiều", eng: "many, much", lesson: 3, dialogue: 2,
    examples: [
      { viet: "Nhiều người nói tiếng Pháp và tiếng Đức khó lắm.", eng: "Many people say French and German are very difficult." },
    ]
  },
  { id: "tay_ban_nha", word: "Tây Ban Nha", eng: "Spain; Spanish", lesson: 3, dialogue: 2,
    examples: [
      { viet: "Năm nay mình định học tiếng Tây Ban Nha.", eng: "This year I plan to study Spanish." },
    ]
  },
  { id: "phap", word: "Pháp", eng: "France; French", lesson: 3, dialogue: 2,
    examples: [
      { viet: "Tiếng Pháp hay tiếng Đức?", eng: "French or German?" },
    ]
  },
  { id: "duc", word: "Đức", eng: "Germany; German", lesson: 3, dialogue: 2,
    examples: [
      { viet: "Tiếng Pháp hay tiếng Đức?", eng: "French or German?" },
    ]
  },
  { id: "con", word: "còn", eng: "and (what about); still", lesson: 3, dialogue: 2,
    examples: [
      { viet: "Còn tiếng Tây Ban Nha thế nào?", eng: "And what about Spanish?" },
    ]
  },
];

const DRILLS_L3 = {
  // Drill A: Replace numbers with ít/nhiều
  A: {
    title: "Use ít or nhiều to replace numbers",
    instructions: "Replace the numbers in the following sentences with ít or nhiều. Classifiers are not used between ít/nhiều and countable nouns.",
    items: [
      { viet: "Anh ấy có mười cuốn sách hay.", blank: "ít", answer: "nhiều" },
      { viet: "Bài này có chín từ mới.", blank: "chín", answer: "nhiều" },
      { viet: "Cô Thu mua hai cái áo đẹp.", blank: "hai", answer: "ít" },
      { viet: "Phố này có ba ngôi nhà cao.", blank: "ba", answer: "ít" },
      { viet: "Bà mua mười quả chuối và hai quả dứa.", blank: "mười, hai", answer: "nhiều, ít" },
      { viet: "Hà vẽ năm con chim và ba con cá.", blank: "năm, ba", answer: "ít, ít" },
      { viet: "Thanh có bốn quyển từ điển mới.", blank: "bốn", answer: "ít" },
      { viet: "Họ có ba chiếc xe.", blank: "ba", answer: "ít" },
      { viet: "Phòng ấy có hai cái bàn và chín cái ghế.", blank: "hai, chín", answer: "ít, nhiều" },
      { viet: "Cây bưởi kia có mười quả.", blank: "mười", answer: "nhiều" },
      { viet: "Tôi có ba tờ báo và hai tờ tạp chí.", blank: "ba, hai", answer: "ít, ít" },
      { viet: "Quang nhớ mười từ khó.", blank: "mười", answer: "nhiều" },
      { viet: "Sinh viên học ba bài mới.", blank: "ba", answer: "ít" },
      { viet: "Tôi biết hai bác sĩ ở bệnh viện này.", blank: "hai", answer: "ít" },
      { viet: "Trường đại học này có sáu sinh viên Việt Nam.", blank: "sáu", answer: "ít" },
      { viet: "Thắng mua bảy cái bút tốt.", blank: "bảy", answer: "ít" },
      { viet: "Phố kia có tám cây cao.", blank: "tám", answer: "ít" },
      { viet: "Lớp ấy có chín sinh viên.", blank: "chín", answer: "nhiều" },
      { viet: "Hiệu đó bán sáu chiếc xe cũ.", blank: "sáu", answer: "ít" },
    ]
  },
  // Drill B: Add ít or nhiều
  B: {
    title: "Add ít or nhiều to sentences",
    instructions: "Add the words ít or nhiều in the following sentences. Pay attention to their position.",
    items: [
      { viet: "Anh ấy ngủ.", blank: "ngủ", answer: "ít" },
      { viet: "Họ có sách.", blank: "sách", answer: "nhiều" },
      { viet: "Bố đọc báo và tạp chí tiếng Anh và tiếng Pháp.", blank: "báo", answer: "nhiều" },
      { viet: "Bà ấy nói.", blank: "nói", answer: "ít" },
      { viet: "Mẹ mua cam và xoài.", blank: "cam", answer: "nhiều" },
      { viet: "Sinh viên lớp ấy học.", blank: "học", answer: "nhiều" },
      { viet: "Họ nghỉ.", blank: "nghỉ", answer: "ít" },
      { viet: "Hà nhớ từ mới.", blank: "nhớ", answer: "nhiều" },
      { viet: "Ông ăn cơm.", blank: "ăn", answer: "nhiều" },
      { viet: "Phố này có nhà đẹp.", blank: "nhà", answer: "nhiều" },
      { viet: "Ở đây mưa.", blank: "mưa", answer: "ít" },
      { viet: "Họ uống bia.", blank: "uống", answer: "nhiều" },
      { viet: "Cây dừa kia có quả.", blank: "quả", answer: "nhiều" },
      { viet: "Ông ấy làm việc.", blank: "làm", answer: "nhiều" },
      { viet: "Mẹ lo.", blank: "lo", answer: "ít" },
    ]
  },
  // Drill C: Ordinal numbers
  C: {
    title: "Fill in ordinal numbers",
    instructions: "Fill in the blanks with the ordinal numbers (thứ nhất, thứ hai, etc.)",
    items: [
      { viet: "Họ học năm ___.", number: "3", answer: "thứ ba" },
      { viet: "Bài ___.", number: "1", answer: "thứ nhất" },
      { viet: "Bài ___.", number: "2", answer: "thứ hai" },
      { viet: "Chúng tôi học tiếng Việt tháng ___.", number: "3", answer: "thứ ba" },
      { viet: "Lớp tiếng Việt năm ___.", number: "2", answer: "thứ hai" },
      { viet: "Lớp tiếng Việt năm ___.", number: "3", answer: "thứ ba" },
      { viet: "Thày giáo hỏi hai câu. Câu ___.", number: "1", answer: "thứ nhất" },
      { viet: "Thày giáo hỏi hai câu. Câu ___.", number: "2", answer: "thứ hai" },
      { viet: "Đây là lần ___.", number: "2", answer: "thứ hai" },
      { viet: "Anh Jeff đi Hà Nội lần ___.", number: "3", answer: "thứ ba" },
      { viet: "Cô ấy học năm ___.", number: "4", answer: "thứ tư" },
      { viet: "Cô ấy học năm ___.", number: "1", answer: "thứ nhất" },
      { viet: "Cô ấy học năm ___.", number: "2", answer: "thứ hai" },
      { viet: "Cô ấy học năm ___.", number: "3", answer: "thứ ba" },
      { viet: "Cô ấy học năm ___.", number: "4", answer: "thứ tư" },
      { viet: "Đây là chiếc ô tô ___.", number: "2", answer: "thứ hai" },
    ]
  },
  // Drill D: Numbers with những/các
  D: {
    title: "Use numbers with những or các",
    instructions: "Change the following sentences using numbers and những or các. Pay attention to the position of classifiers.",
    items: [
      { viet: "Đó là cây dừa. (bốn)", blank: "bốn", answer: "Đó là bốn cây dừa." },
      { viet: "Tôi thích quyển sách này. (ba)", blank: "ba", answer: "Tôi thích ba quyển sách này." },
      { viet: "Đây là sinh viên Pháp. (năm)", blank: "năm", answer: "Đây là năm sinh viên Pháp." },
      { viet: "Từ mới rất khó. (mười)", blank: "mười", answer: "Mười từ mới rất khó." },
      { viet: "Tạp chí ấy hay. (ba)", blank: "ba", answer: "Ba tạp chí ấy hay." },
      { viet: "Nhà ở đây cao. (hai)", blank: "hai", answer: "Hai ngôi nhà ở đây cao." },
      { viet: "Chiếc xe ấy mầu trắng. (bốn)", blank: "bốn", answer: "Bốn chiếc xe ấy mầu trắng." },
      { viet: "Người Pháp này biết tiếng Đức. (sáu)", blank: "sáu", answer: "Sáu người Pháp này biết tiếng Đức." },
      { viet: "Bệnh viện ấy có bác sĩ giỏi. (nhiều)", blank: "nhiều", answer: "Bệnh viện ấy có nhiều bác sĩ giỏi." },
    ]
  },
  // Drill E: Fill in những or các
  E: {
    title: "Fill in những or các",
    instructions: "Fill in the blanks with những or các.",
    items: [
      { viet: "Chào ___ bà!", blank: "bà", answer: "các" },
      { viet: "___ người Nhật ấy làm việc ở bệnh viện.", blank: "người", answer: "Những" },
      { viet: "Chào ___ anh ___ chị!", blank: "anh, chị", answer: "các, các" },
      { viet: "Chào ___ ông! ___ ông có khoẻ không?", blank: "ông", answer: "các" },
      { viet: "___ cô có biết anh ấy không?", blank: "cô", answer: "Các" },
      { viet: "Họ không hiểu ___ người Ý ấy nói gì.", blank: "người", answer: "những" },
      { viet: "___ anh có muốn nghe nhạc không?", blank: "anh", answer: "Các" },
      { viet: "Xin lỗi ___ ông ___ bà, ___ ông ___ bà là người Trung Quốc, phải không?", blank: "ông, bà, ông, bà", answer: "các, các, các, các" },
      { viet: "___ người ấy làm việc ở đây.", blank: "người", answer: "Những" },
      { viet: "___ ông có báo mới không?", blank: "ông", answer: "Các" },
      { viet: "Cám ơn ___ anh!", blank: "anh", answer: "các" },
      { viet: "___ cô có thích chiếc áo này không?", blank: "cô", answer: "Các" },
      { viet: "___ lớp ở trường này học tiếng Tây Ban Nha.", blank: "lớp", answer: "Các" },
      { viet: "___ người Anh ấy là ai?", blank: "người", answer: "Những" },
      { viet: "___ anh ___ chị muốn nghỉ à?", blank: "anh, chị", answer: "các, các" },
      { viet: "Tôi thích ___ chiếc áo đỏ này, còn ___ chiếc kia tôi không thích lắm.", blank: "chiếc, chiếc", answer: "những, những" },
      { viet: "___ anh có quen bà ấy không?", blank: "anh", answer: "Các" },
      { viet: "___ từ mới dễ lắm!", blank: "từ", answer: "Những" },
      { viet: "___ cô ấy là sinh viên trường này, phải không?", blank: "cô", answer: "Các" },
      { viet: "___ cuốn từ điển ấy cũ quá!", blank: "cuốn", answer: "Những" },
    ]
  },
  // Drill F: Adverbs rất, lắm, quá
  F: {
    title: "Add rất, lắm, quá",
    instructions: "Add the adverbs rất, lắm and quá in the following sentences. Pay attention to their position and the type of sentences.",
    items: [
      { viet: "Họ thích nghe nhạc Mozart.", blank: "thích", answer: "lắm" },
      { viet: "Trường đại học ấy có lớn không?", blank: "lớn", answer: "lắm" },
      { viet: "Dứa Hawai'i ngon.", blank: "ngon", answer: "lắm" },
      { viet: "Mưa to.", blank: "to", answer: "lắm" },
      { viet: "Hà sợ chó.", blank: "sợ", answer: "lắm" },
      { viet: "Ngôi nhà ấy đẹp.", blank: "đẹp", answer: "quá" },
      { viet: "Cái bàn này không nặng.", blank: "nặng", answer: "lắm" },
      { viet: "Bà ấy yêu con.", blank: "yêu", answer: "lắm" },
      { viet: "Ở đây có nhiều hoa đẹp.", blank: "đẹp", answer: "lắm" },
      { viet: "Người Đức thích uống bia.", blank: "thích", answer: "lắm" },
      { viet: "Tiếng Nhật khó.", blank: "khó", answer: "quá" },
      { viet: "Tôi không thích cuốn sách này.", blank: "thích", answer: "lắm" },
      { viet: "Nhiều người sợ lái xe ở Boston.", blank: "sợ", answer: "lắm" },
      { viet: "Cây dừa ấy cao.", blank: "cao", answer: "lắm" },
      { viet: "Bố mẹ lo.", blank: "lo", answer: "lắm" },
      { viet: "Ông ấy không khoẻ.", blank: "khoẻ", answer: "lắm" },
    ]
  },
  // Drill G: Positive and negative answers with adverbs
  G: {
    title: "Give positive and negative answers",
    instructions: "Give both the positive and negative answers to the following questions using rất, lắm and quá.",
    items: [
      { question: "Anh/chị có thích đọc báo không?", positive: "Thích", negative: "Không thích" },
      { question: "Bài này khó lắm, phải không?", positive: "Khó lắm", negative: "Không khó lắm" },
      { question: "Anh/chị thích uống bia à?", positive: "Thích", negative: "Không thích" },
      { question: "Lớp ấy có nhiều sinh viên không?", positive: "Nhiều", negative: "Ít" },
      { question: "Anh ấy học ít, phải không?", positive: "Học ít", negative: "Học nhiều" },
      { question: "Xoài Việt Nam có ngon không?", positive: "Ngon", negative: "Không ngon" },
      { question: "Cô ấy thích đi xe đạp à?", positive: "Thích", negative: "Không thích" },
      { question: "Bệnh viện ấy có nhiều bác sĩ giỏi, phải không?", positive: "Nhiều", negative: "Ít" },
      { question: "Bà ấy sợ đi máy bay, phải không?", positive: "Sợ", negative: "Không sợ" },
      { question: "Bài đó có nhiều từ mới không?", positive: "Nhiều", negative: "Ít" },
      { question: "Cô ấy thích chó và mèo à?", positive: "Thích", negative: "Không thích" },
      { question: "Anh/chị có thích ăn cơm Việt Nam không?", positive: "Thích", negative: "Không thích" },
      { question: "Xe ô tô Anh có đắt không?", positive: "Đắt", negative: "Rẻ" },
      { question: "Anh/chị có thích uống bia không?", positive: "Thích", negative: "Không thích" },
    ]
  },
  // Drill H: Yes/no with hay
  H: {
    title: "Answer with hay (or)",
    instructions: "Answer the following questions.",
    items: [
      { question: "Cái áo ấy cũ hay mới?", answer: "mới" },
      { question: "Ngôi nhà kia đẹp hay xấu?", answer: "đẹp" },
      { question: "Chiếc xe này đắt hay rẻ?", answer: "rẻ" },
      { question: "Cô Hà hay cô Nga dậy tiếng Việt?", answer: "cô Hà" },
      { question: "Tờ báo ấy cũ hay mới?", answer: "mới" },
      { question: "Bà nói to hay nhỏ?", answer: "nhỏ" },
      { question: "Toà nhà ấy cao hay thấp?", answer: "thấp" },
      { question: "Thắng vẽ đẹp hay xấu?", answer: "đẹp" },
      { question: "Cuốn từ điển ấy cũ hay mới?", answer: "cũ" },
      { question: "Dũng trả lời đúng hay sai?", answer: "đúng" },
      { question: "Bác sĩ Dung hay kỹ sư Dũng mua nhà?", answer: "kỹ sư Dũng" },
      { question: "Đấy là gì: báo hay tạp chí?", answer: "tạp chí" },
      { question: "Bài tập này khó hay dễ?", answer: "dễ" },
      { question: "Ai trả lời đúng: Lan hay Phương?", answer: "Lan" },
      { question: "Kia là cây cam hay cây chanh?", answer: "cây chanh" },
      { question: "Ai mở cửa cho bà: bố hay mẹ?", answer: "mẹ" },
      { question: "Cô giáo hỏi từ mới hay từ cũ?", answer: "từ mới" },
      { question: "Ai nói tiếng Việt hay: anh John hay anh Jeff?", answer: "anh Jeff" },
      { question: "Ai có quyển từ điển Việt-Anh mới: cô Nga hay cô Thuý?", answer: "cô Thuý" },
      { question: "Chiếc xe máy kia cũ hay mới?", answer: "mới" },
    ]
  },
  // Drill I: Answer with thế nào
  I: {
    title: "Answer questions with thế nào",
    instructions: "Complete the answers using the given words.",
    items: [
      { question: "Ngôi nhà kia như thế nào?", hint: "đẹp", answer: "đẹp" },
      { question: "Quả dừa ấy thế nào?", hint: "ngon", answer: "ngon" },
      { question: "Tờ tạp chí này thế nào?", hint: "hay", answer: "hay" },
      { question: "Bài tập ấy như thế nào?", hint: "khó", answer: "khó" },
      { question: "Cô Thuý thế nào?", hint: "trẻ và đẹp", answer: "trẻ và đẹp" },
      { question: "Hai cuốn từ điển này như thế nào?", hint: "cũ", answer: "cũ" },
      { question: "Hoà trả lời thế nào?", hint: "đúng", answer: "đúng" },
      { question: "Chiếc ô tô đó như thế nào?", hint: "đắt", answer: "đắt" },
      { question: "Cái bàn và sáu cái ghế ấy thế nào?", hint: "to", answer: "to" },
      { question: "Cô Thu nói tiếng Anh như thế nào?", hint: "hay", answer: "hay" },
      { question: "Kỹ sư Hải thế nào?", hint: "rất giỏi", answer: "rất giỏi" },
      { question: "Thắng vẽ như thế nào?", hint: "xấu", answer: "xấu" },
      { question: "Hai cái áo mới này thế nào?", hint: "đẹp", answer: "đẹp" },
      { question: "Toà nhà ấy như thế nào?", hint: "rất cao", answer: "rất cao" },
      { question: "Ba quả dứa đó thế nào?", hint: "nhỏ", answer: "nhỏ" },
      { question: "Ông bác sĩ ấy như thế nào?", hint: "tốt", answer: "tốt" },
      { question: "Bà nói thế nào?", hint: "to", answer: "to" },
      { question: "Dũng học thế nào?", hint: "giỏi", answer: "giỏi" },
      { question: "Bố mẹ thế nào?", hint: "khoẻ", answer: "khoẻ" },
    ]
  },
  // Drill J: Ask questions with thế nào
  J: {
    title: "Form questions with thế nào",
    instructions: "Ask questions referring to the underlined words using [như] thế nào?",
    items: [
      { statement: "Ba cái áo và hai cái quần ấy mới.", answer: "Ba cái áo và hai cái quần ấy thế nào?" },
      { statement: "Quả dừa ấy ngon.", answer: "Quả dừa ấy thế nào?" },
      { statement: "Tờ báo kia hay.", answer: "Tờ báo kia thế nào?" },
      { statement: "Chiếc ô tô ấy rất đắt.", answer: "Chiếc ô tô ấy thế nào?" },
      { statement: "Ngôi nhà này đẹp.", answer: "Ngôi nhà này thế nào?" },
      { statement: "Cây chuối ấy nhiều quả.", answer: "Cây chuối ấy thế nào?" },
      { statement: "Quyển từ điển ấy rất cũ.", answer: "Quyển từ điển ấy thế nào?" },
      { statement: "Cô Hà trẻ.", answer: "Cô Hà thế nào?" },
      { statement: "Cái ô ấy xấu.", answer: "Cái ô ấy thế nào?" },
      { statement: "Chiếc xe đạp kia rẻ.", answer: "Chiếc xe đạp kia thế nào?" },
      { statement: "Dũng vẽ rất đẹp.", answer: "Dũng vẽ thế nào?" },
      { statement: "Cô giáo hỏi rõ.", answer: "Cô giáo hỏi thế nào?" },
      { statement: "Cái bàn ấy to.", answer: "Cái bàn ấy thế nào?" },
      { statement: "Cô Nga hát hay.", answer: "Cô Nga hát thế nào?" },
      { statement: "Thắng học giỏi.", answer: "Thắng học thế nào?" },
      { statement: "Toà nhà ấy cao và đẹp.", answer: "Toà nhà ấy thế nào?" },
      { statement: "Ông Johnson nói tiếng Việt hay.", answer: "Ông Johnson nói tiếng Việt thế nào?" },
      { statement: "Hà trả lời đúng.", answer: "Hà trả lời thế nào?" },
      { statement: "Thầy giáo nói to và rõ.", answer: "Thầy giáo nói thế nào?" },
      { statement: "Tôi hiểu đúng.", answer: "Tôi hiểu thế nào?" },
    ]
  },
  // Drill K: Use cũng
  K: {
    title: "Use cũng to respond",
    instructions: "Use cũng to make responses to the following statements.",
    items: [
      { statement: "Những người Mỹ này biết tiếng Việt.", target: "những người Đức kia", answer: "Những người Đức kia cũng biết tiếng Việt." },
      { statement: "Toà nhà này mới.", target: "toà nhà ấy", answer: "Toà nhà ấy cũng mới." },
      { statement: "Cuốn sách đó không hay.", target: "cuốn này", answer: "Cuốn này cũng không hay." },
      { statement: "Chúng tôi là người Việt.", target: "họ", answer: "Họ cũng là người Việt." },
      { statement: "Tiến trả lời không đúng.", target: "Thanh", answer: "Thanh cũng trả lời không đúng." },
      { statement: "Người Mexico nói tiếng Tây Ban Nha.", target: "người Argentina", answer: "Người Argentina cũng nói tiếng Tây Ban Nha." },
      { statement: "Chiếc xe ô tô này tốt lắm.", target: "chiếc kia", answer: "Chiếc kia cũng tốt lắm." },
      { statement: "Chị ấy học tiếng Việt ở Đại học Quốc gia Hà Nội.", target: "chúng tôi", answer: "Chúng tôi cũng học tiếng Việt ở Đại học Quốc gia Hà Nội." },
      { statement: "Ông ấy không phải là kỹ sư.", target: "anh ấy", answer: "Anh ấy cũng không phải là kỹ sư." },
      { statement: "Lớp tiếng Việt có mười sinh viên.", target: "lớp tiếng Indonesia", answer: "Lớp tiếng Indonesia cũng có mười sinh viên." },
    ]
  },
  // Drill L: Fill in và or còn
  L: {
    title: "Fill in và or còn",
    instructions: "Fill in the blanks with và or còn.",
    items: [
      { viet: "Hiệu sách này bán sách tiếng Việt, tiếng Anh ___ tiếng Pháp.", answer: "và" },
      { viet: "Tôi là người Mỹ. ___ chị là người nước nào?", answer: "Còn" },
      { viet: "Họ học tiếng Việt ở Đại học Quốc gia Hà Nội. ___ chúng tôi học tiếng Việt ở Trường tiếng Việt Sài Gòn.", answer: "Còn" },
      { viet: "Bà ấy nói giỏi tiếng Nhật, ___ ông ấy nói giỏi tiếng Nga.", answer: "còn" },
      { viet: "Lớp tiếng Việt năm thứ nhất có chín sinh viên. ___ lớp năm thứ hai có năm sinh viên.", answer: "Còn" },
      { viet: "Hiệu này bán cơm Pháp ___ cơm Ý.", answer: "và" },
      { viet: "Năm thứ ba tôi học tiếng Lào, ___ năm thứ tư tôi học tiếng Khmer.", answer: "còn" },
      { viet: "Hải là bác sĩ, ___ Hà ___ Hiền là sinh viên.", answer: "còn, còn" },
      { viet: "Tôi thích đọc sách ở thư viện. ___ anh thế nào?", answer: "Còn" },
      { viet: "Họ đi Huế, Đà Nẵng ___ Nha Trang.", answer: "và" },
    ]
  }
};

const EXERCISES_L3 = [
  // ── SECTION 1: ít and nhiều ──────────────────────────────────────────────
  { type: "mc", question: "ít", questionSub: "What does this mean?", correct: "little, few", options: ["little, few", "many, much", "very", "or"], section: 1 },
  { type: "mc", question: "nhiều", questionSub: "What does this mean?", correct: "many, much", options: ["many, much", "little, few", "first", "to teach"], section: 1 },
  { type: "tf", viet: "Tôi biết tiếng Việt rất ít.", eng: "I know very little Vietnamese.", correct: true, section: 1 },
  // Drill A: replace the number with ít or nhiều
  { type: "fill", sentence: "Anh ấy có ___ cuốn sách hay.", blank: "nhiều", options: ["nhiều", "ít", "rất", "lắm"], eng: "He has ___ good books.", engBlank: "many", section: 1 },
  { type: "fill", sentence: "Cô Thu mua ___ cái áo đẹp.", blank: "ít", options: ["ít", "nhiều", "rất", "các"], eng: "Miss Thu buys ___ nice shirts.", engBlank: "few", section: 1 },
  { type: "fill", sentence: "Phố này có ___ ngôi nhà cao.", blank: "ít", options: ["ít", "nhiều", "rất", "lắm"], eng: "This street has ___ tall houses.", engBlank: "few", section: 1 },
  { type: "fill", sentence: "Bà mua ___ quả chuối và ít quả dứa.", blank: "nhiều", options: ["nhiều", "ít", "các", "những"], eng: "She buys ___ bananas and few pineapples.", engBlank: "many", section: 1 },
  { type: "fill", sentence: "Sinh viên học ___ bài mới.", blank: "ít", options: ["ít", "nhiều", "rất", "lắm"], eng: "The students study ___ new lessons.", engBlank: "few", section: 1 },
  { type: "fill", sentence: "Quang nhớ ___ từ khó.", blank: "nhiều", options: ["nhiều", "ít", "rất", "quá"], eng: "Quang remembers ___ difficult words.", engBlank: "many", section: 1 },
  // Drill B: add ít or nhiều — pay attention to position
  { type: "fill", sentence: "Anh ấy ngủ ___.", blank: "ít", options: ["ít", "nhiều", "lắm", "quá"], eng: "He sleeps ___.", engBlank: "little", section: 1 },
  { type: "fill", sentence: "Họ có ___ sách.", blank: "nhiều", options: ["nhiều", "ít", "rất", "quá"], eng: "They have ___ books.", engBlank: "many", section: 1 },
  { type: "fill", sentence: "Ông ấy làm việc ___.", blank: "nhiều", options: ["nhiều", "ít", "lắm", "các"], eng: "He works ___.", engBlank: "a lot", section: 1 },
  { type: "fill", sentence: "Mẹ lo ___.", blank: "ít", options: ["ít", "nhiều", "lắm", "rất"], eng: "Mother worries ___.", engBlank: "little", section: 1 },
  { type: "fill", sentence: "Hà nhớ ___ từ mới.", blank: "nhiều", options: ["nhiều", "ít", "rất", "hay"], eng: "Hà remembers ___ new words.", engBlank: "many", section: 1 },

  // ── SECTION 2: ordinal numbers with thứ ─────────────────────────────────
  { type: "mc", question: "thứ nhất", questionSub: "What ordinal number is this?", correct: "first", options: ["first", "second", "fourth", "fifth"], section: 2 },
  { type: "mc", question: "Which ordinal replaces 'bốn' (four)?", questionSub: "Exception rule — choose the correct form.", correct: "thứ tư", options: ["thứ tư", "thứ bốn", "thứ nhất", "thứ ba"], section: 2 },
  { type: "mc", question: "Which ordinal replaces 'một' (one)?", questionSub: "Exception rule — choose the correct form.", correct: "thứ nhất", options: ["thứ nhất", "thứ một", "thứ hai", "thứ ba"], section: 2 },
  // Drill C: fill in ordinal numbers
  { type: "fill", sentence: "Họ học năm ___.", blank: "thứ ba", options: ["thứ ba", "thứ nhất", "thứ hai", "thứ tư"], eng: "They study in year ___ (third).", engBlank: "three", section: 2 },
  { type: "fill", sentence: "Anh ấy là sinh viên năm ___.", blank: "thứ nhất", options: ["thứ nhất", "thứ hai", "thứ ba", "thứ tư"], eng: "He is a ___ year student (freshman).", engBlank: "first", section: 2 },
  { type: "fill", sentence: "Đây là lần ___ tôi đọc cuốn sách này.", blank: "thứ hai", options: ["thứ hai", "thứ nhất", "thứ ba", "thứ tư"], eng: "This is the ___ time I have read this book.", engBlank: "second", section: 2 },
  { type: "fill", sentence: "Cô ấy học năm ___ ở trường này.", blank: "thứ tư", options: ["thứ tư", "thứ nhất", "thứ hai", "thứ ba"], eng: "She is in her ___ year at this school.", engBlank: "fourth", section: 2 },
  { type: "fill", sentence: "Anh Jeff đi Hà Nội lần ___.", blank: "thứ ba", options: ["thứ ba", "thứ nhất", "thứ hai", "thứ tư"], eng: "Jeff is going to Hà Nội for the ___ time.", engBlank: "third", section: 2 },
  { type: "fill", sentence: "Thày giáo hỏi hai câu. Câu ___ dễ, nhưng câu ___ khó quá!", blank: "thứ nhất", options: ["thứ nhất", "thứ hai", "thứ ba", "thứ tư"], eng: "The teacher asks two questions. Question ___ is easy, but question two is very hard!", engBlank: "one (first)", section: 2 },
  { type: "tf", viet: "Tôi là sinh viên năm thứ nhất ở Đại học Quốc gia thành phố Hồ Chí Minh.", eng: "I am a first-year student at Hồ Chí Minh City National University.", correct: true, section: 2 },

  // ── SECTION 3: plural markers các and những ──────────────────────────────
  { type: "mc", question: "các", questionSub: "What is this word used for?", correct: "plural marker — all of a given set", options: ["plural marker — all of a given set", "plural marker — some of a set", "adverb of degree", "conjunction"], section: 3 },
  { type: "fill", sentence: "Chào ___ bà!", blank: "các", options: ["các", "những", "rất", "ít"], eng: "Hello (to all the ladies)!", engBlank: "các", section: 3 },
  { type: "fill", sentence: "___ người Nhật ấy làm việc ở bệnh viện.", blank: "Những", options: ["Những", "Các", "Rất", "Ít"], eng: "___ Japanese people work at the hospital.", engBlank: "Those", section: 3 },
  { type: "fill", sentence: "___ người Anh ấy là ai?", blank: "Những", options: ["Những", "Các", "Ít", "Nhiều"], eng: "Who are ___ English people?", engBlank: "those", section: 3 },
  { type: "fill", sentence: "___ lớp ở trường này học tiếng Tây Ban Nha.", blank: "Các", options: ["Các", "Những", "Rất", "Nhiều"], eng: "___ classes at this school study Spanish.", engBlank: "All the", section: 3 },
  { type: "mc", question: "Ai dạy các anh tiếng Việt?", questionSub: "What does 'các anh' refer to?", correct: "all of you (male students, as a group)", options: ["all of you (male students, as a group)", "some of you", "one of you", "you (singular)"], section: 3 },

  // ── SECTION 4: adverbs rất, lắm, quá ────────────────────────────────────
  { type: "fill", sentence: "Tiếng Việt khó ___.", blank: "lắm", options: ["lắm", "ít", "giỏi", "định"], eng: "Vietnamese is very ___.", engBlank: "difficult", section: 4 },
  { type: "fill", sentence: "Dứa Hawai'i ngon ___.", blank: "lắm", options: ["lắm", "rất", "ít", "quá"], eng: "Hawaiian pineapple is very ___.", engBlank: "delicious", section: 4 },
  { type: "fill", sentence: "Ngôi nhà ấy đẹp ___!", blank: "quá", options: ["quá", "rất", "lắm", "ít"], eng: "That house is extremely ___!", engBlank: "beautiful", section: 4 },
  { type: "fill", sentence: "Tiếng Anh cũng ___ khó.", blank: "rất", options: ["rất", "lắm", "quá", "ít"], eng: "English is also ___ difficult.", engBlank: "very", section: 4 },
  { type: "fill", sentence: "Cái bàn này không nặng ___.", blank: "lắm", options: ["lắm", "rất", "quá", "nhiều"], eng: "This table is not ___ heavy.", engBlank: "very", section: 4 },
  { type: "tf", viet: "Tiếng Tây Ban Nha khó lắm.", eng: "Spanish is very difficult.", correct: true, section: 4 },
  { type: "tf", viet: "Chị nói tiếng Anh giỏi lắm.", eng: "You speak English very poorly.", correct: false, section: 4 },

  // ── SECTION 5: hay meaning "or" ──────────────────────────────────────────
  { type: "mc", question: "hay", questionSub: "What does this mean?", correct: "or (choice between alternatives)", options: ["or (choice between alternatives)", "and (listing items)", "also", "very"], section: 5 },
  { type: "fill", sentence: "Năm nay cậu học tiếng Pháp ___ tiếng Đức?", blank: "hay", options: ["hay", "và", "còn", "rất"], eng: "This year are you studying French ___ German?", engBlank: "or", section: 5 },
  { type: "mc", question: "định", questionSub: "What does this mean?", correct: "to plan, to intend", options: ["to plan, to intend", "to praise", "to need", "to borrow"], section: 5 },
  { type: "tf", viet: "Năm nay mình định học tiếng Tây Ban Nha.", eng: "This year I plan to study Spanish.", correct: true, section: 5 },
  { type: "mc", question: "Bài tập này khó hay dễ?", questionSub: "Choose a logical reply.", correct: "Bài tập này không khó lắm.", options: ["Bài tập này không khó lắm.", "Bài tập này và khó.", "Bài tập này cũng hay.", "Bài tập này rất nhiều."], section: 5 },

  // ── SECTION 6: [như] thế nào ─────────────────────────────────────────────
  { type: "mc", question: "thế nào", questionSub: "What does this mean?", correct: "what, how (what is it like?)", options: ["what, how (what is it like?)", "or", "also", "few"], section: 6 },
  { type: "fill", sentence: "Còn tiếng Tây Ban Nha ___ nào?", blank: "thế", options: ["thế", "hay", "lắm", "ít"], eng: "And ___ about Spanish?", engBlank: "what", section: 6 },
  { type: "fill", sentence: "Ngôi nhà này [như] thế nào? → Ngôi nhà này ___.", blank: "đẹp", options: ["đẹp", "khó", "nhiều", "định"], eng: "What is this house like? → This house is ___.", engBlank: "beautiful", section: 6 },
  { type: "mc", question: "How do you ask 'What is this house like?' in Vietnamese?", questionSub: "Choose the correct question form.", correct: "Ngôi nhà này thế nào?", options: ["Ngôi nhà này thế nào?", "Ngôi nhà này có thế nào không?", "Ngôi nhà này là gì?", "Ngôi nhà này hay không?"], section: 6 },
  { type: "fill", sentence: "Cô Thuý thế nào? → Cô Thuý ___.", blank: "trẻ và đẹp", options: ["trẻ và đẹp", "khó và nhiều", "ít và lắm", "hay và định"], eng: "What is Miss Thuý like? → She is ___.", engBlank: "young and beautiful", section: 6 },

  // ── SECTION 7: adjective modifying a verb (adverbial use) ────────────────
  { type: "mc", question: "giỏi", questionSub: "What does this mean?", correct: "good; well (skilled)", options: ["good; well (skilled)", "difficult", "very", "first"], section: 7 },
  { type: "mc", question: "Chị nói tiếng Anh giỏi lắm.", questionSub: "What role does 'giỏi' play in this sentence?", correct: "It modifies the verb 'nói' — acting like an adverb", options: ["It modifies the verb 'nói' — acting like an adverb", "It is the main verb", "It modifies the noun 'tiếng Anh'", "It is a conjunction"], section: 7 },
  { type: "fill", sentence: "Cô Nga hát ___.", blank: "hay", options: ["hay", "giỏi", "đẹp", "khó"], eng: "Miss Nga sings ___.", engBlank: "well/beautifully", section: 7 },
  { type: "fill", sentence: "Dũng trả lời ___.", blank: "đúng", options: ["đúng", "hay", "giỏi", "lắm"], eng: "Dũng answers ___.", engBlank: "correctly", section: 7 },

  // ── SECTION 8: cũng — "also, too" ────────────────────────────────────────
  { type: "fill", sentence: "Tiếng Anh ___ rất khó.", blank: "cũng", options: ["cũng", "rất", "lắm", "quá"], eng: "English is ___ very difficult.", engBlank: "also", section: 8 },
  { type: "fill", sentence: "Họ ___ là người Việt.", blank: "cũng", options: ["cũng", "rất", "hay", "ít"], eng: "They are ___ Vietnamese.", engBlank: "also", section: 8 },
  { type: "mc", question: "Tôi cũng không biết tiếng Nhật.", questionSub: "What does 'cũng không' mean here?", correct: "I don't know Japanese either.", options: ["I don't know Japanese either.", "I also know Japanese.", "I know a little Japanese.", "I don't know Japanese at all."], section: 8 },
  { type: "tf", viet: "Tôi cũng là sinh viên.", eng: "I am also a student.", correct: true, section: 8 },
  { type: "fill", sentence: "Chiếc kia ___ tốt lắm.", blank: "cũng", options: ["cũng", "rất", "hay", "lắm"], eng: "That one is ___ very good.", engBlank: "also", section: 8 },

  // ── SECTION 9: và vs. còn ────────────────────────────────────────────────
  { type: "fill", sentence: "Hiệu sách này bán sách tiếng Việt, tiếng Anh ___ tiếng Pháp.", blank: "và", options: ["và", "còn", "hay", "rất"], eng: "This bookstore sells Vietnamese, English ___ French books.", engBlank: "and", section: 9 },
  { type: "fill", sentence: "Tôi là người Mỹ. ___ chị là người nước nào?", blank: "Còn", options: ["Còn", "Và", "Hay", "Cũng"], eng: "I am American. ___ you, what country are you from?", engBlank: "And", section: 9 },
  { type: "fill", sentence: "Họ đi Huế, Đà Nẵng ___ Nha Trang.", blank: "và", options: ["và", "còn", "hay", "ít"], eng: "They go to Huế, Đà Nẵng ___ Nha Trang.", engBlank: "and", section: 9 },
  { type: "fill", sentence: "Bà ấy nói giỏi tiếng Nhật, ___ ông ấy nói giỏi tiếng Nga.", blank: "còn", options: ["còn", "và", "hay", "cũng"], eng: "She speaks Japanese well, ___ he speaks Russian well.", engBlank: "while", section: 9 },
  { type: "mc", question: "Còn chị thế nào?", questionSub: "What does 'còn' signal here?", correct: "A change of subject — 'And what about you?'", options: ["A change of subject — 'And what about you?'", "Listing more items in a series", "An alternative choice (or)", "Negation"], section: 9 },

  // ── GENERAL VOCABULARY (no section — auto-distributed as filler) ──────────
  { type: "mc", question: "dạy", questionSub: "What does this mean?", correct: "to teach", options: ["to teach", "to study", "to know", "to plan"] },
  { type: "mc", question: "ngoại ngữ", questionSub: "What does this mean?", correct: "foreign language", options: ["foreign language", "city", "university student", "this year"] },
  { type: "mc", question: "thành phố", questionSub: "What does this mean?", correct: "city", options: ["city", "country", "school", "library"] },
  { type: "fill", sentence: "Ai ___ các anh tiếng Việt?", blank: "dạy", options: ["dạy", "học", "biết", "khen"], eng: "Who ___ you Vietnamese?", engBlank: "teaches" },
  { type: "fill", sentence: "Năm nay cậu học ___ nào?", blank: "ngoại ngữ", options: ["ngoại ngữ", "thành phố", "sinh viên", "thầy giáo"], eng: "What ___ are you studying this year?", engBlank: "foreign language" },
  { type: "match", pairs: [
    { viet: "ít", eng: "little, few" },
    { viet: "nhiều", eng: "many, much" },
    { viet: "dạy", eng: "to teach" },
    { viet: "giỏi", eng: "good; well" },
    { viet: "khen", eng: "to praise" },
  ]},
  { type: "match", pairs: [
    { viet: "định", eng: "to plan, intend" },
    { viet: "ngoại ngữ", eng: "foreign language" },
    { viet: "thành phố", eng: "city" },
    { viet: "năm nay", eng: "this year" },
    { viet: "thế nào", eng: "what, how" },
  ]},
];

if (typeof module !== 'undefined') module.exports = { LESSON_3, VOCAB_3, EXERCISES_L3, DRILLS_L3 };

// Book-based Lesson 3 exercises. Each prompt retains its original number and an optional English hint.
const LESSON_3_DRILL_INSTRUCTIONS = {
 A: ['Quantities with ít and nhiều', 'Replace each number and classifier with ít or nhiều. Either quantity is acceptable.', 'Anh ấy có mười cuốn sách hay. → Anh ấy có nhiều sách hay.'],
 B: ['Add ít or nhiều', 'Add ít or nhiều in a suitable position. Either quantity is acceptable.', 'Anh ấy ngủ. → Anh ấy ngủ ít.'],
 C: ['Ordinal numbers', 'Write the complete sentence, replacing each numbered blank with an ordinal.', 'Họ học năm ___ (3). → Họ học năm thứ ba.'],
 D: ['Numbers and plural markers', 'Write both versions: first with the number, then with the plural marker.', 'Đó là cây dừa. (bốn, những) → Đó là bốn cây dừa. / Đó là những cây dừa.'],
 E: ['Plural markers', 'Write the complete sentence, filling each blank with các or những.', 'Chào ___ bà! → Chào các bà!'],
 F: ['Degree words', 'Add rất, lắm, or quá in a suitable position for the sentence.', 'Ngôi nhà ấy đẹp. → Ngôi nhà ấy rất đẹp.'],
 G: ['Affirmative and negative answers', 'Give a positive and a negative response using degree words.', 'Xoài ngon không? → Vâng, xoài ngon lắm. / Không, xoài không ngon lắm.'],
 H: ['Answer an alternative question', 'Answer the question by choosing either alternative.', 'Cái áo ấy cũ hay mới? → Cũ.'],
 I: ['Answer with a description', 'Answer the question using the word in parentheses.', 'Ngôi nhà kia thế nào? (đẹp) → Ngôi nhà kia đẹp.'],
 J: ['Ask thế nào?', 'Ask how or what the described person, object, or action is like.', 'Quả dừa ấy ngon. → Quả dừa ấy thế nào?'],
 K: ['Respond with cũng', 'Make a response about the person or thing in parentheses, placing cũng before the predicate.', 'Toà nhà này mới. (toà nhà ấy) → Toà nhà ấy cũng mới.'],
 L: ['Use và or còn', 'Write the complete sentence, filling the blanks with và or còn.', 'Tôi là người Mỹ. ___ chị là người nước nào? → Tôi là người Mỹ. Còn chị là người nước nào?']
};
const LESSON_3_SOURCE_DRILLS = {};
const l3Make = (drill, prompt, translation, answer, options = {}) => ({type:'transform', drill, prompt, translation, answer, ...options});
// Explicit quantity replacements preserve the book's examples while allowing either quantity.
const l3A = [
 ['Anh ấy có nhiều sách hay.','He has ten good books.'],['Bài này có nhiều từ mới.','This lesson has nine new words.'],['Cô Thu mua nhiều áo đẹp.','Miss Thu buys two beautiful shirts.'],['Phố này có nhiều nhà cao.','This street has three tall houses.'],['Bà mua nhiều chuối và nhiều dứa.','She buys ten bananas and two pineapples.'],['Hà vẽ nhiều chim và nhiều cá.','Hà draws five birds and three fish.'],['Thanh có nhiều từ điển mới.','Thanh has four new dictionaries.'],['Họ có nhiều xe.','They have three vehicles.'],['Phòng ấy có nhiều bàn và nhiều ghế.','That room has two tables and nine chairs.'],['Cây bưởi kia có nhiều quả.','That pomelo tree has ten fruits.'],['Tôi có nhiều báo và nhiều tạp chí.','I have three newspapers and two magazines.'],['Quang nhớ nhiều từ khó.','Quang remembers ten difficult words.'],['Sinh viên học nhiều bài mới.','The students study three new lessons.'],['Tôi biết nhiều bác sĩ ở bệnh viện này.','I know two doctors at this hospital.'],['Trường đại học này có nhiều sinh viên Việt Nam.','This university has six Vietnamese students.'],['Thắng mua nhiều bút tốt.','Thắng buys seven good pens.'],['Phố kia có nhiều cây cao.','That street has eight tall trees.'],['Lớp ấy có nhiều sinh viên.','That class has nine students.'],['Hiệu đó bán nhiều xe cũ.','That shop sells six used vehicles.'] ];
function l3QuantityAlternatives(answer) {
 const parts = answer.split('nhiều');
 let forms = [parts[0]];
 for (const part of parts.slice(1)) forms = forms.flatMap(prefix => [prefix + 'nhiều' + part, prefix + 'ít' + part]);
 return forms;
}
LESSON_3_SOURCE_DRILLS.A = DRILLS_L3.A.items.map((item, i) => l3Make('A',item.viet,l3A[i][1],l3A[i][0],{alternatives:l3QuantityAlternatives(l3A[i][0])}));
const l3B = [
 ['Anh ấy ngủ nhiều.','He sleeps.'],['Họ có nhiều sách.','They have books.'],['Bố đọc nhiều báo và tạp chí tiếng Anh và tiếng Pháp.','Father reads English and French newspapers and magazines.'],['Bà ấy nói nhiều.','She talks.'],['Mẹ mua nhiều cam và xoài.','Mother buys oranges and mangoes.'],['Sinh viên lớp ấy học nhiều.','The students in that class study.'],['Họ nghỉ nhiều.','They rest.'],['Hà nhớ nhiều từ mới.','Hà remembers new words.'],['Ông ăn nhiều cơm.','He eats rice.'],['Phố này có nhiều nhà đẹp.','This street has beautiful houses.'],['Ở đây mưa nhiều.','It rains here.'],['Họ uống nhiều bia.','They drink beer.'],['Cây dừa kia có nhiều quả.','That coconut tree has fruit.'],['Ông ấy làm việc nhiều.','He works.'],['Mẹ lo nhiều.','Mother worries.'] ];
LESSON_3_SOURCE_DRILLS.B = DRILLS_L3.B.items.map((item,i) => l3Make('B',item.viet,l3B[i][1],l3B[i][0],{alternatives:l3QuantityAlternatives(l3B[i][0])}));
const l3C = [
 ['Họ học năm ___ (3).','They study in year (3).','Họ học năm thứ ba.'],
 ['Bài ___ (1) rất khó, còn bài ___ (2) không khó lắm.','Lesson (1) is very difficult, but lesson (2) is not very difficult.','Bài thứ nhất rất khó, còn bài thứ hai không khó lắm.'],
 ['Đó là hai quyển từ điển. Quyển ___ (1) là từ điển Anh-Việt, còn quyển ___ (2) là từ điển Việt-Anh.','Those are two dictionaries: (1) is English-Vietnamese and (2) Vietnamese-English.','Đó là hai quyển từ điển. Quyển thứ nhất là từ điển Anh-Việt, còn quyển thứ hai là từ điển Việt-Anh.'],
 ['Chúng tôi học tiếng Việt tháng ___ (3).','We study Vietnamese in month (3).','Chúng tôi học tiếng Việt tháng thứ ba.'],
 ['Lớp tiếng Việt năm ___ (2) có 7 sinh viên, còn lớp năm ___ (3) có 8 sinh viên.','The year (2) Vietnamese class has seven students; year (3) has eight.','Lớp tiếng Việt năm thứ hai có 7 sinh viên, còn lớp năm thứ ba có 8 sinh viên.'],
 ['Thày giáo hỏi hai câu. Câu ___ (1) dễ, nhưng câu ___ (2) khó quá!','The teacher asks two questions: (1) is easy, but (2) is very hard.','Thày giáo hỏi hai câu. Câu thứ nhất dễ, nhưng câu thứ hai khó quá!'],
 ['Đây là lần ___ (2) tôi đọc cuốn sách này.','This is the (2) time I have read this book.','Đây là lần thứ hai tôi đọc cuốn sách này.'],
 ['Anh Jeff đi Hà Nội lần ___ (3).','Jeff goes to Hanoi for the (3) time.','Anh Jeff đi Hà Nội lần thứ ba.'],
 ['Cô ấy học năm ___ (4) ở trường này. Năm ___ (1) và năm ___ (2) cô ấy học tiếng Nhật, còn năm ___ (3) và năm ___ (4) học tiếng Trung Quốc.','She is in year (4); she studied Japanese in years (1) and (2), and Chinese in years (3) and (4).','Cô ấy học năm thứ tư ở trường này. Năm thứ nhất và năm thứ hai cô ấy học tiếng Nhật, còn năm thứ ba và năm thứ tư học tiếng Trung Quốc.'],
 ['Đây là chiếc ô tô ___ (2) chúng tôi mua ở hiệu này.','This is the (2) car we have bought at this shop.','Đây là chiếc ô tô thứ hai chúng tôi mua ở hiệu này.'] ];
LESSON_3_SOURCE_DRILLS.C = l3C.map(([p,t,a])=>l3Make('C',p,t,a));
const l3D = [
 ['Đó là cây dừa. (bốn, những)','That is a coconut tree. (four, plural)','Đó là bốn cây dừa.','Đó là những cây dừa.'],
 ['Tôi thích quyển sách này. (ba, những)','I like this book. (three, plural)','Tôi thích ba quyển sách này.','Tôi thích những quyển sách này.'],
 ['Đây là sinh viên Pháp. (năm, các)','This is a French student. (five, plural)','Đây là năm sinh viên Pháp.','Đây là các sinh viên Pháp.'],
 ['Từ mới rất khó. (mười, các)','The new word is difficult. (ten, plural)','Mười từ mới rất khó.','Các từ mới rất khó.'],
 ['Tạp chí ấy hay. (ba, những)','That magazine is interesting. (three, plural)','Ba tờ tạp chí ấy hay.','Những tờ tạp chí ấy hay.'],
 ['Nhà ở đây cao. (hai, những)','The house here is tall. (two, plural)','Hai ngôi nhà ở đây cao.','Những ngôi nhà ở đây cao.'],
 ['Chiếc xe ấy mầu trắng. (bốn, những)','That vehicle is white. (four, plural)','Bốn chiếc xe ấy mầu trắng.','Những chiếc xe ấy mầu trắng.'],
 ['Người Pháp này biết tiếng Đức. (sáu, những)','This French person knows German. (six, plural)','Sáu người Pháp này biết tiếng Đức.','Những người Pháp này biết tiếng Đức.'],
 ['Bệnh viện ấy có bác sĩ giỏi. (nhiều, những)','That hospital has a good doctor. (many, plural)','Bệnh viện ấy có nhiều bác sĩ giỏi.','Bệnh viện ấy có những bác sĩ giỏi.'] ];
LESSON_3_SOURCE_DRILLS.D = l3D.map(([p,t,a,b])=>l3Make('D',p,t,'',{answers:[[a],[b]],fieldLabels:['With the number','With the plural marker']}));
const l3ETranslations = ['Hello, ladies!','Those Japanese people work at the hospital.','Hello, everyone! Are you students at this university?','Hello, gentlemen! Are you well?','Do you know him?','They do not understand what those Italian people are saying.','Would you all like to listen to music?','Excuse me, ladies and gentlemen, are you Chinese?','Those people work here.','Do you gentlemen have a new newspaper?','Thank you, gentlemen!','Do you all like this shirt?','The classes at this school study Spanish.','Who are those English people?','Would you all like to rest?','I like these red shirts, but I do not like those very much.','Are you all acquainted with her?','Those new words are easy!','Those women are students at this school, right?','Those dictionaries are very old!'];
LESSON_3_SOURCE_DRILLS.E = DRILLS_L3.E.items.map((item,i)=>{
 let prompt=item.viet, words=item.answer.split(',').map(x=>x.trim());
 if(i===2){prompt='Chào ___ anh ___ chị! ___ anh ___ chị có phải là sinh viên trường đại học này không?';words=['các','các','các','các'];}
 if(i===3) words=['các','các'];
 const answer=prompt.replace(/___/g,()=>words.shift() || item.answer.split(',')[0].trim());
 const alternatives=(i===12||i===15||i===17||i===19)?[answer.replace(/những/gi, m=>m[0]==='N'?'Các':'các').replace(/Các lớp/, 'Những lớp')]:[];
 return l3Make('E',prompt,l3ETranslations[i],answer,{alternatives});
});
const l3F = [
 ['Họ rất thích nghe nhạc Mozart.','Họ thích nghe nhạc Mozart lắm.','They like listening to Mozart.'],['Trường đại học ấy có lớn lắm không?',null,'Is that university large?'],['Dứa Hawai’i rất ngon.','Dứa Hawai’i ngon lắm.','Hawaiian pineapple is delicious.'],['Mưa rất to.','Mưa to lắm.','It rains heavily.'],['Hà rất sợ chó.','Hà sợ chó lắm.','Hà is afraid of dogs.'],['Ngôi nhà ấy rất đẹp.','Ngôi nhà ấy đẹp lắm.','That house is beautiful.'],['Cái bàn này không nặng lắm.',null,'This table is not heavy.'],['Bà ấy rất yêu con.','Bà ấy yêu con lắm.','She loves her child.'],['Ở đây có nhiều hoa rất đẹp.','Ở đây có nhiều hoa đẹp lắm.','There are many beautiful flowers here.'],['Người Đức rất thích uống bia.','Người Đức thích uống bia lắm.','Germans like drinking beer.'],['Tiếng Nhật rất khó.','Tiếng Nhật khó lắm.','Japanese is difficult.'],['Tôi không thích cuốn sách này lắm.','Tôi rất không thích cuốn sách này.','I do not like this book.'],['Nhiều người rất sợ lái xe ở Boston.','Nhiều người sợ lái xe ở Boston lắm.','Many people are afraid to drive in Boston.'],['Cây dừa ấy rất cao.','Cây dừa ấy cao lắm.','That coconut tree is tall.'],['Bố mẹ rất lo.','Bố mẹ lo lắm.','The parents worry.'],['Ông ấy không khoẻ lắm.',null,'He is not well.'] ];
LESSON_3_SOURCE_DRILLS.F = DRILLS_L3.F.items.map((item,i)=>{ const [a,b,t]=l3F[i];const alts=b?[b,b.replace(/lắm(?=[.!?]|$)/,'quá')]:[];return l3Make('F',item.viet,t,a,{alternatives:alts}); });
const l3G = [
 ['Do you like reading newspapers?','tôi rất thích đọc báo','tôi không thích đọc báo lắm'],['This lesson is difficult, right?','bài này khó lắm','bài này không khó lắm'],['Do you like beer?','tôi rất thích uống bia','tôi không thích uống bia lắm'],['Does that class have many students?','lớp ấy có rất nhiều sinh viên','lớp ấy không có nhiều sinh viên lắm'],['He studies little, right?','anh ấy học rất ít','anh ấy không học ít'],['Are Vietnamese mangoes delicious?','xoài Việt Nam ngon lắm','xoài Việt Nam không ngon lắm'],['Does she like cycling?','cô ấy rất thích đi xe đạp','cô ấy không thích đi xe đạp lắm'],['That hospital has many good doctors, right?','bệnh viện ấy có rất nhiều bác sĩ giỏi','bệnh viện ấy không có nhiều bác sĩ giỏi lắm'],['She is afraid of flying, right?','bà ấy rất sợ đi máy bay','bà ấy không sợ đi máy bay lắm'],['Does that lesson have many new words?','bài đó có rất nhiều từ mới','bài đó không có nhiều từ mới lắm'],['Does she like dogs and cats?','cô ấy rất thích chó và mèo','cô ấy không thích chó và mèo lắm'],['Do you like Vietnamese food?','tôi rất thích ăn cơm Việt Nam','tôi không thích ăn cơm Việt Nam lắm'],['Are English cars expensive?','xe ô tô Anh đắt lắm','xe ô tô Anh không đắt lắm'],['Do you like drinking beer?','tôi rất thích uống bia','tôi không thích uống bia lắm'] ];
LESSON_3_SOURCE_DRILLS.G = DRILLS_L3.G.items.map((item,i)=>{const [t,yes,no]=l3G[i];return l3Make('G',item.question,t,'',{answers:[[`Vâng, ${yes}.`,`${yes}.`],[`Không, ${no}.`,`${no}.`]].map(group => item.question.startsWith('Anh/chị') ? [...group, ...group.flatMap(answer => ['anh','chị'].map(person => answer.replace('tôi', person)))] : group),fieldLabels:['Affirmative answer','Negative answer']});});
const l3HTranslations=['Is that shirt old or new?','Is that house beautiful or ugly?','Is this vehicle expensive or cheap?','Does Hà or Nga teach Vietnamese?','Is that newspaper old or new?','Do you speak loudly or quietly?','Is that building tall or short?','Does Thắng draw beautifully or poorly?','Is that dictionary old or new?','Does Dũng answer correctly or incorrectly?','Does Doctor Dung or engineer Dũng buy a house?','Is that a newspaper or a magazine?','Is this exercise difficult or easy?','Who answers correctly: Lan or Phương?','Is that an orange tree or a lime tree?','Who opens the door for her: father or mother?','Does the teacher ask about new or old words?','Who speaks Vietnamese well: John or Jeff?','Who has a new Vietnamese-English dictionary: Nga or Thuý?','Is that motorbike old or new?'];
const l3HChoices=[['cũ','mới'],['đẹp','xấu'],['đắt','rẻ'],['cô Hà','cô Nga'],['cũ','mới'],['to','nhỏ'],['cao','thấp'],['đẹp','xấu'],['cũ','mới'],['đúng','sai'],['bác sĩ Dung','kỹ sư Dũng'],['báo','tạp chí'],['khó','dễ'],['Lan','Phương'],['cây cam','cây chanh'],['bố','mẹ'],['từ mới','từ cũ'],['anh John','anh Jeff'],['cô Nga','cô Thuý'],['cũ','mới']];
LESSON_3_SOURCE_DRILLS.H = DRILLS_L3.H.items.map((item,i)=>l3Make('H',item.question,l3HTranslations[i],l3HChoices[i][0],{alternatives:l3HChoices[i]}));
const l3ITranslations=['What is that house like? (beautiful)','What is that coconut like? (delicious)','What is this magazine like? (interesting)','What is that exercise like? (difficult)','What is Thuý like? (young and beautiful)','What are these two dictionaries like? (old)','How does Hoà answer? (correctly)','What is that car like? (expensive)','What are that table and six chairs like? (large)','How does Thu speak English? (well)','What is engineer Hải like? (very capable)','How does Thắng draw? (badly)','What are these two new shirts like? (beautiful)','What is that building like? (very tall)','What are those three pineapples like? (small)','What is that doctor like? (good)','How does she speak? (loudly)','How does Dũng study? (well)','How are the parents? (well)'];
LESSON_3_SOURCE_DRILLS.I = DRILLS_L3.I.items.map((item,i)=>{const stem=item.question.replace(/(?: như)? thế nào\?$/,'');return l3Make('I',`${item.question} (${item.hint})`,l3ITranslations[i],`${stem} ${item.answer}.`,{number:i<13?i+1:i+2});});
const l3JTranslations=['Those three shirts and two pairs of trousers are new.','That coconut is delicious.','That newspaper is interesting.','That car is very expensive.','This house is beautiful.','That banana tree has many fruits.','That dictionary is very old.','Miss Hà is young.','That umbrella is ugly.','That bicycle is cheap.','Dũng draws beautifully.','The teacher asks clearly.','That table is large.','Miss Nga sings well.','Thắng studies well.','That building is tall and beautiful.','Mr. Johnson speaks Vietnamese well.','Hà answers correctly.','The teacher speaks loudly and clearly.','I understand correctly.'];
LESSON_3_SOURCE_DRILLS.J = DRILLS_L3.J.items.map((item,i)=>l3Make('J',item.statement,l3JTranslations[i],item.answer,{alternatives:[item.answer.replace(' thế nào?', ' như thế nào?')]}));
const l3KTranslations=['These Americans know Vietnamese. (those Germans)','This building is new. (that building)','That book is not interesting. (this one)','We are Vietnamese. (they)','Tiến answers incorrectly. (Thanh)','Mexicans speak Spanish. (Argentinians)','This car is very good. (that one)','She studies Vietnamese at Hanoi National University. (we)','He is not an engineer. (he)','The Vietnamese class has ten students. (the Indonesian class)'];
LESSON_3_SOURCE_DRILLS.K = DRILLS_L3.K.items.map((item,i)=>l3Make('K',`${item.statement} (${item.target})`,l3KTranslations[i],item.answer));
const l3LTranslations=['This bookstore sells Vietnamese, English and French books.','I am American. What country are you from?','They study Vietnamese at Hanoi National University; we study at the Saigon Vietnamese Language School.','She speaks Japanese well, while he speaks Russian well.','The first-year Vietnamese class has nine students; the second-year class has five.','This shop sells French and Italian food.','In the third year I study Lao, and in the fourth I study Khmer.','Hải is a doctor, while Hà and Hiền are students.','I like reading at the library. And you?','They go to Huế, Đà Nẵng and Nha Trang.'];
LESSON_3_SOURCE_DRILLS.L = DRILLS_L3.L.items.map((item,i)=>{let words=i===7?['còn','và']:item.answer.split(',').map(x=>x.trim());return l3Make('L',item.viet,l3LTranslations[i],item.viet.replace(/___/g,()=>words.shift()));});
Object.values(LESSON_3_SOURCE_DRILLS).forEach(items=>items.forEach((item,i)=>{item.number ??= i+1;}));

// Expand the short notes with the contrasts used in the chapter's dialogues and drills.
LESSON_3.grammar[0].body = `<p><strong>Ít</strong> means few or little; <strong>nhiều</strong> means many or much. They precede nouns, whether countable (<em>ít sách</em>, few books) or uncountable (<em>nhiều cơm</em>, much rice). In this construction the book drops the number classifier: compare <em>mười cuốn sách</em> with <em>nhiều sách</em>.</p><p>They can also follow a verb or verb phrase to describe how much someone does: <em>ngủ ít</em> means to sleep little. In Dialogue 1, <em>Tôi biết tiếng Việt rất ít</em> describes how much Vietnamese the speaker knows.</p>`;
LESSON_3.grammar[0].examples.push({viet:'ít sách / nhiều sách',eng:'few books / many books'},{viet:'ít cơm / nhiều cơm',eng:'little rice / much rice'},{viet:'Anh ấy ngủ ít.',eng:'He sleeps little.'});
LESSON_3.grammar[1].body = `<p>Ordinals use <strong>thứ + number</strong>. Two forms change: <em>một</em> becomes <strong>nhất</strong> for first, and <em>bốn</em> becomes <strong>tư</strong> for fourth. Put the ordinal after the noun it orders: <em>năm thứ nhất</em> is the first year.</p><p>The dialogue's <em>sinh viên năm thứ nhất</em> describes a first-year student. The same pattern works with lessons, months, and occasions.</p>`;
LESSON_3.grammar[1].examples.push({viet:'thứ sáu, thứ bảy, thứ tám, thứ chín, thứ mười',eng:'sixth, seventh, eighth, ninth, tenth'},{viet:'Đây là lần thứ hai tôi đọc cuốn sách này.',eng:'This is the second time I have read this book.'});
LESSON_3.grammar[2].body = `<p><strong>Các</strong> and <strong>những</strong> mark a plural group. The chapter describes <em>các</em> as generally referring to the members of a given set as a whole and <em>những</em> as referring to some members. Context matters; these are tendencies rather than automatic translations.</p><p>For direct address, use <em>các</em> before pronouns: <em>Chào các anh các chị!</em> With <em>người</em>, the book generally uses <em>những</em>, as in <em>những người Pháp ấy</em>. Unlike <em>ít</em> and <em>nhiều</em>, a classifier may follow the plural marker: <em>những quyển sách</em>.</p>`;
LESSON_3.grammar[2].examples.push({viet:'những quyển sách',eng:'the books / some books'},{viet:'Chào các anh các chị!',eng:'Hello, everyone!'});
LESSON_3.grammar[3].body = `<p><strong>Rất</strong> goes before an adjective or certain verbs; <strong>lắm</strong> and <strong>quá</strong> follow them. The book presents these as increasing degrees, with <em>quá</em> sometimes expressing excess; the precise force depends on context.</p><p>When a verb such as <em>thích</em> has an object, put <em>rất</em> before the verb, but put <em>lắm</em> or <em>quá</em> after the object: <em>Tôi rất thích chiếc áo này</em> / <em>Tôi thích chiếc áo này lắm</em>.</p><p>In the chapter's negative and <em>có … không?</em> patterns, <em>lắm</em> is used: <em>không đẹp lắm</em>, <em>có đẹp lắm không?</em> With some verbs a different pattern, <em>rất không thích</em>, emphasizes strong dislike; it is not the same as <em>không thích … lắm</em>, “not very fond of.”</p>`;
LESSON_3.grammar[3].examples.push({viet:'Chiếc áo này rất đẹp. / Chiếc áo này đẹp lắm. / Chiếc áo này đẹp quá!',eng:'This shirt is beautiful, very beautiful, extremely beautiful!'},{viet:'Tôi thích chiếc áo này lắm.',eng:'I like this shirt very much.'},{viet:'Chiếc áo này không đẹp lắm.',eng:'This shirt is not very beautiful.'},{viet:'Tôi rất không thích chiếc áo này.',eng:'I really do not like this shirt.'});
LESSON_3.grammar[4].body = `<p><strong>Hay</strong> or <strong>hay là</strong> joins alternatives. In an alternative question it can join actions, qualities, or whole choices: <em>Bố đọc sách hay nghỉ?</em> asks whether father reads or rests.</p><p>The chapter's alternative questions do not add the <em>có … không?</em> frame. In Dialogue 2 the speaker asks <em>Tiếng Pháp hay tiếng Đức?</em>—French or German?</p>`;
LESSON_3.grammar[4].examples.push({viet:'Ngôi nhà ấy đẹp hay xấu?',eng:'Is that house beautiful or ugly?'},{viet:'John nói tiếng Việt giỏi hay kém?',eng:'Does John speak Vietnamese well or poorly?'});
LESSON_3.grammar[5].body = `<p><strong>Thế nào</strong>, optionally <strong>như thế nào</strong>, asks what someone or something is like, or how an action is performed. Place it after the noun group or the verb/verb group; do not insert <em>là</em> after the noun.</p><p>Compare <em>Ngôi nhà này thế nào?</em> (“What is this house like?”) and <em>Hà vẽ thế nào?</em> (“How does Hà draw?”). Answers describe the house or the drawing.</p>`;
LESSON_3.grammar[5].examples.push({viet:'Ngôi nhà này mới và đẹp.',eng:'This house is new and beautiful.'},{viet:'Hà vẽ rất đẹp.',eng:'Hà draws very beautifully.'});
LESSON_3.grammar[6].body = `<p>An adjective can describe how an action is performed, like an English adverb. It follows the verb or the whole verb group, including an object: <em>vẽ đẹp</em> means “draw beautifully,” while <em>nói tiếng Việt giỏi</em> means “speak Vietnamese well.”</p><p>In Dialogue 1, <em>giỏi</em> follows <em>nói tiếng Anh</em>, and <em>lắm</em> adds degree: <em>Chị nói tiếng Anh giỏi lắm.</em></p>`;
LESSON_3.grammar[7].body = `<p><strong>Cũng</strong> means “also” or “too” and comes before the predicate. A predicate can be <em>là sinh viên</em>, <em>học ở trường</em>, or an adjective, as in <em>Tiếng Anh cũng rất khó</em>.</p><p>Put <em>cũng</em> before <em>không</em> in a negative sentence to express “not … either”: <em>Tôi cũng không biết tiếng Nhật.</em></p>`;
LESSON_3.grammar[8].body = `<p><strong>Và</strong> joins items in a list: <em>tiếng Pháp, tiếng Đức và tiếng Tây Ban Nha</em>. Vietnamese does not normally put a serial comma before <em>và</em>.</p><p>In conversation <strong>còn</strong> can shift attention to a different subject or topic, often “and what about …?” In Dialogue 2, <em>Còn tiếng Tây Ban Nha thế nào?</em> shifts from French and German to Spanish.</p>`;

const LESSON_3_PRACTICE_SETS = {
 quantity:{title:'Few and many',description:'Replace numbers or add quantity words in the book sentences.',items:[['A',0],['A',2],['A',4],['B',0],['B',1],['B',7]]},
 ordinals:{title:'Ordinals',description:'Complete the chapter’s sentences with thứ and an ordinal.',items:[['C',0],['C',1],['C',6],['C',8]]},
 plurals:{title:'Plural markers and classifiers',description:'Practice numbering items and addressing or describing groups.',items:[['D',0],['D',1],['E',0],['E',1],['E',5]]},
 degree:{title:'Degree words',description:'Add degree words and give both positive and negative responses.',items:[['F',0],['F',5],['F',6],['F',11],['G',0],['G',5]]},
 alternatives:{title:'Alternative questions',description:'Answer the book’s hay questions by selecting an alternative.',items:[['H',0],['H',1],['H',3],['H',12]]},
 descriptions:{title:'What is it like?',description:'Answer and form questions with thế nào.',items:[['I',0],['I',4],['J',1],['J',4]]},
 manner:{title:'Describe an action',description:'Describe how an action is performed and ask how.',items:[['I',6],['I',9],['I',11],['J',10],['J',13]]},
 also:{title:'Say also or either',description:'Use cũng in statements about another person or thing.',items:[['K',0],['K',2],['K',3],['K',8]]},
 and:{title:'List or change topic',description:'Choose và or còn in the book’s sentences.',items:[['L',0],['L',1],['L',3],['L',7]]}
};
const LESSON_3_FLOW = [
 {type:'vocab'}, {type:'dialogue',idx:0},
 {type:'grammar',idx:0}, {type:'lesson-practice',key:'quantity'},
 {type:'grammar',idx:1}, {type:'lesson-practice',key:'ordinals'},
 {type:'grammar',idx:2}, {type:'lesson-practice',key:'plurals'},
 {type:'grammar',idx:3}, {type:'lesson-practice',key:'degree'},
 {type:'dialogue',idx:1},
 {type:'grammar',idx:4}, {type:'lesson-practice',key:'alternatives'},
 {type:'grammar',idx:5}, {type:'lesson-practice',key:'descriptions'},
 {type:'grammar',idx:6}, {type:'lesson-practice',key:'manner'},
 {type:'grammar',idx:7}, {type:'lesson-practice',key:'also'},
 {type:'grammar',idx:8}, {type:'lesson-practice',key:'and'},
 {type:'culture'}, {type:'book-review'}
];
// In alternative questions either brief or complete answers are natural.
const l3HFull = [
 ['Cái áo ấy cũ.','Cái áo ấy mới.'],['Ngôi nhà kia đẹp.','Ngôi nhà kia xấu.'],['Chiếc xe này đắt.','Chiếc xe này rẻ.'],['Cô Hà dạy tiếng Việt.','Cô Nga dạy tiếng Việt.'],['Tờ báo ấy cũ.','Tờ báo ấy mới.'],['Tôi nói to.','Tôi nói nhỏ.'],['Toà nhà ấy cao.','Toà nhà ấy thấp.'],['Thắng vẽ đẹp.','Thắng vẽ xấu.'],['Cuốn từ điển ấy cũ.','Cuốn từ điển ấy mới.'],['Dũng trả lời đúng.','Dũng trả lời sai.'],['Bác sĩ Dung mua nhà.','Kỹ sư Dũng mua nhà.'],['Đấy là báo.','Đấy là tạp chí.'],['Bài tập này khó.','Bài tập này dễ.'],['Lan trả lời đúng.','Phương trả lời đúng.'],['Kia là cây cam.','Kia là cây chanh.'],['Bố mở cửa cho bà.','Mẹ mở cửa cho bà.'],['Cô giáo hỏi từ mới.','Cô giáo hỏi từ cũ.'],['Anh John nói tiếng Việt hay.','Anh Jeff nói tiếng Việt hay.'],['Cô Nga có quyển từ điển Việt-Anh mới.','Cô Thuý có quyển từ điển Việt-Anh mới.'],['Chiếc xe máy kia cũ.','Chiếc xe máy kia mới.'] ];
LESSON_3_SOURCE_DRILLS.H.forEach((item,i)=>item.alternatives.push(...l3HFull[i]));
LESSON_3_SOURCE_DRILLS.G[4].answers[1] = ['Không, anh ấy học nhiều lắm.','Anh ấy học nhiều lắm.'];
