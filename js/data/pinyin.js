/* ==========================================================================
   Complete Pinyin Table, Tone Contours, Sandhi Rules & Graded Mini-Stories
   ========================================================================== */

export const PINYIN_FINALS = [
  'a', 'o', 'e', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ong',
  'i', 'ia', 'ie', 'iao', 'iu', 'ian', 'in', 'iang', 'ing',
  'u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang', 'ü', 'üe'
];

export const PINYIN_INITIALS = [
  '', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l',
  'g', 'k', 'h', 'j', 'q', 'x',
  'zh', 'ch', 'sh', 'r', 'z', 'c', 's'
];

// Valid Mandarin Pinyin combinations (compact set for accurate chart)
const VALID_SYLLABLES = new Set([
  'a','o','e','ai','ei','ao','ou','an','en','ang','eng','er',
  'yi','ya','ye','yao','you','yan','yin','yang','ying','yong',
  'wu','wa','wo','wai','wei','wan','wen','wang','weng',
  'yu','yue','yuan','yun',
  'ba','bo','bai','bei','bao','ban','ben','bang','beng','bi','bie','biao','bian','bin','bing','bu',
  'pa','po','pai','pei','pao','pou','pan','pen','pang','peng','pi','pie','piao','pian','pin','ping','pu',
  'ma','mo','me','mai','mei','mao','mou','man','men','mang','meng','mi','mie','miao','miu','mian','min','ming','mu',
  'fa','fo','fei','fou','fan','fen','fang','feng','fu',
  'da','de','dai','dei','dao','dou','dan','den','dang','deng','dong','di','die','diao','diu','dian','ding','du','duo','dui','duan','dun',
  'ta','te','tai','tao','tou','tan','tang','teng','tong','ti','tie','tiao','tian','ting','tu','tuo','tui','tuan','tun',
  'na','ne','nai','nei','nao','nou','nan','nen','nang','neng','nong','ni','nie','niao','niu','nian','nin','niang','ning','nu','nuo','nuan','nü','nüe',
  'la','le','lai','lei','lao','lou','lan','lang','leng','long','li','lia','lie','liao','liu','lian','lin','liang','ling','lu','luo','luan','lun','lü','lüe',
  'ga','ge','gai','gei','gao','gou','gan','gen','gang','geng','gong','gu','gua','guo','guai','gui','guan','gun','guang',
  'ka','ke','kai','kei','kao','kou','kan','ken','kang','keng','kong','ku','kua','kuo','kuai','kui','kuan','kun','kuang',
  'ha','he','hai','hei','hao','hou','han','hen','hang','heng','hong','hu','hua','huo','huai','hui','huan','hun','huang',
  'ji','jia','jie','jiao','jiu','jian','jin','jiang','jing','jiong','ju','jue','juan','jun',
  'qi','qia','qie','qiao','qiu','qian','qin','qiang','qing','qiong','qu','que','quan','qun',
  'xi','xia','xie','xiao','xiu','xian','xin','xiang','xing','xiong','xu','xue','xuan','xun',
  'zha','zhe','zhai','zhei','zhao','zhou','zhan','zhen','zhang','zheng','zhong','zhi','zhu','zhua','zhuo','zhuai','zhui','zhuan','zhun','zhuang',
  'cha','che','chai','chao','chou','chan','chen','chang','cheng','chong','chi','chu','chua','chuo','chuai','chui','chuan','chun','chuang',
  'sha','she','shai','shei','shao','shou','shan','shen','shang','sheng','shi','shu','shua','shuo','shuai','shui','shuan','shun','shuang',
  're','rao','rou','ran','ren','rang','reng','rong','ri','ru','ruo','rui','ruan','run',
  'za','ze','zai','zei','zao','zou','zan','zen','zang','zeng','zong','zi','zu','zuo','zui','zuan','zun',
  'ca','ce','cai','cao','cou','can','cen','cang','ceng','cong','ci','cu','cuo','cui','cuan','cun',
  'sa','se','sai','sao','sou','san','sen','sang','seng','song','si','su','suo','sui','suan','sun'
]);

