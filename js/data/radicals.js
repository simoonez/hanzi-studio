/* ==========================================================================
   Kangxi Radicals, 8 Basic Strokes (永字八法), & 7 Stroke Order Golden Rules
   ========================================================================== */

export const CORE_RADICALS = [
  { rad: '人', variant: '亻', pinyin: 'rén', strokes: 2, pt: 'pessoa', en: 'person', examples: ['你', '他', '们', '做'] },
  { rad: '口', variant: '', pinyin: 'kǒu', strokes: 3, pt: 'boca', en: 'mouth', examples: ['吃', '喝', '听', '和'] },
  { rad: '水', variant: '氵', pinyin: 'shuǐ', strokes: 4, pt: 'água', en: 'water', examples: ['水', '汉', '海', '永'] },
  { rad: '心', variant: '忄', pinyin: 'xīn', strokes: 4, pt: 'coração, emoção', en: 'heart, feeling', examples: ['心', '想', '快', '慧'] },
  { rad: '手', variant: '扌', pinyin: 'shǒu', strokes: 4, pt: 'mão, ação manual', en: 'hand, manual action', examples: ['手', '看'] },
  { rad: '木', variant: '', pinyin: 'mù', strokes: 4, pt: 'árvore, madeira', en: 'tree, wood', examples: ['木', '机', '来', '梦'] },
  { rad: '日', variant: '', pinyin: 'rì', strokes: 4, pt: 'sol, dia, tempo', en: 'sun, day, time', examples: ['日', '明', '早', '晚', '星', '春'] },
  { rad: '月', variant: '', pinyin: 'yuè', strokes: 4, pt: 'lua, corpo/carne', en: 'moon, body/flesh', examples: ['月', '明', '朋', '有', '能'] },
  { rad: '女', variant: '', pinyin: 'nǚ', strokes: 3, pt: 'mulher, feminino', en: 'woman, female', examples: ['好', '她', '妈', '安'] },
  { rad: '言', variant: '讠', pinyin: 'yán', strokes: 2, pt: 'fala, palavras', en: 'speech, words', examples: ['说', '读', '请', '谢'] },
  { rad: '宀', variant: '', pinyin: 'mián', strokes: 3, pt: 'teto, lar', en: 'roof, shelter', examples: ['家', '安', '字'] },
  { rad: '艹', variant: '', pinyin: 'cǎo', strokes: 3, pt: 'planta, erva', en: 'grass, plant', examples: ['花', '茶', '艺', '蓝'] },
  { rad: '土', variant: '', pinyin: 'tǔ', strokes: 3, pt: 'terra, solo', en: 'earth, soil', examples: ['在', '城', '墨'] },
  { rad: '火', variant: '灬', pinyin: 'huǒ', strokes: 4, pt: 'fogo, calor', en: 'fire, heat', examples: ['火', '秋', '黑'] },
  { rad: '山', variant: '', pinyin: 'shān', strokes: 3, pt: 'montanha', en: 'mountain', examples: ['山'] },
  { rad: '雨', variant: '', pinyin: 'yǔ', strokes: 8, pt: 'chuva, clima', en: 'rain, weather', examples: ['雨', '雪'] },
  { rad: '门', variant: '門', pinyin: 'mén', strokes: 3, pt: 'porta, entrada', en: 'door, gate', examples: ['门', '问'] },
  { rad: '竹', variant: '⺮', pinyin: 'zhú', strokes: 6, pt: 'bambu, escrita', en: 'bamboo', examples: ['笔', '笑'] },
  { rad: '糸', variant: '纟', pinyin: 'mì', strokes: 3, pt: 'seda, fio, tecido', en: 'silk, thread', examples: ['纸', '红', '绿'] },
  { rad: '食', variant: '饣', pinyin: 'shí', strokes: 3, pt: 'alimento, refeição', en: 'food, meal', examples: ['饭'] },
  { rad: '金', variant: '钅', pinyin: 'jīn', strokes: 5, pt: 'metal, ouro', en: 'metal, gold', examples: ['钱'] },
  { rad: '示', variant: '礻', pinyin: 'shì', strokes: 4, pt: 'altar, espiritual', en: 'spirit, altar', examples: ['福', '禅'] },
  { rad: '辶', variant: '', pinyin: 'chuò', strokes: 3, pt: 'caminho, movimento', en: 'walk, road', examples: ['道'] },
  { rad: '犭', variant: '犬', pinyin: 'quǎn', strokes: 3, pt: 'animal', en: 'animal, dog', examples: ['猫', '狗'] }
];

