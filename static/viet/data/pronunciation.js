// data/pronunciation.js — Pronunciation guide data
// Source: chapters/17_pronunciation_guide.md (Elementary Vietnamese, Binh Nhu Ngo)

const PRONUNCIATION_DATA = {

  // ─── THE SIX TONES ───────────────────────────────────────────────────────────
  tones: [
    {
      name: "mid-level",
      viet_name: "không dấu",
      diacritic_name: null,
      mark: "none",
      contour: "mid, level",
      description: "Starts at the mid point of the normal speaking voice range and remains stable during the pronunciation of a syllable. It is very important to keep this tone at the same pitch level in the flow of speech, without any fluctuation. Symbolized by the absence of any diacritic mark.",
      examples: [
        { viet: "ma", eng: "ghost" },
        { viet: "ba", eng: "three / father" },
        { viet: "ca", eng: "to sing" }
      ]
    },
    {
      name: "low-falling",
      viet_name: "thanh huyền",
      diacritic_name: "dấu huyền",
      mark: "grave accent ( ` )",
      contour: "starts slightly below mid, falls to bottom of range",
      description: "Starts just slightly lower than the mid point of the normal voice range and trails downward toward the bottom of the voice range. Symbolized by the grave accent (dấu huyền).",
      examples: [
        { viet: "mà", eng: "(sentence particle)" },
        { viet: "bà", eng: "grandmother" },
        { viet: "cà", eng: "eggplant" }
      ]
    },
    {
      name: "high-rising",
      viet_name: "thanh sắc",
      diacritic_name: "dấu sắc",
      mark: "acute accent ( ´ )",
      contour: "starts slightly above mid, rises sharply in the middle",
      description: "Starts a little higher than the mid-level tone, then approximately in the middle of the syllable the voice sharply rises. Symbolized by the acute accent (dấu sắc).",
      examples: [
        { viet: "má", eng: "mother (Southern)" },
        { viet: "bá", eng: "uncle (father's older brother)" },
        { viet: "cá", eng: "fish" }
      ]
    },
    {
      name: "low-falling-rising",
      viet_name: "thanh hỏi",
      diacritic_name: "dấu hỏi",
      mark: "hook above ( ̉ )",
      contour: "drops abruptly from low, then sweeps up at the end",
      description: "Starts at about the beginning point of the low-falling tone and drops rather abruptly, then is followed by a sweeping rise at the end of the syllable. Symbolized by an accent made of the top part of a question mark (dấu hỏi).",
      examples: [
        { viet: "mả", eng: "tomb, grave" },
        { viet: "bả", eng: "bait/poison" },
        { viet: "cả", eng: "all, even" }
      ]
    },
    {
      name: "high-rising broken",
      viet_name: "thanh ngã",
      diacritic_name: "dấu ngã",
      mark: "tilde ( ~ )",
      contour: "high rising pitch with glottal stop",
      description: "Has a high rising pitch starting as high as the high-rising tone and is accompanied by a glottal stop. Symbolized by the tilde (dấu ngã).",
      examples: [
        { viet: "mã", eng: "horse (literary)" },
        { viet: "bã", eng: "residue, dregs" },
        { viet: "cã", eng: "(rare form)" }
      ]
    },
    {
      name: "low-falling broken",
      viet_name: "thanh nặng",
      diacritic_name: "dấu nặng",
      mark: "dot below ( . )",
      contour: "low, drops abruptly, cut off by strong glottal stop",
      description: "Has a low pitch starting as low as the low-falling tone and then dropping very sharply. It is almost immediately cut off by a strong glottal stop. Symbolized by a subscript dot (dấu nặng). Syllables with stop final consonants p, t, c/ch may have only the high-rising or the low-falling broken tone.",
      examples: [
        { viet: "mạ", eng: "rice seedlings" },
        { viet: "bạ", eng: "arbitrary, random" },
        { viet: "cạ", eng: "to scrape" }
      ]
    }
  ],

  // ─── VOWELS ──────────────────────────────────────────────────────────────────
  vowels: [
    // Simple / nuclear vowels
    {
      symbol: "a",
      type: "simple",
      unit: 1,
      description: "A is a low central and unrounded vowel. When producing this vowel, the mouth is wide open, and the tongue is in the lowest position. This vowel is almost like the English vowel [a:] as in calm, father, heart.",
      examples: [{ viet: "ba", eng: "three / father" }, { viet: "ma", eng: "ghost" }]
    },
    {
      symbol: "i / y",
      type: "simple",
      unit: 1,
      description: "I is a high front and unrounded vowel. The lips are spread, the tongue tip is in a low position, and the front of the tongue is rising towards the hard palate. This vowel is almost like the English vowel [i:] as in field, team, key. The character y is used when i forms a syllable alone (y 'medicine', ý 'idea'), in the diphthong ia without initial before a final, and in some words alongside i (hi vọng / hy vọng).",
      examples: [{ viet: "mi", eng: "noodle soup" }, { viet: "y", eng: "medicine" }, { viet: "ý", eng: "idea, thought" }]
    },
    {
      symbol: "u",
      type: "simple",
      unit: 1,
      description: "U is a high back and rounded vowel. The tongue tip is in a low position and away from the lower front teeth. The lips are sharply rounded. This vowel is almost like the English vowel [u:] as in boot, move, shoe.",
      examples: [{ viet: "tu", eng: "to practice (Buddhism)" }, { viet: "bu", eng: "mother (dialectal)" }]
    },
    {
      symbol: "ơ",
      type: "simple",
      unit: 2,
      description: "Ơ is a mid central unrounded vowel. The lips keep a neutral position, and the front of the tongue is rising towards the point between the hard palate and the velum. It is produced to some degree like the schwa [ə] in English (as in alone, system, easily), but unlike English schwa it always functions as the main vowel of a syllable.",
      examples: [{ viet: "bơ", eng: "butter" }, { viet: "thơ", eng: "poetry" }]
    },
    {
      symbol: "ư",
      type: "simple",
      unit: 2,
      description: "Ư is a high central and unrounded vowel. The tongue blade is moving a little backwards and tense, and the back of the tongue is rising towards the velum. In the central position of the tongue, ư is the least open vowel, a is the most open vowel, and ơ is the half-open (or half-close) vowel.",
      examples: [{ viet: "tư", eng: "private; four (literary)" }, { viet: "thư", eng: "letter (correspondence)" }]
    },
    {
      symbol: "ê",
      type: "simple",
      unit: 3,
      description: "Ê is a mid front and unrounded vowel. The tip of the tongue is in a low position close to the lower front teeth, the back of the tongue rises slightly toward the hard palate, and the mouth is open wider than in pronouncing i.",
      examples: [{ viet: "phê", eng: "to criticize; high (slang)" }, { viet: "bề", eng: "side, dimension" }]
    },
    {
      symbol: "e",
      type: "simple",
      unit: 3,
      description: "E is a low front and unrounded vowel. The tongue has almost the same position as in the production of ê; however, the place of articulation is deeper than ê, and the mouth is open wider than ê.",
      examples: [{ viet: "nghe", eng: "to listen, to hear" }, { viet: "bé", eng: "small, little" }]
    },
    {
      symbol: "ô",
      type: "simple",
      unit: 3,
      description: "Ô is a mid back and rounded vowel. The blade of the tongue is moving backwards, and the tip of the tongue is in a very low position. The lips are moving forwards and rounded, and the mouth is open wider than in producing u.",
      examples: [{ viet: "khô", eng: "dry" }, { viet: "tổ", eng: "nest; organization" }]
    },
    {
      symbol: "o",
      type: "simple",
      unit: 3,
      description: "O is a low back and rounded vowel, produced in a deeper position than ô. The lips are moving forwards and rounded, and the mouth is open wider than in production of ô.",
      examples: [{ viet: "mò", eng: "to grope, feel about" }, { viet: "đỏ", eng: "red" }]
    },
    {
      symbol: "ă",
      type: "simple",
      subtype: "short",
      unit: 5,
      description: "Ă is one of two short vowels in Vietnamese (the other being â). It is pronounced shorter than its long counterpart a. The short vowels ă and â are always followed by a final. Ă is indicated by ă when followed by the final consonants p, t, [k], m, n, ng, and by a when followed by the final semivowels y and u (e.g., tay, đau).",
      examples: [{ viet: "tay", eng: "hand" }, { viet: "mắt", eng: "eye" }, { viet: "năm", eng: "year; five" }]
    },
    {
      symbol: "â",
      type: "simple",
      subtype: "short",
      unit: 5,
      description: "Â is the short counterpart of ơ, pronounced shorter than ơ. Like ă, â is always followed by a final.",
      examples: [{ viet: "tây", eng: "west; Western" }, { viet: "mấy", eng: "how many; a few" }, { viet: "cân", eng: "scale; kilogram" }]
    },
    // Diphthongs
    {
      symbol: "ia / iê",
      type: "diphthong",
      unit: 4,
      description: "The diphthong ia/iê is a falling (descendant) diphthong: the first vowel i is the main vowel and is pronounced longer and stronger. In open syllables (no final), the second vowel is pronounced as a neutralized mid central vowel [ʌ] between ơ and a (e.g., tia = ti[ʌ]). In closed syllables with a final semivowel, the second vowel is pronounced more closed (e.g., miếu 'temple' vs. mía 'sugar cane'). In labialized syllables, written as ya/yê (e.g., khuya, quyển). The diphthong iê is represented by yê when followed by a final in syllables without an initial (e.g., yêu, yến).",
      examples: [
        { viet: "tia", eng: "ray (of light)" },
        { viet: "mía", eng: "sugar cane" },
        { viet: "miếu", eng: "temple" },
        { viet: "yêu", eng: "to love" }
      ]
    },
    {
      symbol: "ưa / ươ",
      type: "diphthong",
      unit: 4,
      description: "The diphthong ưa/ươ is a falling diphthong with ư as the main vowel. In open syllables the second vowel is [ʌ] (e.g., tưa = tư[ʌ]). In closed syllables the second vowel is more closed (e.g., lười 'lazy' vs. lừa 'to deceive').",
      examples: [
        { viet: "thừa", eng: "surplus, leftover" },
        { viet: "lười", eng: "lazy" },
        { viet: "lừa", eng: "to deceive; donkey" }
      ]
    },
    {
      symbol: "ua / uô",
      type: "diphthong",
      unit: 4,
      description: "The diphthong ua/uô is a falling diphthong with u as the main vowel. In open syllables the second vowel is [ʌ] (e.g., tua = tu[ʌ]). In closed syllables the second vowel is more closed (e.g., muối 'salt' vs. múa 'to dance').",
      examples: [
        { viet: "thùa", eng: "loose stitch" },
        { viet: "muối", eng: "salt" },
        { viet: "múa", eng: "to dance" }
      ]
    }
  ],

  // ─── INITIAL CONSONANTS ──────────────────────────────────────────────────────
  initials: [
    {
      symbol: "m",
      ipa: "m",
      unit: 1,
      description: "Similar to the English consonant sound m.",
      examples: [{ viet: "ma", eng: "ghost" }, { viet: "mi", eng: "noodle" }, { viet: "mu", eng: "hat (dialectal)" }]
    },
    {
      symbol: "b",
      ipa: "ɓ",
      unit: 1,
      description: "Similar to the English consonant sound b.",
      examples: [{ viet: "ba", eng: "three; father" }, { viet: "bi", eng: "marble; sad" }, { viet: "bu", eng: "mother (dialectal)" }]
    },
    {
      symbol: "v",
      ipa: "v",
      unit: 1,
      description: "Similar to the English consonant sound v.",
      examples: [{ viet: "va", eng: "to collide" }, { viet: "vi", eng: "because; fin" }, { viet: "vì", eng: "because" }]
    },
    {
      symbol: "ph",
      ipa: "f",
      unit: 1,
      description: "Represents the sound [f], similar to the English consonant f.",
      examples: [{ viet: "pha", eng: "to mix; to brew" }, { viet: "phi", eng: "to fly; non-" }, { viet: "phở", eng: "pho noodle soup" }]
    },
    {
      symbol: "đ",
      ipa: "ɗ",
      unit: 1,
      description: "Represents the sound [d], similar to the English consonant d.",
      examples: [{ viet: "đa", eng: "banyan tree" }, { viet: "đi", eng: "to go" }, { viet: "đỏ", eng: "red" }]
    },
    {
      symbol: "n",
      ipa: "n",
      unit: 1,
      description: "Similar to the English consonant sound n.",
      examples: [{ viet: "na", eng: "custard apple" }, { viet: "ni", eng: "nun (Buddhist)" }]
    },
    {
      symbol: "l",
      ipa: "l",
      unit: 1,
      description: "Similar to the English consonant sound l.",
      examples: [{ viet: "la", eng: "to shout" }, { viet: "li", eng: "one-hundredth (unit)" }, { viet: "lu", eng: "large clay jar" }]
    },
    {
      symbol: "t",
      ipa: "t",
      unit: 1,
      description: "The voiceless counterpart of the voiced consonant [d]. It can never be pronounced as a voiced sound like the English t in water or better. The Vietnamese t is an unaspirated consonant; it must not be confused with the aspirated consonant th. Must always be unaspirated.",
      examples: [{ viet: "ta", eng: "we (inclusive)" }, { viet: "ti", eng: "service; tiny" }, { viet: "tu", eng: "to practice Buddhism" }]
    },
    {
      symbol: "h",
      ipa: "h",
      unit: 1,
      description: "H is a glottal voiceless fricative consonant which sounds almost like the English consonant h.",
      examples: [{ viet: "ha", eng: "to exhale; to laugh (ha ha)" }, { viet: "hi", eng: "hee (laugh); rare" }, { viet: "hơ", eng: "to warm (by fire)" }]
    },
    {
      symbol: "c / k / qu",
      ipa: "k",
      unit: 2,
      description: "The consonant [k] is similar to the English consonant [k]. It is represented by c (e.g., cư, cơ, ca), by k before the vowels i, ê, e (e.g., ký, kê, kẻ), and by qu when labialization is present (e.g., quả, queo, quý).",
      examples: [{ viet: "ca", eng: "to sing; glass/cup" }, { viet: "ký", eng: "to sign" }, { viet: "quả", eng: "fruit; result" }]
    },
    {
      symbol: "ng / ngh",
      ipa: "ŋ",
      unit: 2,
      description: "Ng [ŋ] is a velar voiced stop nasal consonant. The tongue blade moves backwards, with the back of the tongue contacting the velum, which is lowered to allow air to escape through the nasal cavity. Unlike English, where ng only appears at the end of syllables (hang, long, thing), Vietnamese ng can be an initial consonant. Before i, ê, e, the spelling is ngh (nghỉ, nghề, nghe).",
      examples: [{ viet: "nga", eng: "Russia; elegant (literary)" }, { viet: "nghe", eng: "to listen, hear" }, { viet: "nghỉ", eng: "to rest" }]
    },
    {
      symbol: "kh",
      ipa: "x",
      unit: 2,
      description: "Kh [χ] is a velar voiceless fricative consonant, created by narrowing the passage between the back of the tongue and the roof of the mouth. It is similar to the German ch in machen/Bach, the Spanish j in joven, or the Russian х in халат. It is quite different from [k]: Vietnamese [k] and kh contrast as unaspirated vs. fricative.",
      examples: [{ viet: "khơ", eng: "(drill syllable)" }, { viet: "khi", eng: "when; moment" }, { viet: "khô", eng: "dry" }]
    },
    {
      symbol: "g / gh",
      ipa: "ɣ",
      unit: 2,
      description: "G [γ] is a velar voiced fricative consonant, the voiced counterpart of the voiceless consonant kh. The tongue blade moves backwards, the tongue tip is at the bottom of the lower teeth, and the back of the tongue rises toward the velum, leaving a narrow channel through which air squeezes out. Unlike English g (a stop), Vietnamese g is a fricative. Before i, ê, e, spelling is gh (ghì, ghê, ghé).",
      examples: [{ viet: "ga", eng: "train station; gas" }, { viet: "ghi", eng: "to note, record" }, { viet: "ghê", eng: "terrible; chair (Southern)" }]
    },
    {
      symbol: "nh",
      ipa: "ɲ",
      unit: 3,
      description: "Nh [ɲ] is a palatal nasal consonant, created with the tip of the tongue lowered toward the lower teeth and the back of the tongue rising toward the hard palate and contacting it. English does not have this consonant at the beginning of a syllable (though it appears in onion). It is similar to the French gn in campagne/signal or the Spanish ñ in año/España.",
      examples: [{ viet: "nha", eng: "dental (as in nha sĩ, dentist)" }, { viet: "nhờ", eng: "to ask a favor; thanks to" }, { viet: "nhủ", eng: "to remind oneself" }]
    },
    {
      symbol: "th",
      ipa: "tʰ",
      unit: 4,
      description: "Th [tʰ] is an alveolar voiceless aspirated stop consonant. The organs of speech are in a similar position to t, but th is pronounced with aspirated release. The Vietnamese t and th contrast as unaspirated vs. aspirated and distinguish word meanings: ta 'we' vs. tha 'forgive,' tơ 'silk' vs. thơ 'poetry,' tư 'private' vs. thư 'letter.' Note: Vietnamese th is not the English th (neither [ð] as in that nor [θ] as in think).",
      examples: [{ viet: "tha", eng: "to forgive; to carry" }, { viet: "thơ", eng: "poetry" }, { viet: "thư", eng: "letter (correspondence)" }]
    },
    {
      symbol: "ch",
      ipa: "c",
      unit: 4,
      description: "Ch [c] is a palatal voiceless stop consonant. The tongue tip is down near the backs of the lower teeth and the contact is made by the blade against the hard palate. The Vietnamese ch differs from English ch: Vietnamese ch is a palatal stop produced by the tongue tip being down near the lower teeth with the blade rising toward the back of the alveolar ridge and the front of the hard palate.",
      examples: [{ viet: "cha", eng: "father" }, { viet: "chờ", eng: "to wait" }, { viet: "chủ", eng: "owner; main, primary" }]
    },
    {
      symbol: "tr",
      ipa: "ʈʂ",
      unit: 4,
      description: "Tr [ʧ] is a retroflex voiceless stop consonant. The tongue tip rises and is slightly curled back, while the front of the tongue blade makes contact with the alveolar ridge. The Hanoi dialect does not distinguish tr from ch; both are pronounced like ch. Unlike English tr (two separate sounds), Vietnamese tr indicates a single consonant.",
      examples: [{ viet: "trà", eng: "tea" }, { viet: "tre", eng: "bamboo" }, { viet: "trí", eng: "intelligence, wit" }]
    },
    {
      symbol: "d / gi",
      ipa: "z",
      unit: 5,
      description: "D/gi [z] is an alveolar voiced fricative consonant, denoted by either d or the combination gi. The sound [z] is similar to English z in zebra. In the Hanoi dialect, d, gi, and r are all pronounced as [z], but they differ in spelling: ra 'to go out' vs. da 'skin' vs. gia 'family.' When gi occurs before the nuclear vowel i, one character i is dropped: gì.",
      examples: [{ viet: "da", eng: "skin" }, { viet: "dì", eng: "maternal aunt" }, { viet: "gia", eng: "family" }, { viet: "gì", eng: "what; anything" }]
    },
    {
      symbol: "r",
      ipa: "ʐ",
      unit: 5,
      description: "R [ʐ] is a retroflex voiced fricative consonant. The tongue tip rises and is slightly curled back, and the front of the tongue rises towards the hard palate. It resembles the sound of g in the word genre. In the Hanoi dialect, r sounds like [z] and is not distinguished from d/gi in pronunciation, though they differ in spelling.",
      examples: [{ viet: "ra", eng: "to go out; out" }, { viet: "rổ", eng: "bamboo basket" }, { viet: "rìa", eng: "edge, rim" }]
    },
    {
      symbol: "x",
      ipa: "s",
      unit: 5,
      description: "X [s] is the voiceless counterpart of the consonant [z]; it is similar to the English sound s in sand, some. In the Hanoi dialect, x and s are not distinguished in pronunciation (both become [s]), though they differ in spelling: xa 'far' vs. sa 'to fall, drop'; xử 'to judge' vs. sử 'history'.",
      examples: [{ viet: "xa", eng: "far" }, { viet: "xế", eng: "afternoon; to decline" }, { viet: "xử", eng: "to judge" }]
    },
    {
      symbol: "s",
      ipa: "ʂ",
      unit: 5,
      description: "S [ʂ] is a retroflex voiceless fricative consonant, the voiceless counterpart of the voiced consonant [ʐ]. It is to some degree similar to English sh in shall, show. In the Hanoi dialect, s sounds like [s] and is not distinguished from x in pronunciation: sa 'to fall' vs. xa 'far'; sử 'history' vs. xử 'to judge'.",
      examples: [{ viet: "sa", eng: "to fall, drop" }, { viet: "sĩ", eng: "scholar; title suffix" }, { viet: "sử", eng: "history" }]
    }
  ],

  // ─── FINAL CONSONANTS ────────────────────────────────────────────────────────
  finals: [
    {
      symbol: "m",
      ipa: "m",
      description: "Bilabial nasal final. Created like the initial m. Common final consonant.",
      examples: [{ viet: "tôm", eng: "shrimp" }, { viet: "năm", eng: "year; five" }, { viet: "cơm", eng: "cooked rice" }]
    },
    {
      symbol: "n",
      ipa: "n",
      description: "Alveolar nasal final. Created like the initial n.",
      examples: [{ viet: "con", eng: "child; animal classifier" }, { viet: "bàn", eng: "table; to discuss" }, { viet: "cần", eng: "to need" }]
    },
    {
      symbol: "ng / nh",
      ipa: "ŋ",
      description: "Velar nasal final [ŋ], with two spelling variants depending on the preceding vowel. After mid vowels ư, â, a, ă and the three diphthongs iê, ươ, uô, written as ng (deep velar stops). After back rounded vowels u, ô, o, the finals are pronounced as labialized variants (lips come together at end of syllable), still written ng. After front vowels i, ê, e, the final is slightly palatalized and written as nh. Only syllables where i, ê, e are followed by nh/ch are short and tense.",
      examples: [
        { viet: "đứng", eng: "to stand" },
        { viet: "đồng", eng: "copper; field; Vietnamese currency" },
        { viet: "tính", eng: "nature; to calculate" },
        { viet: "bệnh", eng: "illness, disease" }
      ]
    },
    {
      symbol: "p",
      ipa: "p̚",
      description: "Bilabial voiceless stop final. Unlike English p (plosive with egressive airstream), Vietnamese final p is an implosive — made without a burst of air when the closure is released. Syllables with final p may have only the high-rising or low-falling broken tone.",
      examples: [{ viet: "bóp", eng: "to squeeze; wallet" }, { viet: "hộp", eng: "box, tin" }, { viet: "ngụp", eng: "to dive, submerge" }]
    },
    {
      symbol: "t",
      ipa: "t̚",
      description: "Alveolar voiceless stop final. An implosive, unlike the English plosive t. Syllables with final t may have only the high-rising or low-falling broken tone.",
      examples: [{ viet: "thót", eng: "to jump (of heart)" }, { viet: "mắt", eng: "eye" }, { viet: "biết", eng: "to know" }]
    },
    {
      symbol: "c / ch",
      ipa: "k̚",
      description: "Velar voiceless stop final [k], with two spelling variants. After mid vowels ư, â, a, ă and the three diphthongs iê, ươ, uô, written as c (deep velar stops). After back rounded vowels u, ô, o, written as c with labialized pronunciation (lips come together). After front vowels i, ê, e, slightly palatalized and written as ch. Final c/ch is an implosive. Syllables with final c/ch may have only the high-rising or low-falling broken tone.",
      examples: [
        { viet: "các", eng: "various, plural marker" },
        { viet: "học", eng: "to study, learn" },
        { viet: "thích", eng: "to like" },
        { viet: "nghịch", eng: "naughty; contrary" }
      ]
    },
    {
      symbol: "[i] final semivowel",
      ipa: "j",
      description: "The final semivowel [i], pronounced shorter than the nuclear vowel i. After a long nuclear vowel it is shorter; after a short vowel it is longer (e.g., tai 'ear' vs. tay 'hand'). Represented by i (bụi, tôi, coi, gửi, mới, ai). Exception: after short vowels ă and â, written as y (tay, tây). Never precedes front nuclear vowels i, ê, e, ia/iê.",
      examples: [
        { viet: "tai", eng: "ear" },
        { viet: "tay", eng: "hand" },
        { viet: "tôi", eng: "I, me" },
        { viet: "mới", eng: "new" }
      ]
    },
    {
      symbol: "[u] final semivowel",
      ipa: "w",
      description: "The final semivowel [u], pronounced shorter than the nuclear vowel u. Represented by u (kêu, chịu, đau, hươu, gấu). Exception: after nuclear e and long a, written as o (đeo, táo). Never precedes rounded nuclear vowels u, ô, o, ua/uô.",
      examples: [
        { viet: "cao", eng: "high, tall" },
        { viet: "cau", eng: "betel nut" },
        { viet: "kêu", eng: "to call out, to cry" },
        { viet: "đau", eng: "pain, painful" }
      ]
    }
  ],

  // ─── DRILL EXERCISES ─────────────────────────────────────────────────────────
  drills: [
    // --- TONE RECOGNITION ---
    {
      type: "mc",
      category: "tones",
      question: "Which tone is used in the word 'ba' (three / father)?",
      correct: "mid-level (không dấu)",
      options: ["mid-level (không dấu)", "low-falling (huyền)", "high-rising (sắc)", "low-falling broken (nặng)"]
    },
    {
      type: "mc",
      category: "tones",
      question: "Which tone does the grave accent ( ` ) represent?",
      correct: "low-falling (dấu huyền)",
      options: ["low-falling (dấu huyền)", "high-rising (dấu sắc)", "low-falling-rising (dấu hỏi)", "high-rising broken (dấu ngã)"]
    },
    {
      type: "mc",
      category: "tones",
      question: "Which tone does the acute accent ( ´ ) represent?",
      correct: "high-rising (dấu sắc)",
      options: ["high-rising (dấu sắc)", "low-falling (dấu huyền)", "low-falling-rising (dấu hỏi)", "mid-level (không dấu)"]
    },
    {
      type: "mc",
      category: "tones",
      question: "Which tone does the hook above ( ̉ ) represent?",
      correct: "low-falling-rising (dấu hỏi)",
      options: ["low-falling-rising (dấu hỏi)", "high-rising broken (dấu ngã)", "low-falling broken (dấu nặng)", "high-rising (dấu sắc)"]
    },
    {
      type: "mc",
      category: "tones",
      question: "Which tone does the tilde ( ~ ) represent?",
      correct: "high-rising broken (dấu ngã)",
      options: ["high-rising broken (dấu ngã)", "low-falling-rising (dấu hỏi)", "low-falling (dấu huyền)", "mid-level (không dấu)"]
    },
    {
      type: "mc",
      category: "tones",
      question: "Which tone does the dot below ( . ) represent?",
      correct: "low-falling broken (dấu nặng)",
      options: ["low-falling broken (dấu nặng)", "high-rising broken (dấu ngã)", "low-falling (dấu huyền)", "mid-level (không dấu)"]
    },
    {
      type: "mc",
      category: "tones",
      question: "What is the Vietnamese name for the high-rising broken tone (tilde mark)?",
      correct: "dấu ngã",
      options: ["dấu ngã", "dấu hỏi", "dấu sắc", "dấu nặng"]
    },
    {
      type: "mc",
      category: "tones",
      question: "What is the Vietnamese name for the low-falling-rising tone?",
      correct: "dấu hỏi",
      options: ["dấu hỏi", "dấu ngã", "dấu huyền", "dấu sắc"]
    },
    {
      type: "mc",
      category: "tones",
      question: "How many tones does Vietnamese have?",
      correct: "6",
      options: ["6", "4", "5", "8"]
    },
    {
      type: "mc",
      category: "tones",
      question: "Which tones are the ONLY tones allowed in syllables that end with the stop consonants p, t, c/ch?",
      correct: "high-rising (sắc) and low-falling broken (nặng)",
      options: [
        "high-rising (sắc) and low-falling broken (nặng)",
        "mid-level (không dấu) and low-falling (huyền)",
        "low-falling-rising (hỏi) and high-rising broken (ngã)",
        "any tone is allowed"
      ]
    },
    {
      type: "mc",
      category: "tones",
      question: "The mid-level tone is described as:",
      correct: "starting at the mid point of the voice range and remaining stable",
      options: [
        "starting at the mid point of the voice range and remaining stable",
        "starting low and falling to the bottom",
        "starting high and rising sharply",
        "dropping abruptly and then rising at the end"
      ]
    },
    {
      type: "mc",
      category: "tones",
      question: "Which tone is accompanied by a glottal stop and has a high rising pitch?",
      correct: "high-rising broken (dấu ngã)",
      options: ["high-rising broken (dấu ngã)", "low-falling broken (dấu nặng)", "high-rising (dấu sắc)", "low-falling-rising (dấu hỏi)"]
    },
    {
      type: "mc",
      category: "tones",
      question: "Which tone is cut off immediately by a strong glottal stop at a low pitch?",
      correct: "low-falling broken (dấu nặng)",
      options: ["low-falling broken (dấu nặng)", "high-rising broken (dấu ngã)", "low-falling (dấu huyền)", "mid-level (không dấu)"]
    },

    // --- TONE MINIMAL PAIRS ---
    {
      type: "mc",
      category: "minimal-pairs",
      question: "What does 'bà' (low-falling tone) mean?",
      correct: "grandmother",
      options: ["grandmother", "three", "ghost", "fish"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "What does 'ba' (mid-level tone) mean?",
      correct: "three / father",
      options: ["three / father", "grandmother", "tomb", "bait"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "What does 'cá' (high-rising tone) mean?",
      correct: "fish",
      options: ["fish", "eggplant", "to sing", "all / even"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "What does 'cả' (low-falling-rising tone) mean?",
      correct: "all, even",
      options: ["all, even", "fish", "eggplant", "to sing"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "What does 'thơ' (mid-level tone) mean?",
      correct: "poetry",
      options: ["poetry", "silk", "private", "to forgive"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "What does 'tơ' (mid-level tone) mean?",
      correct: "silk",
      options: ["silk", "poetry", "letter", "to forgive"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "What does 'thư' (mid-level tone) mean?",
      correct: "letter (correspondence)",
      options: ["letter (correspondence)", "private", "silk", "exam"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "What does 'tư' (mid-level tone) mean?",
      correct: "private / four (literary)",
      options: ["private / four (literary)", "letter", "silk", "poetry"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "What does 'ta' (mid-level tone) mean?",
      correct: "we (inclusive)",
      options: ["we (inclusive)", "to forgive", "exam", "hand"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "What does 'tha' (mid-level tone) mean?",
      correct: "to forgive / to carry",
      options: ["to forgive / to carry", "we", "exam", "silk"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "Which word means 'to listen / to hear'?",
      correct: "nghe",
      options: ["nghe", "ngã", "nghĩ", "ngừng"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "Which word means 'sugar cane'?",
      correct: "mía",
      options: ["mía", "miếu", "mia", "miều"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "Which word means 'temple'?",
      correct: "miếu",
      options: ["miếu", "mía", "miểu", "miễu"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "Which word means 'salt'?",
      correct: "muối",
      options: ["muối", "múa", "mua", "muổi"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "Which word means 'to dance'?",
      correct: "múa",
      options: ["múa", "muối", "mua", "muổi"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "Which word means 'lazy'?",
      correct: "lười",
      options: ["lười", "lừa", "lứa", "lươi"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "Which word means 'to deceive' or 'donkey'?",
      correct: "lừa",
      options: ["lừa", "lười", "lứa", "lươi"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "What does 'đỏ' mean?",
      correct: "red",
      options: ["red", "dry", "to stand", "box"]
    },
    {
      type: "mc",
      category: "minimal-pairs",
      question: "What does 'học' mean?",
      correct: "to study, learn",
      options: ["to study, learn", "to box", "to squeeze", "box/tin"]
    },

    // --- VOWEL IDENTIFICATION ---
    {
      type: "mc",
      category: "vowels",
      question: "Which vowel is described as 'low central and unrounded' with the mouth wide open and tongue in lowest position?",
      correct: "a",
      options: ["a", "ơ", "ư", "ê"]
    },
    {
      type: "mc",
      category: "vowels",
      question: "Which vowel is described as 'high front and unrounded' with lips spread, similar to English [i:] in 'field'?",
      correct: "i",
      options: ["i", "ê", "e", "u"]
    },
    {
      type: "mc",
      category: "vowels",
      question: "Which vowel is described as 'high back and rounded' with lips sharply rounded, similar to English [u:] in 'boot'?",
      correct: "u",
      options: ["u", "ô", "o", "ư"]
    },
    {
      type: "mc",
      category: "vowels",
      question: "Which vowel is described as 'mid central unrounded', similar to the English schwa [ə] in unstressed syllables?",
      correct: "ơ",
      options: ["ơ", "ư", "â", "a"]
    },
    {
      type: "mc",
      category: "vowels",
      question: "Which vowel is described as 'high central and unrounded' — the least open among a, ơ, ư?",
      correct: "ư",
      options: ["ư", "ơ", "u", "â"]
    },
    {
      type: "mc",
      category: "vowels",
      question: "Which vowel is described as 'mid front and unrounded' with mouth open wider than i?",
      correct: "ê",
      options: ["ê", "e", "i", "ơ"]
    },
    {
      type: "mc",
      category: "vowels",
      question: "Which vowel is described as 'low front and unrounded' with place of articulation deeper than ê?",
      correct: "e",
      options: ["e", "ê", "a", "i"]
    },
    {
      type: "mc",
      category: "vowels",
      question: "Which vowel is described as 'mid back and rounded' with lips moving forwards and rounded?",
      correct: "ô",
      options: ["ô", "o", "u", "ư"]
    },
    {
      type: "mc",
      category: "vowels",
      question: "Which vowel is described as 'low back and rounded', produced in a deeper position than ô?",
      correct: "o",
      options: ["o", "ô", "u", "a"]
    },
    {
      type: "mc",
      category: "vowels",
      question: "How many diphthongs does Vietnamese have?",
      correct: "3 (ia/iê, ưa/ươ, ua/uô)",
      options: ["3 (ia/iê, ưa/ươ, ua/uô)", "2 (ia, ua)", "4", "6"]
    },
    {
      type: "mc",
      category: "vowels",
      question: "Vietnamese diphthongs are described as 'falling' (descendant). What does this mean?",
      correct: "The first vowel is the main vowel, pronounced longer and stronger",
      options: [
        "The first vowel is the main vowel, pronounced longer and stronger",
        "The pitch falls during the vowel",
        "The second vowel is the main vowel",
        "The diphthong is always in a closed syllable"
      ]
    },
    {
      type: "mc",
      category: "vowels",
      question: "In an open syllable (no final), the second vowel of a diphthong is pronounced as:",
      correct: "a neutralized mid central vowel [ʌ] between ơ and a",
      options: [
        "a neutralized mid central vowel [ʌ] between ơ and a",
        "a full ơ sound",
        "a full a sound",
        "completely silent"
      ]
    },
    {
      type: "mc",
      category: "vowels",
      question: "The short vowel ă is always followed by:",
      correct: "a final (consonant or semivowel)",
      options: ["a final (consonant or semivowel)", "another vowel", "nothing (open syllable)", "an initial consonant only"]
    },
    {
      type: "mc",
      category: "vowels",
      question: "When the short vowel ă is followed by the final semivowels y or u, how is it spelled?",
      correct: "with the letter a (e.g., tay, đau)",
      options: ["with the letter a (e.g., tay, đau)", "with ă (e.g., tăy)", "with â", "with ă always"]
    },

    // --- CONSONANT IDENTIFICATION ---
    {
      type: "mc",
      category: "consonants",
      question: "The consonant 'ph' in Vietnamese represents which sound?",
      correct: "[f] as in English 'f'",
      options: ["[f] as in English 'f'", "[p] as in English 'p'", "[v] as in English 'v'", "[b]"]
    },
    {
      type: "mc",
      category: "consonants",
      question: "The consonant 'ng' can appear as an initial consonant in Vietnamese. How does this differ from English?",
      correct: "In English, 'ng' only occurs at the end of syllables (hang, long); in Vietnamese it can begin a syllable",
      options: [
        "In English, 'ng' only occurs at the end of syllables (hang, long); in Vietnamese it can begin a syllable",
        "They are the same in both languages",
        "In Vietnamese, 'ng' only occurs at the end of syllables",
        "'ng' does not exist in Vietnamese"
      ]
    },
    {
      type: "mc",
      category: "consonants",
      question: "The consonant 'kh' [χ] is best compared to which sound in another language?",
      correct: "German 'ch' in Bach/machen or Spanish 'j' in joven",
      options: [
        "German 'ch' in Bach/machen or Spanish 'j' in joven",
        "English 'k' in cat",
        "English 'h' in hat",
        "French 'r' in rouge"
      ]
    },
    {
      type: "mc",
      category: "consonants",
      question: "What type of consonant is 'nh' [ɲ]?",
      correct: "palatal nasal",
      options: ["palatal nasal", "velar nasal", "alveolar nasal", "bilabial nasal"]
    },
    {
      type: "mc",
      category: "consonants",
      question: "The consonant 't' in Vietnamese is:",
      correct: "unaspirated voiceless alveolar stop",
      options: [
        "unaspirated voiceless alveolar stop",
        "aspirated voiceless alveolar stop",
        "voiced alveolar stop",
        "voiced retroflex stop"
      ]
    },
    {
      type: "mc",
      category: "consonants",
      question: "The consonant 'th' [tʰ] in Vietnamese is:",
      correct: "aspirated voiceless stop (like English t at the start of a stressed syllable)",
      options: [
        "aspirated voiceless stop (like English t at the start of a stressed syllable)",
        "the same as English 'th' in 'that' [ð]",
        "the same as English 'th' in 'think' [θ]",
        "an unaspirated stop"
      ]
    },
    {
      type: "mc",
      category: "consonants",
      question: "Before which vowels is the consonant [k] spelled as 'k' (not 'c')?",
      correct: "before i, ê, e",
      options: ["before i, ê, e", "before a, ơ, u", "before o, ô, u", "always spelled as c"]
    },
    {
      type: "mc",
      category: "consonants",
      question: "Before which vowels is 'ng' spelled as 'ngh'?",
      correct: "before i, ê, e",
      options: ["before i, ê, e", "before a, o, u", "before ơ, ư", "always spelled as ng"]
    },
    {
      type: "mc",
      category: "consonants",
      question: "The consonant 'g' [γ] in Vietnamese is described as:",
      correct: "a velar voiced FRICATIVE (unlike English g which is a stop)",
      options: [
        "a velar voiced FRICATIVE (unlike English g which is a stop)",
        "a velar voiced STOP like English g in 'give'",
        "a palatal nasal",
        "a bilabial stop"
      ]
    },
    {
      type: "mc",
      category: "consonants",
      question: "In the Hanoi (northern) dialect, which consonants are NOT distinguished in pronunciation?",
      correct: "d/gi and r (all pronounced as [z]); x and s (both pronounced as [s]); ch and tr (both as ch)",
      options: [
        "d/gi and r (all pronounced as [z]); x and s (both pronounced as [s]); ch and tr (both as ch)",
        "b and p",
        "m and n",
        "l and r only"
      ]
    },
    {
      type: "mc",
      category: "consonants",
      question: "Final stop consonants p, t, c/ch in Vietnamese are described as 'implosives'. What does this mean?",
      correct: "They are made WITHOUT a burst of air — no egressive airstream when the closure is released",
      options: [
        "They are made WITHOUT a burst of air — no egressive airstream when the closure is released",
        "They are made WITH a strong burst of air, like English p, t, k",
        "They are always aspirated",
        "They are voiced stops"
      ]
    },
    {
      type: "mc",
      category: "consonants",
      question: "After which vowels does the final [ŋ] become palatalized and is spelled 'nh'?",
      correct: "after front vowels i, ê, e",
      options: ["after front vowels i, ê, e", "after back vowels u, ô, o", "after mid vowels ư, â, a", "always spelled nh"]
    },
    {
      type: "mc",
      category: "consonants",
      question: "After which vowels does the final [k] become palatalized and is spelled 'ch'?",
      correct: "after front vowels i, ê, e",
      options: ["after front vowels i, ê, e", "after back vowels u, ô, o", "after mid vowels ư, â, a", "always spelled ch"]
    },
    {
      type: "mc",
      category: "consonants",
      question: "Which consonant is described as similar to English 's' in sand, and is the voiceless counterpart of [z]?",
      correct: "x [s]",
      options: ["x [s]", "s [ʂ]", "kh [χ]", "h [h]"]
    },
    {
      type: "mc",
      category: "consonants",
      question: "Which consonant is described as similar to English 'sh' in 'shall', and is a retroflex voiceless fricative?",
      correct: "s [ʂ]",
      options: ["s [ʂ]", "x [s]", "ch [c]", "tr [ʈʂ]"]
    },
    {
      type: "mc",
      category: "consonants",
      question: "The final semivowel [i] is represented by 'y' (not 'i') after which short vowels?",
      correct: "ă and â (e.g., tay, tây)",
      options: ["ă and â (e.g., tay, tây)", "ô and o", "u and ô", "a and ơ"]
    },
    {
      type: "mc",
      category: "consonants",
      question: "The final semivowel [u] is represented by 'o' (not 'u') after which nuclear vowels?",
      correct: "after nuclear e and long a (e.g., đeo, táo)",
      options: [
        "after nuclear e and long a (e.g., đeo, táo)",
        "after all vowels",
        "after i and ê",
        "after ô and o"
      ]
    }
  ],

  // ─── PEDAGOGICAL NOTES ───────────────────────────────────────────────────────
  notes: [
    {
      title: "Syllable structure",
      body: "A Vietnamese syllable may contain: an optional initial consonant, an optional labialization (rounding of the lips at the start), a nuclear vowel (required), an optional final consonant or semivowel, and a tone (required — all six tones are carried on every syllable). The nuclear vowel is the core of every syllable."
    },
    {
      title: "The six tones — contour summary",
      body: "1) Mid-level: starts mid, stays flat. 2) Low-falling: starts just below mid, trails down. 3) High-rising: starts just above mid, rises sharply. 4) Low-falling-rising: drops abruptly then sweeps up. 5) High-rising broken: high rising + glottal stop. 6) Low-falling broken: low, drops sharply, cut off by strong glottal stop."
    },
    {
      title: "Stop finals and tone restriction",
      body: "Syllables ending in the voiceless stop finals p, t, c/ch can carry only two tones: the high-rising tone (dấu sắc) or the low-falling broken tone (dấu nặng). In these syllables the high-rising tone starts much higher and rises more sharply than in open syllables, and the low-falling broken tone drops right at the beginning of the syllable."
    },
    {
      title: "Short vowels ă and â",
      body: "Vietnamese has two short vowels: ă (short counterpart of a) and â (short counterpart of ơ). They are always followed by a final — they never appear in open syllables. After final semivowels y and u, ă is written as a (tay 'hand', đau 'pain')."
    },
    {
      title: "Diphthongs in open vs. closed syllables",
      body: "In open syllables (no final), the second element of diphthongs ia, ưa, ua is a neutralized vowel [ʌ]. In closed syllables with a final semivowel, the second element is more closed. Compare: mía (open) vs. miếu (closed with semivowel [u]); lừa (open) vs. lười (closed); múa (open) vs. muối (closed)."
    },
    {
      title: "Spelling of diphthong ia/iê",
      body: "The diphthong ia/iê is written: as ia in open syllables with an initial consonant (mía, tia); as iê before a final consonant (miến, điện); as ya/yê in syllables without an initial consonant (yêu, yếu); and as ya/yê in labialized syllables (khuya, quyển)."
    },
    {
      title: "Tone mark placement in diphthongs",
      body: "When a diphthong is not followed by a final, the tone mark is placed over the FIRST vowel: mía, lừa, múa. When followed by a final, the mark goes over the SECOND vowel: miếu, miến, lười, lườn, muối, muốn. The dấu nặng follows the same rule (beneath instead of above)."
    },
    {
      title: "Labialization (Unit 6)",
      body: "Labialization is the rounding of the lips at the beginning of a syllable, occurring in syllables that do NOT contain rounded nuclear vowels. Labialization is represented by u before close vowels i, ê, ơ, â (huy, thuê, thuở, khuấy) and by o before e, a, ă (khoẻ, nhoà, hoay). When the initial is [k] with labialization, it is written as qu (quả, quý). Labialization never occurs with initial consonants b, ph, v, m, n, g, r, gi."
    },
    {
      title: "Velar finals ng/c vs. palatalized nh/ch",
      body: "The finals ng [ŋ] and c [k] have three variants: (1) deep velar (after mid vowels ư, â, a, ă and diphthongs iê, ươ, uô) → spelled ng and c; (2) labialized (after back rounded vowels u, ô, o) → still spelled ng and c, but lips come together at the end; (3) palatalized (after front vowels i, ê, e) → spelled nh and ch. Note: even after the diphthong iê, ng and c remain velar and are spelled ng and c (nghiêng, tiếc)."
    },
    {
      title: "Intonation vs. tone",
      body: "In Vietnamese, pitch differences primarily distinguish the lexical meanings of syllables (tones), not the syntactical meanings of sentences (intonation). However, in interrogative sentences, tones are generally pronounced at a higher overall pitch level than in assertive sentences, while the contrast between the six tones is maintained throughout the sentence."
    },
    {
      title: "Spelling of consonant [k]: c, k, qu",
      body: "The consonant [k] is spelled c before all vowels except i, ê, e (where it is spelled k). When labialization is combined with initial [k], the spelling is qu (quả, queo, quý). This means the letter q in Vietnamese always represents the combination of [k] + labialization."
    },
    {
      title: "Spelling of nuclear vowel i vs. y",
      body: "The nuclear vowel i is mostly written i. However, y is used: (a) when i forms a syllable alone (y 'medicine', ý 'idea'); (b) in the diphthong ia without an initial consonant and with a final; (c) in some words alongside i (hi vọng / hy vọng, kí / ký). In labialized syllables, i is written as y (huy, where y indicates nuclear i)."
    },
    {
      title: "Consonant g vs. English g",
      body: "Vietnamese g [γ] is a velar voiced FRICATIVE — air squeezes through a narrow channel. English g is a velar voiced STOP — the tongue completely cuts off the airflow then releases abruptly. These are fundamentally different sounds: Vietnamese 'ga' (train station) vs. English 'garment'."
    },
    {
      title: "Vietnamese Alphabet (Bảng chữ cái tiếng Việt)",
      body: "The Vietnamese alphabet contains: a (a), ă (á), â (ớ), b (bê), c (xê), d (dê), đ (đê), e (e), ê (ê), g (giê), h (hát), i (i), k (ca), l (el/e-lờ), m (em/e-mờ), n (en/e-nờ), o (o), ô (ô), ơ (ơ), p (pê), q (cu), r (er/e-rờ), s (éx/ét-xì), t (tê), u (u), ư (ư), v (vê), x (íchx/ích-xì), y (i-gờ-rếch)."
    }
  ]
};
