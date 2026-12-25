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
    id: "winter-break",
    // Korean winter break runs from late December through January, right
    // after the Christmas pack window ends; listed before lunar-new-year
    // so January shows the break pack and February the Seollal pack.
    windows: [["12-27", "01-31"]],
    name: ["Winter break", "겨울방학", "冬休み", "Vacaciones de invierno"],
    title: [
      "Winter break worksheets · free printable bingo & activities",
      "겨울방학 활동지 무료 인쇄 · 빙고판·미로·수학 문제지",
      "冬休みプリント無料印刷・ビンゴと迷路",
      "Actividades de invierno para imprimir gratis",
    ],
    desc: [
      "Free winter break printable pack: winter bingo cards, an English word search, mazes and math worksheets with answer keys for slow days at home. Print on A4 or save as PDF, no account needed.",
      "겨울방학 활동지를 무료로 인쇄하세요. 겨울 빙고판 만들기, 영어 단어찾기, 미로와 정답지 있는 수학 문제지를 A4로 인쇄하거나 PDF로 저장할 수 있습니다. 등록은 필요 없습니다.",
      "冬休みのプリントを無料で印刷。冬のビンゴ、英単語探し、迷路、解答付き算数プリントをA4印刷またはPDF保存できます。登録不要です。",
      "Pack gratuito de vacaciones de invierno: bingo de invierno, sopa de letras en inglés, laberintos y fichas de matemáticas con respuestas. Imprime en A4 o guarda en PDF, sin cuenta.",
    ],
    intro: [
      "For the long stretch between Christmas and the new term: a winter bingo the whole family can play, a word search for a quiet morning, and math worksheets with answer keys so kids can check their own work. Print a fresh card each day — the same 24 words shuffle into a different sheet every time.",
      "크리스마스부터 새 학기까지 이어지는 긴 겨울방학에 쓰기 좋은 묶음입니다. 가족이 함께 하는 겨울 빙고, 조용한 아침에 좋은 영어 단어찾기, 스스로 채점할 수 있는 정답지 있는 수학 문제지를 모았습니다. 같은 단어 24개가 장마다 다르게 섞이니 매일 새 빙고판을 인쇄해 보세요.",
      "クリスマスから新学期までの長い冬休みに。家族で遊べる冬のビンゴ、静かな朝の英単語探し、自分で丸つけできる解答付き算数プリントを用意しました。同じ24語が毎回違う並びになるので、毎日新しいカードを印刷できます。",
      "Para las semanas entre Navidad y el nuevo trimestre: un bingo de invierno para toda la familia, una sopa de letras para una mañana tranquila y fichas de matemáticas con respuestas para corregirse solos. Las mismas 24 palabras se mezclan distinto en cada hoja.",
    ],
    words: {
      en: ["snow", "sled", "mitten", "cocoa", "skating", "snowball", "icicle", "fireplace", "blanket", "winter", "frost", "ski", "snowman", "scarf", "gloves", "boots", "ice", "cold", "warm", "soup", "book", "puzzle", "holiday", "family"],
      ko: ["눈", "썰매", "벙어리장갑", "핫초코", "스케이트", "눈싸움", "고드름", "벽난로", "담요", "겨울", "서리", "스키", "눈사람", "목도리", "장갑", "부츠", "얼음", "추위", "따뜻함", "수프", "책", "퍼즐", "방학", "가족"],
      ja: ["雪", "そり", "ミトン", "ココア", "スケート", "雪合戦", "つらら", "暖炉", "毛布", "冬", "霜", "スキー", "雪だるま", "マフラー", "手袋", "ブーツ", "氷", "寒さ", "暖かさ", "スープ", "本", "パズル", "休み", "家族"],
      es: ["nieve", "trineo", "mitón", "cacao", "patinaje", "bola de nieve", "carámbano", "chimenea", "manta", "invierno", "escarcha", "esquí", "muñeco de nieve", "bufanda", "guantes", "botas", "hielo", "frío", "calor", "sopa", "libro", "rompecabezas", "vacaciones", "familia"],
    },
    activities: [
      "bingo/animals/",
      "word-search/animals/",
      "maze/medium/",
      "maze/easy/",
      "math/add-10/",
      "math/subtract-10/",
    ],
  },
  {
    id: "valentine",
    // Valentine's Day classroom parties cluster in the week before Feb 14;
    // listed before lunar-new-year so that week shows the Valentine pack,
    // while Seollal keeps the rest of its wider window.
    windows: [["02-07", "02-14"]],
    name: ["Valentine's Day", "발렌타인데이", "バレンタイン", "San Valentín"],
    title: [
      "Valentine's Day worksheets · free printable bingo & activities",
      "발렌타인데이 활동지 무료 인쇄 · 빙고판·하트 단어·수학 문제지",
      "バレンタイン プリント無料印刷・ビンゴと算数",
      "Actividades de San Valentín para imprimir gratis",
    ],
    desc: [
      "Free Valentine's Day printable pack: heart bingo cards, an English word search, mazes and math worksheets with answer keys for classroom parties. Print on A4 or save as PDF, no account needed.",
      "발렌타인데이 활동지를 무료로 인쇄하세요. 하트 빙고판 만들기, 영어 단어찾기, 미로와 정답지 있는 수학 문제지를 A4로 인쇄하거나 PDF로 저장할 수 있습니다.",
      "バレンタインのプリントを無料で印刷。ハートのビンゴ、英単語探し、迷路、解答付き算数プリントをA4印刷またはPDF保存できます。登録不要です。",
      "Pack gratuito de San Valentín: bingo de corazones, sopa de letras en inglés, laberintos y fichas de matemáticas con respuestas. Imprime en A4 o guarda en PDF, sin cuenta.",
    ],
    intro: [
      "For the classroom party or a quiet February afternoon: a Valentine bingo where every card shuffles the same 24 sweet words, a word search for early finishers, and math worksheets with answer keys. Edit the bingo words below to add your class names before printing.",
      "교실 파티나 조용한 2월 오후에 쓰기 좋은 묶음입니다. 같은 단어 24개가 장마다 다르게 섞이는 발렌타인 빙고, 먼저 끝낸 아이를 위한 영어 단어찾기, 정답지 있는 수학 문제지를 모았습니다. 인쇄 전에 아래 빙고 단어를 반 친구들 이름으로 바꿔 보세요.",
      "クラスのパーティーや静かな2月の午後に。同じ24語がシートごとに違う並びになるバレンタインビンゴ、早く終わった子向けの英単語探し、解答付き算数プリントを用意しました。印刷前にビンゴの言葉をクラスの名前にも変えられます。",
      "Para la fiesta del aula o una tarde tranquila de febrero: un bingo de San Valentín donde cada cartón mezcla las mismas 24 palabras dulces, una sopa de letras y fichas de matemáticas con respuestas. Edita las palabras con los nombres de tu clase antes de imprimir.",
    ],
    words: {
      en: ["heart", "love", "chocolate", "rose", "card", "candy", "cupid", "friend", "sweet", "pink", "red", "gift", "hug", "kiss", "flower", "valentine", "party", "cookie", "ribbon", "smile", "kind", "happy", "february", "letter"],
      ko: ["하트", "사랑", "초콜릿", "장미", "카드", "사탕", "큐피드", "친구", "달콤함", "분홍", "빨강", "선물", "포옹", "뽀뽀", "꽃", "발렌타인", "파티", "쿠키", "리본", "미소", "친절", "행복", "2월", "편지"],
      ja: ["ハート", "愛", "チョコレート", "バラ", "カード", "キャンディ", "キューピッド", "友達", "甘い", "ピンク", "赤", "プレゼント", "ハグ", "キス", "花", "バレンタイン", "パーティー", "クッキー", "リボン", "笑顔", "優しい", "幸せ", "2月", "手紙"],
      es: ["corazón", "amor", "chocolate", "rosa", "tarjeta", "caramelo", "Cupido", "amigo", "dulce", "rosa claro", "rojo", "regalo", "abrazo", "beso", "flor", "valentín", "fiesta", "galleta", "lazo", "sonrisa", "amable", "feliz", "febrero", "carta"],
    },
    activities: [
      "bingo/food/",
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
    faq: [
      [
        ["Can I print a different bingo card for every player?", "Yes. The same 24 Seollal words shuffle into a different card on each sheet, so a whole class or family can play together. Choose how many sheets you need above and print them on A4 or save them as PDF."],
        ["Do I need an account or email to print these worksheets?", "No. There is no sign-up and no email form — edit the words if you like, then print right away or save a PDF for Lunar New Year week."],
        ["What is included in this Lunar New Year pack?", "Seollal bingo cards, an English word search with a separate answer key, mazes, and math worksheets with answer keys. The bingo words are editable, so you can swap in your class names or family words before printing."],
        ["Are these Korean Seollal words or generic Lunar New Year words?", "They are Seollal words: hanbok, tteokguk, yut nori, kite flying and the New Year bow, in English, Korean, Japanese and Spanish versions of the same pack."],
      ],
      [
        ["참가자마다 다른 설날 빙고판을 인쇄할 수 있나요?", "네. 같은 설날 단어 24개가 장마다 다르게 섞여 반 전체나 가족이 함께할 수 있습니다. 위에서 필요한 장수를 고르고 A4로 인쇄하거나 PDF로 저장하세요."],
        ["인쇄하려면 가입이나 이메일 입력이 필요한가요?", "아니요. 가입도 이메일 입력도 없이 단어를 고친 뒤 바로 인쇄하거나, 설날 주간에 쓸 수 있게 PDF로 저장하면 됩니다."],
        ["설날 팩에는 무엇이 들어 있나요?", "설날 빙고판, 정답지를 따로 인쇄하는 영어 단어찾기, 미로, 정답지 있는 수학 문제지가 들어 있습니다. 빙고 단어는 반 친구 이름이나 가족 단어로 바꿔 인쇄할 수 있습니다."],
        ["중국식 설 단어가 아니라 한국 설날 단어인가요?", "네. 한복, 떡국, 윷놀이, 연날리기, 세배처럼 한국 설날 단어를 모았고, 같은 팩을 한국어·영어·일본어·스페인어로 쓸 수 있습니다."],
      ],
      [
        ["参加者ごとに違うビンゴカードを印刷できますか？", "はい。同じ24語がシートごとに違う並びになるので、クラス全員や家族で一緒に遊べます。上の画面で枚数を選び、A4印刷またはPDF保存してください。"],
        ["印刷に登録やメールアドレスは必要ですか？", "不要です。登録もメール入力もなく、言葉を編集してすぐ印刷したり、旧正月の週用にPDF保存したりできます。"],
        ["この旧正月パックには何が入っていますか？", "ビンゴ、解答を別に印刷できる英単語探し、迷路、解答付き算数プリントです。ビンゴの言葉はクラスの名前などに変えて印刷できます。"],
        ["韓国のソルラルの言葉ですか？", "はい。韓服、トック、ユンノリ、凧揚げ、お辞儀など韓国の旧正月の言葉を集め、同じパックを日本語・韓国語・英語・スペイン語で使えます。"],
      ],
      [
        ["¿Puedo imprimir un cartón de bingo distinto para cada jugador?", "Sí. Las mismas 24 palabras de Seollal se mezclan distinto en cada hoja, así que toda la clase o la familia puede jugar junta. Elige cuántas hojas necesitas e imprímelas en A4 o guárdalas en PDF."],
        ["¿Necesito una cuenta o un correo para imprimir?", "No. No hay registro ni formulario de correo: edita las palabras si quieres e imprime al momento o guarda un PDF para la semana del Año Nuevo Lunar."],
        ["¿Qué incluye este pack del Año Nuevo Lunar?", "Bingo de Seollal, una sopa de letras en inglés con clave de respuestas separada, laberintos y fichas de matemáticas con respuestas. Las palabras del bingo se pueden editar con nombres de tu clase o familia."],
        ["¿Son palabras coreanas de Seollal?", "Sí: hanbok, tteokguk, yut nori, cometas y la reverencia de Año Nuevo, en versiones en español, coreano, inglés y japonés del mismo pack."],
      ],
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