export const BASIC_STROKES = [
  {
    name: '横', pinyin: 'héng',
    pt: 'Horizontal (esquerda → direita)', en: 'Horizontal (left → right)',
    descPt: 'Traço reto da esquerda para a direita com leve inclinação ascendente.',
    descEn: 'Straight stroke from left to right with a slight upward tilt.',
    example: '一',
    svgPath: 'M 14 50 Q 50 47 86 45'
  },
  {
    name: '竖', pinyin: 'shù',
    pt: 'Vertical (cima → baixo)', en: 'Vertical (top → bottom)',
    descPt: 'Traço firme e reto descendo verticalmente de cima para baixo.',
    descEn: 'Steady vertical stroke drawn straight from top to bottom.',
    example: '十',
    svgPath: 'M 50 14 L 50 86'
  },
  {
    name: '撇', pinyin: 'piě',
    pt: 'Curva à esquerda (cima-dir. → baixo-esq.)', en: 'Left-falling sweep',
    descPt: 'Começa firme no topo e desliza suavemente para baixo à esquerda afinando na ponta.',
    descEn: 'Starts firmly at top and sweeps smoothly down-left to a tapered tip.',
    example: '人',
    svgPath: 'M 72 16 Q 55 55 20 84'
  },
  {
    name: '捺', pinyin: 'nà',
    pt: 'Curva à direita (cima-esq. → baixo-dir.)', en: 'Right-falling press',
    descPt: 'Desce para a direita ganhando pressão e termina com um pé firme.',
    descEn: 'Sweeps down-right with increasing pressure and finishes with a firm foot.',
    example: '大',
    svgPath: 'M 24 22 Q 48 62 84 82'
  },
  {
    name: '点', pinyin: 'diǎn',
    pt: 'Ponto (gota inclinada)', en: 'Dot (teardrop)',
    descPt: 'Toque curto de cima para baixo formando uma pequena gota de tinta.',
    descEn: 'Short downward touch creating an ink teardrop.',
    example: '永',
    svgPath: 'M 42 26 Q 54 44 60 62'
  },
  {
    name: '提', pinyin: 'tí',
    pt: 'Subida rápida (baixo-esq. → cima-dir.)', en: 'Rising flick',
    descPt: 'Começa firme à esquerda e sobe rapidamente em diagonal para a direita.',
    descEn: 'Starts firm at lower-left and flicks swiftly upward to the right.',
    example: '水',
    svgPath: 'M 20 74 Q 52 56 82 30'
  },
  {
    name: '折', pinyin: 'zhé',
    pt: 'Dobra / Esquina (muda de direção)', en: 'Turning / Bend',
    descPt: 'Muda de direção num único traço contínuo sem levantar o pincel.',
    descEn: 'Changes direction sharply in one continuous stroke without lifting.',
    example: '日',
    svgPath: 'M 22 24 L 76 24 L 76 80'
  },
  {
    name: '钩', pinyin: 'gōu',
    pt: 'Gancho (finaliza com ponta voltada)', en: 'Hook',
    descPt: 'Pequeno gancho rápido ao final de um traço vertical ou curvo.',
    descEn: 'Crisp little hook flicked at the end of a vertical or curved stroke.',
    example: '小',
    svgPath: 'M 56 16 L 56 80 L 34 66'
  }
];

export const STROKE_ORDER_RULES = [
  {
    num: 1,
    ptTitle: 'Horizontal antes de Vertical',
    enTitle: 'Horizontal Before Vertical',
    ptDesc: 'Quando um traço horizontal cruza um vertical, desenhe sempre o horizontal primeiro.',
    enDesc: 'When a horizontal and vertical stroke intersect, draw the horizontal one first.',
    example: '十'
  },
  {
    num: 2,
    ptTitle: 'De Cima para Baixo',
    enTitle: 'Top to Bottom',
    ptDesc: 'Construa o caractere começando pela parte superior e descendo camada por camada.',
    enDesc: 'Build the character starting from the top layer and working downward.',
    example: '三'
  },
  {
    num: 3,
    ptTitle: 'Da Esquerda para a Direita',
    enTitle: 'Left to Right',
    ptDesc: 'Componentes laterais são escritos da esquerda para a direita (radical esquerdo primeiro).',
    enDesc: 'Side-by-side components are written from left to right.',
    example: '明'
  },
  {
    num: 4,
    ptTitle: 'Curva Esquerda antes da Direita',
    enTitle: 'Left-Falling Before Right-Falling',
    ptDesc: 'Quando 撇 (esquerda) e 捺 (direita) se encontram, escreva o da esquerda primeiro.',
    enDesc: 'When a left-falling (撇) and right-falling (捺) stroke meet, write left first.',
    example: '人'
  },
  {
    num: 5,
    ptTitle: 'Fora antes de Dentro',
    enTitle: 'Outside Before Inside',
    ptDesc: 'Desenhe primeiro a moldura externa (como 门 ou 月) e depois preencha o interior.',
    enDesc: 'Draw the outer frame first (such as 门 or 月), then fill the interior.',
    example: '问'
  },
  {
    num: 6,
    ptTitle: 'Dentro antes de Fechar a Base',
    enTitle: 'Inside Before Closing the Bottom',
    ptDesc: 'Em molduras fechadas (como 国 ou 日), coloque o conteúdo dentro antes de fechar a linha inferior!',
    enDesc: 'For enclosed boxes (like 国 or 日), fill the inside before sealing the bottom stroke!',
    example: '国'
  },
  {
    num: 7,
    ptTitle: 'Centro antes dos Lados (Simétricos)',
    enTitle: 'Center Before Sides (Symmetry)',
    ptDesc: 'Em caracteres simétricos com eixo central, faça o eixo do meio primeiro e depois esquerda e direita.',
    enDesc: 'In vertically symmetric characters, draw the center axis first, then left and right.',
    example: '小'
  }
];