export function getChartSyllable(initial, final) {
  let syl = '';
  if (initial === '') {
    const map = {
      i: 'yi', ia: 'ya', ie: 'ye', iao: 'yao', iu: 'you', ian: 'yan', in: 'yin', iang: 'yang', ing: 'ying',
      u: 'wu', ua: 'wa', uo: 'wo', uai: 'wai', ui: 'wei', uan: 'wan', un: 'wen', uang: 'wang',
      ü: 'yu', üe: 'yue'
    };
    syl = map[final] || final;
  } else if ((initial === 'j' || initial === 'q' || initial === 'x') && (final === 'ü' || final === 'üe')) {
    syl = initial + final.replace('ü', 'u');
  } else {
    syl = initial + final;
  }
  return VALID_SYLLABLES.has(syl) ? syl : null;
}

const TONE_MARKS = {
  a: ['ā', 'á', 'ǎ', 'à'],
  e: ['ē', 'é', 'ě', 'è'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ']
};

export function addToneMark(syllable, tone) {
  if (!tone || tone < 1 || tone > 4) return syllable;
  const idx = tone - 1;
  if (syllable.includes('a')) return syllable.replace('a', TONE_MARKS.a[idx]);
  if (syllable.includes('e')) return syllable.replace('e', TONE_MARKS.e[idx]);
  if (syllable.includes('ou')) return syllable.replace('o', TONE_MARKS.o[idx]);
  // Otherwise last vowel
  const vowels = ['i', 'u', 'ü', 'o'];
  for (let i = syllable.length - 1; i >= 0; i--) {
    const ch = syllable[i];
    if (vowels.includes(ch)) {
      return syllable.slice(0, i) + TONE_MARKS[ch][idx] + syllable.slice(i + 1);
    }
  }
  return syllable;
}

// Representative Mandarin characters so Web Speech API pronounces the exact tone naturally!
export const TONE_TRAINER_ITEMS = [
  { base: 'ma', chars: ['妈', '麻', '马', '骂'], meaningsPt: ['mãe', 'linho', 'cavalo', 'xingar'], meaningsEn: ['mom', 'hemp', 'horse', 'scold'] },
  { base: 'ba', chars: ['八', '拔', '把', '爸'], meaningsPt: ['oito', 'puxar', 'segurar', 'pai'], meaningsEn: ['eight', 'pull', 'hold', 'dad'] },
  { base: 'shi', chars: ['师', '十', '史', '是'], meaningsPt: ['mestre', 'dez', 'história', 'ser'], meaningsEn: ['teacher', 'ten', 'history', 'to be'] },
  { base: 'shu', chars: ['书', '熟', '暑', '树'], meaningsPt: ['livro', 'maduro', 'calor', 'árvore'], meaningsEn: ['book', 'ripe', 'summer heat', 'tree'] },
  { base: 'yi', chars: ['一', '移', '椅', '艺'], meaningsPt: ['um', 'mover', 'cadeira', 'arte'], meaningsEn: ['one', 'move', 'chair', 'art'] },
  { base: 'mai', chars: ['咪', '埋', '买', '卖'], meaningsPt: ['(som)', 'enterrar', 'comprar', 'vender'], meaningsEn: ['(sound)', 'bury', 'buy', 'sell'] },
  { base: 'wen', chars: ['温', '文', '吻', '问'], meaningsPt: ['morno', 'cultura', 'beijar', 'perguntar'], meaningsEn: ['warm', 'culture', 'kiss', 'ask'] },
  { base: 'tang', chars: ['汤', '糖', '躺', '烫'], meaningsPt: ['sopa', 'açúcar', 'deitar', 'escaldante'], meaningsEn: ['soup', 'sugar', 'lie down', 'scalding'] },
  { base: 'hua', chars: ['花', '华', '滑', '画'], meaningsPt: ['flor', 'esplêndido', 'escorregar', 'pintar'], meaningsEn: ['flower', 'splendid', 'slip', 'paint'] },
  { base: 'shui', chars: ['虽', '谁', '水', '睡'], meaningsPt: ['embora', 'quem', 'água', 'dormir'], meaningsEn: ['although', 'who', 'water', 'sleep'] }
];

export const TONE_PAIR_ITEMS = [
  { word: '中国', pinyin: 'zhōngguó', tones: [1, 2], pt: 'China', en: 'China' },
  { word: '老师', pinyin: 'lǎoshī', tones: [3, 1], pt: 'professor', en: 'teacher' },
  { word: '学习', pinyin: 'xuéxí', tones: [2, 2], pt: 'estudar', en: 'to study' },
  { word: '明天', pinyin: 'míngtiān', tones: [2, 1], pt: 'amanhã', en: 'tomorrow' },
  { word: '再见', pinyin: 'zàijiàn', tones: [4, 4], pt: 'até logo', en: 'goodbye' },
  { word: '水果', pinyin: 'shuǐguǒ', tones: [3, 3], pt: 'fruta (lembre do sandhi: 2+3 na fala!)', en: 'fruit (sandhi: spoken 2+3!)' },
  { word: '快乐', pinyin: 'kuàilè', tones: [4, 4], pt: 'feliz', en: 'happy' },
  { word: '天气', pinyin: 'tiānqì', tones: [1, 4], pt: 'clima', en: 'weather' },
  { word: '熊猫', pinyin: 'xióngmāo', tones: [2, 1], pt: 'panda', en: 'panda' },
  { word: '问题', pinyin: 'wèntí', tones: [4, 2], pt: 'pergunta', en: 'question' },
  { word: '毛笔', pinyin: 'máobǐ', tones: [2, 3], pt: 'pincel', en: 'brush' },
  { word: '绿茶', pinyin: 'lǜchá', tones: [4, 2], pt: 'chá verde', en: 'green tea' }
];

export const TONE_RULES = [
  {
    titlePt: '1. Sandhi do 3º Tom (3 + 3 → 2 + 3)',
    titleEn: '1. Third-Tone Sandhi (3 + 3 → 2 + 3)',
    bodyPt: 'Quando dois terceiros tons aparecem seguidos, o primeiro é pronunciado como 2º tom (ascendente), embora na escrita continue escrito com o acento do 3º tom. Exemplo: 你好 (nǐ hǎo) soa como ní hǎo!',
    bodyEn: 'When two 3rd tones appear in a row, the first is spoken as a 2nd (rising) tone, while still written as a 3rd tone. Example: 你好 (nǐ hǎo) is spoken as ní hǎo!',
    sample: '你好'
  },
  {
    titlePt: '2. Regra do 不 (bù)',
    titleEn: '2. Tone Change of 不 (bù)',
    bodyPt: 'Originalmente 4º tom (bù), muda para 2º tom (bú) sempre que vem antes de outro 4º tom. Exemplo: 不是 (bú shì — não é), 不客气 (bú kèqi — de nada).',
    bodyEn: 'Normally 4th tone (bù), it flips to 2nd tone (bú) right before another 4th tone. Example: 不是 (bú shì — is not), 不客气 (bú kèqi — you’re welcome).',
    sample: '不是'
  },
  {
    titlePt: '3. Regra do 一 (yī)',
    titleEn: '3. Tone Change of 一 (yī)',
    bodyPt: 'Isolado ou contando é yī (1º). Antes de 4º tom vira yí (2º): 一个 (yí gè). Antes de 1º, 2º ou 3º tom vira yì (4º): 一起 (yìqǐ), 一天 (yì tiān).',
    bodyEn: 'Standalone or counting: yī (1st). Before 4th tone → yí (2nd): 一个 (yí gè). Before 1st/2nd/3rd tone → yì (4th): 一起 (yìqǐ).',
    sample: '一起'
  },
  {
    titlePt: '4. Consoantes j / q / x e o segredo do ü',
    titleEn: '4. Initials j / q / x & Hidden ü',
    bodyPt: 'Depois de j, q, x e y, a letra "u" SEMPRE tem som de "ü" (lábios arredondados como u dizendo i), mesmo sem os dois pontinhos! Ex.: 去 (qù), 学 (xué), 雨 (yǔ).',
    bodyEn: 'After j, q, x, and y, "u" is ALWAYS pronounced as "ü" (rounded lips saying ee), even without the dots! E.g. 去 (qù), 学 (xué), 雨 (yǔ).',
    sample: '学习'
  }
];

export const GRADED_STORIES = [
  {
    id: 'story-1',
    level: 'HSK 1',
    titlePt: 'Meu Dia Estudando Mandarim',
    titleEn: 'My Day Studying Mandarin',
    textS: '你好！我是学生。今天天气很好。早上我喝茶，看书，学习汉字。我爱写字，也爱听音乐。晚上我和好朋友一起吃饭，我们很开心！',
    textT: '你好！我是學生。今天天氣很好。早上我喝茶，看書，學習漢字。我愛寫字，也愛聽音樂。晚上我和好朋友一起吃飯，我們很開心！',
    transPt: 'Olá! Eu sou estudante. Hoje o clima está ótimo. De manhã eu tomo chá, leio livros e estudo caracteres chineses. Amo escrever hanzi e também amo ouvir música. À noite eu janto com meu melhor amigo — estamos muito felizes!',
    transEn: 'Hello! I am a student. Today the weather is wonderful. In the morning I drink tea, read books, and study Chinese characters. I love writing hanzi and listening to music too. In the evening I have dinner with my good friend — we are very happy!'
  },
  {
    id: 'story-2',
    level: 'HSK 2',
    titlePt: 'Um Passeio na Primavera',
    titleEn: 'A Walk in Springtime',
    textS: '春天来了！天很蓝，白云很美。周末我早早去爬山。山上有绿树，有红花，还有小猫在路边晒太阳。风轻轻吹过，真是安静又快乐的一天。',
    textT: '春天來了！天很藍，白雲很美。週末我早早去爬山。山上有綠樹，有紅花，還有小貓在路邊曬太陽。風輕輕吹過，真是安靜又快樂的一天。',
    transPt: 'A primavera chegou! O céu está bem azul e as nuvens brancas estão lindas. No fim de semana fui cedo caminhar na montanha. Lá havia árvores verdes, flores vermelhas e até um gatinho tomando sol na beira do caminho. O vento soprava suave — foi realmente um dia calmo e alegre.',
    transEn: 'Spring has arrived! The sky is bright blue and the white clouds are lovely. On the weekend I went hiking early. On the mountain there were green trees, red flowers, and even a kitten sunbathing by the trail. A gentle breeze blew — truly a peaceful and joyful day.'
  },
  {
    id: 'story-3',
    level: 'HSK 3',
    titlePt: 'O Encanto da Caligrafia',
    titleEn: 'The Charm of Calligraphy',
    textS: '学习书法需要安静的心。拿起毛笔，蘸一点墨水，在宣纸上一笔一画慢慢写。永字八法教会我们每一个笔顺的智慧。每天努力练习，梦想就会慢慢实现。',
    textT: '學習書法需要安靜的心。拿起毛筆，蘸一點墨水，在宣紙上一筆一畫慢慢寫。永字八法教會我們每一個筆順的智慧。每天努力練習，夢想就會慢慢實現。',
    transPt: 'Aprender caligrafia exige um coração sereno. Pegue o pincel, molhe um pouco na tinta nanquim e escreva devagar no papel arroz, traço por traço. Os Oito Princípios de Yong nos ensinam a sabedoria de cada ordem de traços. Praticando com dedicação todos os dias, os sonhos aos poucos se realizam.',
    transEn: 'Learning calligraphy requires a tranquil heart. Pick up the brush, dip a touch of ink, and write slowly stroke by stroke on Xuan paper. The Eight Principles of Yong teach us the wisdom inside every stroke order. Practice diligently each day, and your dreams will gradually come true.'
  },
  {
    id: 'story-4',
    level: 'HSK 1',
    titlePt: 'Na Cafeteria e Bubble Tea',
    titleEn: 'At the Café & Milk Tea Shop',
    textS: '下午很热，我和朋友去咖啡店。我说：“请问，我要一杯珍珠奶茶，少糖，少冰。”朋友要一杯热绿茶和一块蛋糕。奶茶很甜，非常好喝！我们坐着聊天，笑得很开心。',
    textT: '下午很熱，我和朋友去咖啡店。我說：「請問，我要一杯珍珠奶茶，少糖，少冰。」朋友要一杯熱綠茶和一塊蛋糕。奶茶很甜，非常好喝！我們坐著聊天，笑得很開心。',
    transPt: 'A tarde está bem quente, então fui com um amigo à cafeteria. Eu disse: "Com licença, quero um bubble tea, pouco açúcar e pouco gelo." Meu amigo pediu um chá verde quente e um pedaço de bolo. O chá com leite estava doce e delicioso! Ficamos sentados conversando e rindo muito felizes.',
    transEn: 'It’s very hot this afternoon, so my friend and I went to a café. I said: "Excuse me, I’d like a pearl milk tea, less sugar, less ice." My friend ordered a hot green tea and a slice of cake. The milk tea was sweet and super delicious! We sat chatting and laughing happily.'
  },
  {
    id: 'story-5',
    level: 'HSK 2',
    titlePt: 'Viagem para Pequim',
    titleEn: 'A Trip to Beijing',
    textS: '去年秋天，我坐飞机去北京旅游。北京的秋天不冷也不热，蓝天白云，风景真美！我去了长城，那里人山人海。晚上我吃了好吃的北京烤鸭，还买了漂亮的书和茶带回家给家人。',
    textT: '去年秋天，我坐飛機去北京旅遊。北京的秋天不冷也不熱，藍天白雲，風景真美！我去了長城，那裡人山人海。晚上我吃了好吃的北京烤鴨，還買了漂亮的書和茶帶回家給家人。',
    transPt: 'No outono passado, viajei de avião para Pequim. O outono de Pequim não é nem frio nem quente, com céu azul e nuvens brancas — a paisagem é linda! Visitei a Grande Muralha, onde havia um mar de gente. À noite comi um delicioso pato laqueado de Pequim, e também comprei livros bonitos e chá para levar para minha família.',
    transEn: 'Last autumn, I flew to Beijing to travel. Beijing’s autumn is neither cold nor hot, with blue skies and white clouds — the scenery is truly gorgeous! I visited the Great Wall, which was packed with crowds. In the evening I ate delicious Peking duck, and also bought lovely books and tea to bring home for my family.'
  },
  {
    id: 'story-6',
    level: 'HSK 4',
    titlePt: 'O Festival do Meio Outono',
    titleEn: 'The Mid-Autumn Festival',
    textS: '中秋节是中国非常温暖的传统节日。这一天晚上的月亮最圆、最明亮。家人从远方回家，大家坐在一起喝茶、吃月饼、看星星和月亮，互相祝福平安幸福。就像古人说的，千里共婵娟。',
    textT: '中秋節是中國非常溫暖的傳統節日。這一天晚上的月亮最圓、最明亮。家人從遠方回家，大家坐在一起喝茶、吃月餅、看星星和月亮，互相祝福平安幸福。就像古人說的，千里共嬋娟。',
    transPt: 'O Festival do Meio Outono é uma festa tradicional chinesa muito acolhedora. Na noite desse dia, a lua está mais cheia e mais brilhante. Familiares voltam de longe para casa, e todos sentam juntos para tomar chá, comer bolos lunares, admirar as estrelas e a lua, desejando uns aos outros paz e felicidade. Como diziam os antigos: mesmo a mil milhas de distância, compartilhamos a mesma lua.',
    transEn: 'The Mid-Autumn Festival is a deeply heartwarming traditional Chinese holiday. On this night, the moon is at its fullest and brightest. Family members return home from afar; everyone gathers to drink tea, eat mooncakes, gaze at the stars and moon, and wish one another peace and happiness. As the ancients wrote: though a thousand miles apart, we share the same lovely moon.'
  }
];
