// Seasonal printable packs. Each pack reuses the existing generators:
// the landing page embeds the bingo maker preset with the season word list,
// links to a word-search preset, and curates existing catalog activities.
// Localized text is [en, ko, ja, es], matching src/math.js and discovery.
export const seasons = [
  {
    id: "christmas",
    // Late November through Boxing Day, when classrooms and families print.
    windows: [["11-20", "12-26"]],
    name: ["Christmas", "크리스마스", "クリスマス", "Navidad"],
    title: [
      "Christmas worksheets · free printable bingo & activities",
      "크리스마스 활동지 무료 인쇄 · 빙고판·미로·수학 문제지",
      "クリスマス プリント無料印刷・ビンゴと迷路",
      "Actividades de Navidad para imprimir gratis",
    ],
    desc: [
      "Free Christmas printable pack: bingo cards, an English word search, mazes and math worksheets with answer keys. Print on A4 or save as PDF, no account needed.",
      "크리스마스 활동지를 무료로 인쇄하세요. 크리스마스 빙고판 만들기, 영어 단어찾기, 미로와 정답지 있는 수학 문제지를 A4로 인쇄하거나 PDF로 저장할 수 있습니다.",
      "クリスマスのプリントを無料で印刷。ビンゴ、英単語探し、迷路、解答付き算数プリントをA4印刷またはPDF保存できます。登録不要です。",
      "Pack navideño gratuito: bingo, sopa de letras en inglés, laberintos y fichas de matemáticas con respuestas. Imprime en A4 o guarda en PDF, sin cuenta.",
    ],
    intro: [
      "One pack for the Christmas party, the last week of class, or a quiet afternoon at home. Start with the Christmas bingo maker below — every sheet shuffles the same 24 words into a different card, so a whole class can play together. Then print a maze or a math worksheet with its answer key for early finishers.",
      "크리스마스 파티, 학기 마지막 주 수업, 집에서 보내는 오후에 쓰기 좋은 묶음입니다. 아래 크리스마스 빙고판 만들기부터 시작하세요. 같은 단어 24개가 장마다 다르게 섞여 반 전체가 함께할 수 있습니다. 먼저 끝낸 아이에게는 미로 찾기와 정답지 있는 수학 문제지를 이어서 인쇄해 주세요.",
      "クリスマスパーティー、学期最後の授業、家での午後に使えるセットです。まず下のクリスマスビンゴから。同じ24語がシートごとに違う並びになるので、クラス全員で遊べます。早く終わった子には迷路や解答付き算数プリントをどうぞ。",
      "Un pack para la fiesta de Navidad, la última semana de clase o una tarde en casa. Empieza con el bingo navideño: cada hoja mezcla las mismas 24 palabras en un cartón distinto. Después imprime un laberinto o una ficha de matemáticas con su clave de respuestas.",
    ],
    words: {
      en: ["santa", "reindeer", "snowman", "tree", "star", "gift", "bell", "candle", "wreath", "stocking", "ornament", "angel", "snowflake", "gingerbread", "candy", "sleigh", "chimney", "carol", "winter", "holiday", "ribbon", "cookie", "elf", "rudolph"],
      ko: ["산타", "순록", "눈사람", "크리스마스트리", "별", "선물", "종", "촛불", "리스", "양말", "장식", "천사", "눈꽃", "진저브레드", "사탕", "썰매", "굴뚝", "캐럴", "겨울", "휴일", "리본", "쿠키", "요정", "루돌프"],
      ja: ["サンタ", "トナカイ", "雪だるま", "ツリー", "星", "プレゼント", "ベル", "ろうそく", "リース", "靴下", "オーナメント", "天使", "雪の結晶", "ジンジャーブレッド", "キャンディ", "そり", "えんとつ", "キャロル", "冬", "休日", "リボン", "クッキー", "エルフ", "ルドルフ"],
      es: ["Papá Noel", "reno", "muñeco de nieve", "árbol", "estrella", "regalo", "campana", "vela", "corona", "calcetín", "adorno", "ángel", "copo de nieve", "jengibre", "caramelo", "trineo", "chimenea", "villancico", "invierno", "fiesta", "lazo", "galleta", "duende", "Rodolfo"],
    },
    activities: [
      "bingo/classroom/",
      "word-search/desserts-lunch/",
      "maze/easy/",
      "maze/medium/",
      "math/add-5/",
      "math/subtract-5/",
    ],
  },
  {
    id: "lunar-new-year",
    // Seollal moves with the lunar calendar (late Jan to mid Feb); the
    // window covers the usual preparation and holiday weeks.
    windows: [["01-05", "02-20"]],
    name: ["Lunar New Year", "설날", "旧正月", "Año Nuevo Lunar"],
    title: [
      "Lunar New Year worksheets · free printable Seollal activities",
      "설날 활동지 무료 인쇄 · 빙고판·설날 단어·수학 문제지",
      "旧正月プリント無料印刷・ビンゴと算数",
      "Actividades del Año Nuevo Lunar para imprimir gratis",
    ],
    desc: [
      "Free Lunar New Year printable pack: Seollal bingo cards, an English word search, mazes and math worksheets with answer keys. Print on A4 or save as PDF, no account needed.",
      "설날 활동지를 무료로 인쇄하세요. 설날 빙고판 만들기, 영어 단어찾기, 미로와 정답지 있는 수학 문제지를 A4로 인쇄하거나 PDF로 저장할 수 있습니다.",
      "旧正月のプリントを無料で印刷。ビンゴ、英単語探し、迷路、解答付き算数プリントをA4印刷またはPDF保存できます。登録不要です。",
      "Pack gratuito del Año Nuevo Lunar: bingo de Seollal, sopa de letras en inglés, laberintos y fichas de matemáticas con respuestas. Imprime en A4 o guarda en PDF, sin cuenta.",
    ],
    intro: [
      "Words for Seollal and the Lunar New Year — hanbok, tteokguk, kite flying and yut nori — in one printable pack. Make a bingo card for each family member below, then keep younger kids busy with a maze while the dumplings cook. Math worksheets include a separate answer key for checking together.",
      "한복, 떡국, 연날리기, 윷놀이까지 설날 단어를 한 묶음으로 모았습니다. 아래에서 가족 수만큼 설날 빙고판을 만들고, 만두가 익는 동안 아이들에게 미로 찾기를 건네세요. 수학 문제지는 정답지를 따로 인쇄해 함께 채점할 수 있습니다.",
      "韓服、トック、凧揚げ、ユンノリなど旧正月の言葉をまとめたプリントです。下で家族の人数分のビンゴを作り、餃子ができる間は迷路で遊びましょう。算数プリントは解答を別に印刷して一緒に確認できます。",
      "Palabras del Seollal y el Año Nuevo Lunar —hanbok, tteokguk, cometas y yut nori— en un solo pack. Crea un bingo para cada familiar y entretén a los pequeños con un laberinto. Las fichas de matemáticas incluyen la clave de respuestas por separado.",
    ],
    words: {
      en: ["seollal", "hanbok", "tteokguk", "dumpling", "kite", "yut nori", "bow", "family", "fortune", "luck", "health", "happiness", "spring", "moon", "lantern", "dragon", "rice cake", "soup", "gift", "calendar", "reunion", "traditional", "new year", "ancestor"],
      ko: ["설날", "한복", "떡국", "만두", "연날리기", "윷놀이", "세배", "가족", "복", "행운", "건강", "행복", "봄", "달", "등불", "용", "떡", "국", "선물", "달력", "모임", "전통", "새해", "조상"],
      ja: ["旧正月", "韓服", "トック", "餃子", "凧揚げ", "ユンノリ", "お辞儀", "家族", "福", "幸運", "健康", "幸福", "春", "月", "提灯", "龍", "餅", "スープ", "プレゼント", "カレンダー", "集まり", "伝統", "新年", "先祖"],
      es: ["Seollal", "hanbok", "tteokguk", "dumplings", "cometa", "yut nori", "reverencia", "familia", "fortuna", "suerte", "salud", "felicidad", "primavera", "luna", "farol", "dragón", "pastel de arroz", "sopa", "regalo", "calendario", "reunión", "tradición", "año nuevo", "antepasados"],
    },
    activities: [
      "bingo/food/",
      "word-search/food/",
      "bingo/animals/",
      "maze/medium/",
      "math/add-5/",
      "math/multiply-3/",
    ],
  },
  {
    id: "back-to-school",
    // Korean school year starts in early March; many other locales in
    // late August to September. Both preparation windows are covered.
    windows: [
      ["02-21", "03-20"],
      ["08-15", "09-15"],
    ],
    name: ["Back to school", "입학·새 학기", "入学・新学期", "Vuelta al cole"],
    title: [
      "Back-to-school worksheets · free printable bingo & math",
      "입학·새 학기 활동지 무료 인쇄 · 빙고판·수학 문제지",
      "入学・新学期プリント無料印刷・ビンゴと算数",
      "Actividades de vuelta al cole para imprimir gratis",
    ],
    desc: [
      "Free back-to-school printable pack: classroom bingo cards, an English word search, mazes and math worksheets with answer keys for the first weeks of term. Print on A4 or save as PDF.",
      "입학과 새 학기 첫 주에 쓰기 좋은 활동지를 무료로 인쇄하세요. 교실 빙고판 만들기, 영어 단어찾기, 미로와 정답지 있는 초등 수학 문제지를 A4로 인쇄하거나 PDF로 저장할 수 있습니다.",
      "入学・新学期の最初の週に使えるプリントを無料で印刷。教室ビンゴ、英単語探し、迷路、解答付き算数プリントをA4印刷またはPDF保存できます。",
      "Pack gratuito de vuelta al cole: bingo del aula, sopa de letras en inglés, laberintos y fichas de matemáticas con respuestas para las primeras semanas. Imprime en A4 o guarda en PDF.",
    ],
    intro: [
      "For the first days of a new class: an icebreaker bingo with school words, a word search for quiet time, and math worksheets with answer keys to check where everyone is starting from. Edit the bingo words below to add your class name, subjects, or the new teacher's name.",
      "새 학급 첫날을 위한 묶음입니다. 학교 단어로 하는 아이스브레이킹 빙고, 조용한 시간에 좋은 영어 단어찾기, 출발점을 확인하는 정답지 있는 수학 문제지를 모았습니다. 아래 빙고 단어를 반 이름이나 과목, 새 선생님 이름으로 바꿔 보세요.",
      "新しいクラスの最初の日に。学校の言葉のビンゴ、静かな時間の英単語探し、スタート地点を確認できる解答付き算数プリントを用意しました。下のビンゴの言葉をクラス名や教科、先生の名前に変えてみましょう。",
      "Para los primeros días de clase: un bingo rompehielos con palabras de la escuela, una sopa de letras para el rato tranquilo y fichas de matemáticas con respuestas. Edita las palabras del bingo con el nombre de tu clase o de tu maestro.",
    ],
    words: {
      en: ["backpack", "pencil", "notebook", "ruler", "eraser", "scissors", "glue", "crayon", "teacher", "friend", "classroom", "desk", "book", "library", "homework", "lunchbox", "bus", "shoes", "uniform", "timetable", "subject", "math", "reading", "science"],
      ko: ["책가방", "연필", "공책", "자", "지우개", "가위", "풀", "크레파스", "선생님", "친구", "교실", "책상", "책", "도서관", "숙제", "도시락", "버스", "신발", "교복", "시간표", "과목", "수학", "읽기", "과학"],
      ja: ["ランドセル", "鉛筆", "ノート", "定規", "消しゴム", "はさみ", "のり", "クレヨン", "先生", "友達", "教室", "机", "本", "図書館", "宿題", "お弁当", "バス", "靴", "制服", "時間割", "科目", "算数", "読書", "理科"],
      es: ["mochila", "lápiz", "cuaderno", "regla", "goma", "tijeras", "pegamento", "crayón", "maestro", "amigo", "aula", "escritorio", "libro", "biblioteca", "tarea", "lonchera", "autobús", "zapatos", "uniforme", "horario", "asignatura", "matemáticas", "lectura", "ciencias"],
    },
    activities: [
      "bingo/classroom/",
      "bingo/stationery-school/",
      "word-search/stationery-school/",
      "maze/easy/",
      "math/add-5/",
      "math/multiply-3/",
    ],
  },
];

// English words that fit the word-search grid (A–Z, 2–12 letters).
export const seasonWordSearchWords = (season) =>
  [
    ...new Set(
      season.words.en.map((w) => w.toUpperCase().replace(/[^A-Z]/g, "")),
    ),
  ]
    .filter((w) => w.length >= 2 && w.length <= 12)
    .slice(0, 10);
