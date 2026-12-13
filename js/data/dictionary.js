/* ==========================================================================
   Curated Mandarin Hanzi Database (HSK 1–6 + Thematic Collections)
   Every entry has Simplified, Traditional, Pinyin, Tone, PT & EN Meanings,
   Radical, Mnemonic Etymology, and Example Words.
   Any other character (9,500+) also works dynamically via HanziWriterData!
   ========================================================================== */

import { HANZI_DB_EXTRA } from './dictionaryExtra.js';

const HANZI_DB_CORE = [
  // ── HSK 1: Core Greetings, Pronouns & Numbers ───────────────────────────
  {
    s: '你', t: '你', p: 'nǐ', pNum: 'ni3', tone: 3, strokes: 7, hsk: 1, cat: 'people',
    rad: '亻', radPt: 'pessoa', radEn: 'person',
    pt: 'você, tu', en: 'you',
    etymPt: 'Radical de pessoa (亻) ao lado de 尔: uma pessoa falando diretamente com você.',
    etymEn: 'Person radical (亻) beside 尔: someone speaking directly to you.',
    ex: [
      ['你好', '你好', 'nǐ hǎo', 'olá', 'hello'],
      ['你们', '你們', 'nǐmen', 'vocês', 'you (plural)'],
      ['你好吗？', '你好嗎？', 'nǐ hǎo ma?', 'como você está?', 'how are you?']
    ]
  },
  {
    s: '好', t: '好', p: 'hǎo', pNum: 'hao3', tone: 3, strokes: 6, hsk: 1, cat: 'greetings',
    rad: '女', radPt: 'mulher', radEn: 'woman',
    pt: 'bom, bem, ótimo', en: 'good, well, fine',
    etymPt: 'Mulher (女) + criança/filho (子): uma mãe com seu filho simboliza tudo o que é bom.',
    etymEn: 'Woman (女) + child (子): a mother with her child symbolizes goodness.',
    ex: [
      ['你好', '你好', 'nǐ hǎo', 'olá', 'hello'],
      ['好吃', '好吃', 'hǎochī', 'delicioso', 'delicious'],
      ['很好', '很好', 'hěn hǎo', 'muito bom', 'very good']
    ]
  },
  {
    s: '我', t: '我', p: 'wǒ', pNum: 'wo3', tone: 3, strokes: 7, hsk: 1, cat: 'people',
    rad: '戈', radPt: 'lança/alabarda', radEn: 'halberd',
    pt: 'eu, mim, meu', en: 'I, me, my',
    etymPt: 'Originalmente uma mão segurando uma arma (戈), indicando "eu mesmo" em defesa própria.',
    etymEn: 'Originally a hand holding a halberd (戈), signifying "myself".',
    ex: [
      ['我们', '我們', 'wǒmen', 'nós', 'we, us'],
      ['我爱你', '我愛你', 'wǒ ài nǐ', 'eu te amo', 'I love you'],
      ['我的书', '我的書', 'wǒ de shū', 'meu livro', 'my book']
    ]
  },
  {
    s: '他', t: '他', p: 'tā', pNum: 'ta1', tone: 1, strokes: 5, hsk: 1, cat: 'people',
    rad: '亻', radPt: 'pessoa', radEn: 'person',
    pt: 'ele', en: 'he, him',
    etymPt: 'Pessoa (亻) + também (也): outra pessoa além de mim — ele.',
    etymEn: 'Person (亻) + also (也): another person besides me — he.',
    ex: [
      ['他们', '他們', 'tāmen', 'eles', 'they'],
      ['他是老师', '他是老師', 'tā shì lǎoshī', 'ele é professor', 'he is a teacher']
    ]
  },
  {
    s: '她', t: '她', p: 'tā', pNum: 'ta1', tone: 1, strokes: 6, hsk: 1, cat: 'people',
    rad: '女', radPt: 'mulher', radEn: 'woman',
    pt: 'ela', en: 'she, her',
    etymPt: 'Radical mulher (女) + 也: pronúncia igual a 他, mas especificamente feminino.',
    etymEn: 'Woman radical (女) + 也: pronounced the same as 他, specifically feminine.',
    ex: [
      ['她们', '她們', 'tāmen', 'elas', 'they (female)'],
      ['她是我的朋友', '她是我的朋友', 'tā shì wǒ de péngyou', 'ela é minha amiga', 'she is my friend']
    ]
  },
  {
    s: '们', t: '們', p: 'men', pNum: 'men5', tone: 5, strokes: 5, hsk: 1, cat: 'people',
    rad: '亻', radPt: 'pessoa', radEn: 'person',
    pt: '(sufixo de plural para pessoas)', en: '(plural marker for people)',
    etymPt: 'Pessoa (亻) + porta (门): várias pessoas juntas na mesma porta.',
    etymEn: 'Person (亻) + gate (门): a group of people gathered together.',
    ex: [
      ['我们', '我們', 'wǒmen', 'nós', 'we'],
      ['朋友们', '朋友們', 'péngyoumen', 'amigos', 'friends']
    ]
  },
  {
    s: '是', t: '是', p: 'shì', pNum: 'shi4', tone: 4, strokes: 9, hsk: 1, cat: 'actions',
    rad: '日', radPt: 'sol', radEn: 'sun',
    pt: 'ser, sim, estar correto', en: 'to be, yes, right',
    etymPt: 'Sol (日) acima de reto/correto (正): algo claro sob a luz do sol — verdade, ser.',
    etymEn: 'Sun (日) over straight (正): clear under the sun — to be, true.',
    ex: [
      ['是的', '是的', 'shì de', 'sim, exatamente', 'yes, that is right'],
      ['不是', '不是', 'bù shì', 'não é', 'is not'],
      ['我是巴西人', '我是巴西人', 'wǒ shì Bāxīrén', 'eu sou brasileiro', 'I am Brazilian']
    ]
  },
  {
    s: '不', t: '不', p: 'bù', pNum: 'bu4', tone: 4, strokes: 4, hsk: 1, cat: 'abstract',
    rad: '一', radPt: 'um', radEn: 'one',
    pt: 'não', en: 'no, not',
    etymPt: 'Um pássaro voando para cima impedido por um teto (一) — negação. Muda para bú antes do 4º tom!',
    etymEn: 'A bird stopped by a ceiling (一) — negation. Changes to bú before a 4th tone!',
    ex: [
      ['不好', '不好', 'bù hǎo', 'não bom', 'not good'],
      ['不客气', '不客氣', 'bú kèqi', 'de nada', 'you are welcome'],
      ['不错', '不錯', 'bú cuò', 'nada mal', 'not bad']
    ]
  },
  {
    s: '的', t: '的', p: 'de', pNum: 'de5', tone: 5, strokes: 8, hsk: 1, cat: 'abstract',
    rad: '白', radPt: 'branco', radEn: 'white',
    pt: 'de (partícula possessiva/descritiva)', en: 'of (possessive/descriptive particle)',
    etymPt: 'O caractere mais usado no mandarim! Conecta possuidor/adjetivo ao substantivo.',
    etymEn: 'The single most frequent character in Mandarin! Links possessors/adjectives to nouns.',
    ex: [
      ['我的', '我的', 'wǒ de', 'meu, minha', 'my, mine'],
      ['好的', '好的', 'hǎo de', 'certo, combinado', 'okay, sure']
    ]
  },
  {
    s: '一', t: '一', p: 'yī', pNum: 'yi1', tone: 1, strokes: 1, hsk: 1, cat: 'numbers',
    rad: '一', radPt: 'um', radEn: 'one',
    pt: 'um, único', en: 'one, single',
    etymPt: 'Um único traço horizontal (横) representando o número 1 e a unidade.',
    etymEn: 'A single horizontal stroke (横) representing the number 1 and unity.',
    ex: [
      ['一个', '一個', 'yí gè', 'um (unidade)', 'one (item)'],
      ['一起', '一起', 'yìqǐ', 'juntos', 'together'],
      ['第一', '第一', 'dì yī', 'primeiro', 'first']
    ]
  },
  {
    s: '二', t: '二', p: 'èr', pNum: 'er4', tone: 4, strokes: 2, hsk: 1, cat: 'numbers',
    rad: '二', radPt: 'dois', radEn: 'two',
    pt: 'dois', en: 'two',
    etymPt: 'Dois traços horizontais: o de cima mais curto e o de baixo mais longo (céu e terra).',
    etymEn: 'Two horizontal strokes: shorter on top, longer on the bottom.',
    ex: [
      ['二月', '二月', 'èryuè', 'fevereiro', 'February'],
      ['十二', '十二', 'shí èr', 'doze', 'twelve']
    ]
  },
  {
    s: '三', t: '三', p: 'sān', pNum: 'san1', tone: 1, strokes: 3, hsk: 1, cat: 'numbers',
    rad: '一', radPt: 'um', radEn: 'one',
    pt: 'três', en: 'three',
    etymPt: 'Três traços horizontais: céu, humanidade e terra.',
    etymEn: 'Three horizontal strokes: heaven, humanity, and earth.',
    ex: [
      ['三天', '三天', 'sān tiān', 'três dias', 'three days'],
      ['三月', '三月', 'sānyuè', 'março', 'March']
    ]
  },
  {
    s: '四', t: '四', p: 'sì', pNum: 'si4', tone: 4, strokes: 5, hsk: 1, cat: 'numbers',
    rad: '囗', radPt: 'cercado', radEn: 'enclosure',
    pt: 'quatro', en: 'four',
    etymPt: 'Uma janela quadrada com cortinas abertas para os lados — 4 cantos.',
    etymEn: 'A square window frame with four corners and two curtains inside.',
    ex: [
      ['四月', '四月', 'sìyuè', 'abril', 'April'],
      ['四季', '四季', 'sìjì', 'quatro estações', 'four seasons']
    ]
  },
  {
    s: '五', t: '五', p: 'wǔ', pNum: 'wu3', tone: 3, strokes: 4, hsk: 1, cat: 'numbers',
    rad: '二', radPt: 'dois', radEn: 'two',
    pt: 'cinco', en: 'five',
    etymPt: 'Originalmente um X entre duas linhas horizontais, representando o equilíbrio dos 5 elementos.',
    etymEn: 'Originally an X between two lines, symbolizing balance and the five elements.',
    ex: [
      ['五月', '五月', 'wǔyuè', 'maio', 'May'],
      ['五十', '五十', 'wǔshí', 'cinquenta', 'fifty']
    ]
  },
  {
    s: '六', t: '六', p: 'liù', pNum: 'liu4', tone: 4, strokes: 4, hsk: 1, cat: 'numbers',
    rad: '八', radPt: 'oito', radEn: 'eight',
    pt: 'seis', en: 'six',
    etymPt: 'Parece um bonequinho com chapéu abrindo os braços e pernas.',
    etymEn: 'Looks like a little person wearing a hat with legs spread wide.',
    ex: [
      ['六月', '六月', 'liùyuè', 'junho', 'June'],
      ['星期六', '星期六', 'xīngqīliù', 'sábado', 'Saturday']
    ]
  },
  {
    s: '七', t: '七', p: 'qī', pNum: 'qi1', tone: 1, strokes: 2, hsk: 1, cat: 'numbers',
    rad: '一', radPt: 'um', radEn: 'one',
    pt: 'sete', en: 'seven',
    etymPt: 'Parece um número 7 de cabeça para baixo.',
    etymEn: 'Resembles an upside-down numeral 7.',
    ex: [
      ['七点', '七點', 'qī diǎn', 'sete horas', 'seven o’clock'],
      ['七月', '七月', 'qīyuè', 'julho', 'July']
    ]
  },
  {
    s: '八', t: '八', p: 'bā', pNum: 'ba1', tone: 1, strokes: 2, hsk: 1, cat: 'numbers',
    rad: '八', radPt: 'oito', radEn: 'eight',
    pt: 'oito', en: 'eight',
    etymPt: 'Dois traços que se separam (dividir em dois). Número da sorte na cultura chinesa!',
    etymEn: 'Two diverging strokes (to split). Considered the luckiest number in Chinese culture!',
    ex: [
      ['八月', '八月', 'bāyuè', 'agosto', 'August'],
      ['八点', '八點', 'bā diǎn', 'oito horas', 'eight o’clock']
    ]
  },
  {
    s: '九', t: '九', p: 'jiǔ', pNum: 'jiu3', tone: 3, strokes: 2, hsk: 1, cat: 'numbers',
    rad: '乙', radPt: 'segundo', radEn: 'second',
    pt: 'nove', en: 'nine',
    etymPt: 'Um braço dobrado alcançando o máximo — 9 é o maior dígito único.',
    etymEn: 'A bent elbow reaching its limit — 9 is the highest single digit.',
    ex: [
      ['九月', '九月', 'jiǔyuè', 'setembro', 'September'],
      ['九十九', '九十九', 'jiǔshíjiǔ', 'noventa e nove', 'ninety-nine']
    ]
  },
  {
    s: '十', t: '十', p: 'shí', pNum: 'shi2', tone: 2, strokes: 2, hsk: 1, cat: 'numbers',
    rad: '十', radPt: 'dez', radEn: 'ten',
    pt: 'dez', en: 'ten',
    etymPt: 'Uma cruz perfeita (horizontal primeiro, depois vertical!): todas as direções completas.',
    etymEn: 'A perfect cross (horizontal first, then vertical!): complete in all directions.',
    ex: [
      ['十分', '十分', 'shífēn', 'extremamente, dez minutos', 'very, ten minutes'],
      ['十月', '十月', 'shíyuè', 'outubro', 'October']
    ]
  },
  {
    s: '人', t: '人', p: 'rén', pNum: 'ren2', tone: 2, strokes: 2, hsk: 1, cat: 'people',
    rad: '人', radPt: 'pessoa', radEn: 'person',
    pt: 'pessoa, ser humano', en: 'person, human',
    etymPt: 'Pictograma de duas pernas caminhando, apoiando-se mutuamente.',
    etymEn: 'Pictograph of two legs walking, supporting each other.',
    ex: [
      ['中国人', '中國人', 'Zhōngguórén', 'chinês (pessoa)', 'Chinese person'],
      ['大人', '大人', 'dàrén', 'adulto', 'adult'],
      ['很多人', '很多人', 'hěn duō rén', 'muitas pessoas', 'many people']
    ]
  },
  {
    s: '大', t: '大', p: 'dà', pNum: 'da4', tone: 4, strokes: 3, hsk: 1, cat: 'abstract',
    rad: '大', radPt: 'grande', radEn: 'big',
    pt: 'grande, enorme', en: 'big, large, great',
    etymPt: 'Uma pessoa (人) abrindo os braços ao máximo (一) para mostrar algo grande.',
    etymEn: 'A person (人) stretching both arms wide (一) to show something big.',
    ex: [
      ['大学', '大學', 'dàxué', 'universidade', 'university'],
      ['大家', '大家', 'dàjiā', 'todos, pessoal', 'everyone']
    ]
  },
  {
    s: '小', t: '小', p: 'xiǎo', pNum: 'xiao3', tone: 3, strokes: 3, hsk: 1, cat: 'abstract',
    rad: '小', radPt: 'pequeno', radEn: 'small',
    pt: 'pequeno, jovem', en: 'small, little, young',
    etymPt: 'Três grãozinhos minúsculos — traço do meio primeiro, depois esquerda e direita!',
    etymEn: 'Three tiny grains — center stroke first, then left and right!',
    ex: [
      ['小姐', '小姐', 'xiǎojiě', 'senhorita', 'Miss'],
      ['小时', '小時', 'xiǎoshí', 'hora (duração)', 'hour']
    ]
  },
  {
    s: '中', t: '中', p: 'zhōng', pNum: 'zhong1', tone: 1, strokes: 4, hsk: 1, cat: 'culture',
    rad: '丨', radPt: 'linha vertical', radEn: 'line',
    pt: 'meio, centro, China', en: 'middle, center, China',
    etymPt: 'Uma linha vertical atravessando exatamente o centro de um retângulo.',
    etymEn: 'A vertical line piercing straight through the center of a box.',
    ex: [
      ['中国', '中國', 'Zhōngguó', 'China', 'China'],
      ['中文', '中文', 'Zhōngwén', 'língua chinesa', 'Chinese language'],
      ['中午', '中午', 'zhōngwǔ', 'meio-dia', 'noon']
    ]
  },
  {
    s: '国', t: '國', p: 'guó', pNum: 'guo2', tone: 2, strokes: 8, hsk: 1, cat: 'culture',
    rad: '囗', radPt: 'fronteira', radEn: 'enclosure',
    pt: 'país, nação', en: 'country, nation',
    etymPt: 'Uma joia de jade (玉) protegida dentro das fronteiras (囗) de uma nação.',
    etymEn: 'A precious jade (玉) protected within national borders (囗).',
    ex: [
      ['中国', '中國', 'Zhōngguó', 'China', 'China'],
      ['国际', '國際', 'guójì', 'internacional', 'international']
    ]
  },
  {
    s: '文', t: '文', p: 'wén', pNum: 'wen2', tone: 2, strokes: 4, hsk: 1, cat: 'culture',
    rad: '文', radPt: 'escrita', radEn: 'script',
    pt: 'escrita, idioma, cultura', en: 'language, script, culture',
    etymPt: 'Linhas cruzadas que originalmente representavam padrões artísticos e escrita.',
    etymEn: 'Crossed lines originally depicting intricate patterns and written script.',
    ex: [
      ['中文', '中文', 'Zhōngwén', 'chinês (idioma)', 'Chinese language'],
      ['文化', '文化', 'wénhuà', 'cultura', 'culture']
    ]
  },
  {
    s: '汉', t: '漢', p: 'hàn', pNum: 'han4', tone: 4, strokes: 5, hsk: 1, cat: 'culture',
    rad: '氵', radPt: 'água', radEn: 'water',
    pt: 'Han (dinastia, povo e língua chinesa)', en: 'Han (dynasty, Chinese people/language)',
    etymPt: 'Radical de água (氵) em referência ao rio Han + 又.',
    etymEn: 'Water radical (氵) referring to the Han River + 又.',
    ex: [
      ['汉字', '漢字', 'hànzì', 'caractere chinês (Hanzi)', 'Chinese character'],
      ['汉语', '漢語', 'hànyǔ', 'mandarim / língua chinesa', 'Mandarin Chinese']
    ]
  },
  {
    s: '字', t: '字', p: 'zì', pNum: 'zi4', tone: 4, strokes: 6, hsk: 1, cat: 'culture',
    rad: '子', radPt: 'filho/criança', radEn: 'child',
    pt: 'caractere, letra, palavra escrita', en: 'character, letter, script',
    etymPt: 'Uma criança (子) sob um teto (宀) aprendendo a escrever caracteres.',
    etymEn: 'A child (子) under a roof (宀) learning to write characters.',
    ex: [
      ['汉字', '漢字', 'hànzì', 'caractere chinês', 'Chinese character'],
      ['写字', '寫字', 'xiězì', 'escrever caracteres', 'to write characters'],
      ['名字', '名字', 'míngzi', 'nome', 'name']
    ]
  },
  {
    s: '学', t: '學', p: 'xué', pNum: 'xue2', tone: 2, strokes: 8, hsk: 1, cat: 'actions',
    rad: '子', radPt: 'criança', radEn: 'child',
    pt: 'estudar, aprender', en: 'to study, to learn',
    etymPt: 'Uma criança (子) sob o teto da escola com gotas de conhecimento entrando na cabeça!',
    etymEn: 'A child (子) under a school roof absorbing droplets of knowledge!',
    ex: [
      ['学习', '學習', 'xuéxí', 'estudar', 'to study'],
      ['学生', '學生', 'xuésheng', 'estudante', 'student'],
      ['学校', '學校', 'xuéxiào', 'escola', 'school']
    ]
  },
  {
    s: '习', t: '習', p: 'xí', pNum: 'xi2', tone: 2, strokes: 3, hsk: 1, cat: 'actions',
    rad: '乙', radPt: 'asa/curva', radEn: 'wing/hook',
    pt: 'praticar, revisar, hábito', en: 'to practice, to review, habit',
    etymPt: 'Na forma tradicional (習), asas (羽) sobre o sol (白): um pássaro praticando voar todos os dias.',
    etymEn: 'In traditional form (習), wings (羽) above day: a young bird practicing flying daily.',
    ex: [
      ['学习', '學習', 'xuéxí', 'estudar, aprender', 'to study'],
      ['练习', '練習', 'liànxí', 'praticar, exercício', 'to practice'],
      ['复习', '複習', 'fùxí', 'revisar', 'to review']
    ]
  },
  {
    s: '爱', t: '愛', p: 'ài', pNum: 'ai4', tone: 4, strokes: 10, hsk: 1, cat: 'abstract',
    rad: '爫', radPt: 'garra/mão', radEn: 'claw/hand',
    pt: 'amar, amor, gostar muito', en: 'to love, love, affection',
    etymPt: 'Na forma tradicional (愛) contém o coração (心) no centro! Na simplificada traz amigo (友) sob um teto.',
    etymEn: 'The traditional form (愛) holds a heart (心) inside! Simplified holds friend (友) under shelter.',
    ex: [
      ['爱情', '愛情', 'àiqíng', 'amor romântico', 'romantic love'],
      ['爱好', '愛好', 'àihào', 'hobby, passatempo', 'hobby'],
      ['可爱', '可愛', 'kě’ài', 'fofo, adorável', 'cute, lovely']
    ]
  },
  {
    s: '心', t: '心', p: 'xīn', pNum: 'xin1', tone: 1, strokes: 4, hsk: 1, cat: 'people',
    rad: '心', radPt: 'coração', radEn: 'heart',
    pt: 'coração, mente, sentimento', en: 'heart, mind, core',
    etymPt: 'Pictograma de um coração batendo com seus vasos sanguíneos.',
    etymEn: 'Pictograph of a beating heart with its chambers.',
    ex: [
      ['开心', '開心', 'kāixīn', 'feliz, alegre', 'happy'],
      ['小心', '小心', 'xiǎoxīn', 'cuidado!', 'be careful!'],
      ['放心', '放心', 'fàngxīn', 'ficar tranquilo', 'rest assured']
    ]
  },

  // ── HSK 1: Nature & Elements ────────────────────────────────────────────
  {
    s: '日', t: '日', p: 'rì', pNum: 'ri4', tone: 4, strokes: 4, hsk: 1, cat: 'nature',
    rad: '日', radPt: 'sol', radEn: 'sun',
    pt: 'sol, dia', en: 'sun, day',
    etymPt: 'Originalmente um círculo com um ponto no centro representando o sol brilhando.',
    etymEn: 'Originally a circle with a dot in the center representing the sun.',
    ex: [
      ['生日', '生日', 'shēngrì', 'aniversário', 'birthday'],
      ['日本', '日本', 'Rìběn', 'Japão', 'Japan']
    ]
  },
  {
    s: '月', t: '月', p: 'yuè', pNum: 'yue4', tone: 4, strokes: 4, hsk: 1, cat: 'nature',
    rad: '月', radPt: 'lua', radEn: 'moon',
    pt: 'lua, mês', en: 'moon, month',
    etymPt: 'Pictograma de uma lua crescente no céu noturno.',
    etymEn: 'Pictograph of a crescent moon in the night sky.',
    ex: [
      ['月亮', '月亮', 'yuèliang', 'lua', 'moon'],
      ['一月', '一月', 'yīyuè', 'janeiro', 'January']
    ]
  },
  {
    s: '水', t: '水', p: 'shuǐ', pNum: 'shui3', tone: 3, strokes: 4, hsk: 1, cat: 'nature',
    rad: '水', radPt: 'água', radEn: 'water',
    pt: 'água, líquido', en: 'water, liquid',
    etymPt: 'Um riacho correndo ao centro com gotículas salpicando para ambos os lados.',
    etymEn: 'A flowing stream down the middle with water droplets splashing outward.',
    ex: [
      ['水果', '水果', 'shuǐguǒ', 'fruta', 'fruit'],
      ['喝水', '喝水', 'hē shuǐ', 'beber água', 'drink water'],
      ['水平', '水平', 'shuǐpíng', 'nível, proficiência', 'level, standard']
    ]
  },
  {
    s: '火', t: '火', p: 'huǒ', pNum: 'huo3', tone: 3, strokes: 4, hsk: 1, cat: 'nature',
    rad: '火', radPt: 'fogo', radEn: 'fire',
    pt: 'fogo, chama, raiva', en: 'fire, flame',
    etymPt: 'Chamas subindo no centro com faíscas voando à esquerda e à direita.',
    etymEn: 'Flames rising up with sparks dancing on both sides.',
    ex: [
      ['火车', '火車', 'huǒchē', 'trem', 'train'],
      ['火锅', '火鍋', 'huǒguō', 'hot pot (fondue chinês)', 'hot pot']
    ]
  },
  {
    s: '山', t: '山', p: 'shān', pNum: 'shan1', tone: 1, strokes: 3, hsk: 1, cat: 'nature',
    rad: '山', radPt: 'montanha', radEn: 'mountain',
    pt: 'montanha, serra', en: 'mountain, hill',
    etymPt: 'Pictograma clássico de três picos de montanha, o central mais alto.',
    etymEn: 'Classic pictograph of three mountain peaks, the middle one tallest.',
    ex: [
      ['爬山', '爬山', 'páshān', 'escalar montanha / fazer trilha', 'to hike a mountain'],
      ['山水', '山水', 'shānshuǐ', 'paisagem (montanhas e águas)', 'landscape']
    ]
  },
  {
    s: '木', t: '木', p: 'mù', pNum: 'mu4', tone: 4, strokes: 4, hsk: 1, cat: 'nature',
    rad: '木', radPt: 'árvore/madeira', radEn: 'tree/wood',
    pt: 'árvore, madeira', en: 'tree, wood',
    etymPt: 'Um tronco vertical com galhos em cima e raízes se abrindo embaixo.',
    etymEn: 'A vertical trunk with branches above and roots spreading below.',
    ex: [
      ['木头', '木頭', 'mùtou', 'madeira', 'wood'],
      ['树木', '樹木', 'shùmù', 'árvores', 'trees']
    ]
  },
  {
    s: '天', t: '天', p: 'tiān', pNum: 'tian1', tone: 1, strokes: 4, hsk: 1, cat: 'time',
    rad: '大', radPt: 'grande', radEn: 'big',
    pt: 'céu, dia, clima', en: 'sky, heaven, day',
    etymPt: 'Um traço horizontal (一) acima de grande/pessoa (大): o céu que está acima de tudo.',
    etymEn: 'A line (一) above a person (大): the vast sky above our heads.',
    ex: [
      ['今天', '今天', 'jīntiān', 'hoje', 'today'],
      ['明天', '明天', 'míngtiān', 'amanhã', 'tomorrow'],
      ['天气', '天氣', 'tiānqì', 'clima, tempo', 'weather']
    ]
  },
  {
    s: '雨', t: '雨', p: 'yǔ', pNum: 'yu3', tone: 3, strokes: 8, hsk: 1, cat: 'nature',
    rad: '雨', radPt: 'chuva', radEn: 'rain',
    pt: 'chuva', en: 'rain',
    etymPt: 'O céu (一), uma nuvem em arco e 4 gotinhas de chuva caindo lá dentro.',
    etymEn: 'The sky line, a cloud canopy, and four raindrops falling beneath it.',
    ex: [
      ['下雨', '下雨', 'xiàyǔ', 'chover', 'to rain'],
      ['雨伞', '雨傘', 'yǔsǎn', 'guarda-chuva', 'umbrella']
    ]
  },
  {
    s: '风', t: '風', p: 'fēng', pNum: 'feng1', tone: 1, strokes: 4, hsk: 2, cat: 'nature',
    rad: '风', radPt: 'vento', radEn: 'wind',
    pt: 'vento, estilo, paisagem', en: 'wind, style, scenery',
    etymPt: 'Uma vela encurvada soprando com o vento.',
    etymEn: 'A curved sail billowing in the wind.',
    ex: [
      ['风景', '風景', 'fēngjǐng', 'paisagem, vista', 'scenery'],
      ['刮风', '颳風', 'guāfēng', 'ventar', 'to be windy']
    ]
  },
  {
    s: '花', t: '花', p: 'huā', pNum: 'hua1', tone: 1, strokes: 7, hsk: 2, cat: 'nature',
    rad: '艹', radPt: 'grama/planta', radEn: 'grass/plant',
    pt: 'flor, gastar (tempo/dinheiro)', en: 'flower, to spend',
    etymPt: 'Radical de planta (艹) no topo + transformar (化): a planta que floresce.',
    etymEn: 'Plant radical (艹) on top + transform (化): a plant blooming into a flower.',
    ex: [
      ['花茶', '花茶', 'huāchá', 'chá de flores', 'flower tea'],
      ['花园', '花園', 'huāyuán', 'jardim', 'garden']
    ]
  },

  // ── HSK 1: Everyday Verbs & Actions ─────────────────────────────────────
  {
    s: '吃', t: '吃', p: 'chī', pNum: 'chi1', tone: 1, strokes: 6, hsk: 1, cat: 'food',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: 'comer', en: 'to eat',
    etymPt: 'Radical de boca (口) à esquerda + 乞: levar alimento à boca.',
    etymEn: 'Mouth radical (口) on the left + 乞: taking food into the mouth.',
    ex: [
      ['吃饭', '吃飯', 'chīfàn', 'comer / fazer refeição', 'to eat a meal'],
      ['好吃', '好吃', 'hǎochī', 'gostoso, delicioso', 'delicious']
    ]
  },
  {
    s: '喝', t: '喝', p: 'hē', pNum: 'he1', tone: 1, strokes: 12, hsk: 1, cat: 'food',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: 'beber', en: 'to drink',
    etymPt: 'Boca (口) à esquerda + 曷 (som): ação feita com a boca para beber.',
    etymEn: 'Mouth (口) on the left + phonetic 曷: drinking with the mouth.',
    ex: [
      ['喝茶', '喝茶', 'hē chá', 'beber chá', 'drink tea'],
      ['喝咖啡', '喝咖啡', 'hē kāfēi', 'beber café', 'drink coffee']
    ]
  },
  {
    s: '茶', t: '茶', p: 'chá', pNum: 'cha2', tone: 2, strokes: 9, hsk: 1, cat: 'food',
    rad: '艹', radPt: 'planta', radEn: 'grass/plant',
    pt: 'chá', en: 'tea',
    etymPt: 'Uma pessoa (人) descansando entre plantas (艹) e árvores (木) tomando chá!',
    etymEn: 'A person (人) resting between leaves (艹) and trees (木) enjoying tea!',
    ex: [
      ['绿茶', '綠茶', 'lǜchá', 'chá verde', 'green tea'],
      ['奶茶', '奶茶', 'nǎichá', 'chá com leite (bubble tea)', 'milk tea']
    ]
  },
  {
    s: '饭', t: '飯', p: 'fàn', pNum: 'fan4', tone: 4, strokes: 7, hsk: 1, cat: 'food',
    rad: '饣', radPt: 'alimento', radEn: 'food',
    pt: 'arroz cozido, refeição', en: 'cooked rice, meal',
    etymPt: 'Radical de comida (饣) + 反 (som): base da refeição chinesa.',
    etymEn: 'Food radical (饣) + phonetic 反: staple meal.',
    ex: [
      ['米饭', '米飯', 'mǐfàn', 'arroz branco cozido', 'steamed rice'],
      ['早饭', '早飯', 'zǎofàn', 'café da manhã', 'breakfast'],
      ['晚饭', '晚飯', 'wǎnfàn', 'jantar', 'dinner']
    ]
  },
  {
    s: '看', t: '看', p: 'kàn', pNum: 'kan4', tone: 4, strokes: 9, hsk: 1, cat: 'actions',
    rad: '目', radPt: 'olho', radEn: 'eye',
    pt: 'olhar, ver, ler, assistir', en: 'to look, to watch, to read',
    etymPt: 'Uma mão (手) sobre o olho (目) fazendo sombra para enxergar ao longe!',
    etymEn: 'A hand (手) shading an eye (目) to look into the distance!',
    ex: [
      ['看书', '看書', 'kànshū', 'ler um livro', 'to read a book'],
      ['看电影', '看電影', 'kàn diànyǐng', 'assistir filme', 'to watch a movie'],
      ['看见', '看見', 'kànjiàn', 'avistar, enxergar', 'to see']
    ]
  },
  {
    s: '听', t: '聽', p: 'tīng', pNum: 'ting1', tone: 1, strokes: 7, hsk: 1, cat: 'actions',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: 'ouvir, escutar', en: 'to listen, to hear',
    etymPt: 'A forma tradicional 聽 é famosa: ouvir com orelha (耳), olhos, um único coração (一心)!',
    etymEn: 'Traditional 聽 beautifully combines ear (耳), eyes, and undivided heart (一心)!',
    ex: [
      ['听音乐', '聽音樂', 'tīng yīnyuè', 'ouvir música', 'listen to music'],
      ['听说', '聽說', 'tīngshuō', 'ouvir dizer', 'to hear that']
    ]
  },
  {
    s: '说', t: '說', p: 'shuō', pNum: 'shuo1', tone: 1, strokes: 9, hsk: 1, cat: 'actions',
    rad: '讠', radPt: 'fala', radEn: 'speech',
    pt: 'falar, dizer', en: 'to speak, to say',
    etymPt: 'Radical de fala (讠) + 兑: expressar ideias com palavras.',
    etymEn: 'Speech radical (讠) + 兑: expressing thoughts aloud.',
    ex: [
      ['说话', '說話', 'shuōhuà', 'conversar, falar', 'to talk'],
      ['说中文', '說中文', 'shuō Zhōngwén', 'falar chinês', 'speak Chinese']
    ]
  },
  {
    s: '写', t: '寫', p: 'xiě', pNum: 'xie3', tone: 3, strokes: 5, hsk: 1, cat: 'actions',
    rad: '冖', radPt: 'cobertura', radEn: 'cover',
    pt: 'escrever', en: 'to write',
    etymPt: 'Sob uma cobertura (冖), traçando linhas com cuidado na folha.',
    etymEn: 'Under a cover/desk (冖), carefully drawing lines on paper.',
    ex: [
      ['写字', '寫字', 'xiězì', 'escrever hanzi', 'to write characters'],
      ['写信', '寫信', 'xiěxìn', 'escrever carta', 'to write a letter']
    ]
  },
  {
    s: '读', t: '讀', p: 'dú', pNum: 'du2', tone: 2, strokes: 10, hsk: 1, cat: 'actions',
    rad: '讠', radPt: 'fala', radEn: 'speech',
    pt: 'ler em voz alta, estudar', en: 'to read aloud, to study',
    etymPt: 'Radical de fala (讠) + 卖: pronunciar em voz alta o texto escrito.',
    etymEn: 'Speech radical (讠) + 卖: reading text aloud.',
    ex: [
      ['读书', '讀書', 'dúshū', 'ler livros / estudar', 'to read / study'],
      ['读音', '讀音', 'dúyīn', 'pronúncia', 'pronunciation']
    ]
  },
  {
    s: '去', t: '去', p: 'qù', pNum: 'qu4', tone: 4, strokes: 5, hsk: 1, cat: 'actions',
    rad: '厶', radPt: 'privado', radEn: 'private',
    pt: 'ir, partir', en: 'to go, to leave',
    etymPt: 'Terra (土) acima de 厶: deixar um lugar e seguir viagem.',
    etymEn: 'Earth (土) over 厶: stepping off the ground to go somewhere.',
    ex: [
      ['去年', '去年', 'qùnián', 'ano passado', 'last year'],
      ['回去', '回去', 'huíqù', 'voltar (para lá)', 'to go back']
    ]
  },
  {
    s: '来', t: '來', p: 'lái', pNum: 'lai2', tone: 2, strokes: 7, hsk: 1, cat: 'actions',
    rad: '木', radPt: 'árvore', radEn: 'wood',
    pt: 'vir, chegar', en: 'to come, to arrive',
    etymPt: 'Originalmente uma espiga de trigo (presente que "veio" do céu).',
    etymEn: 'Originally a wheat stalk (a gift that "came" from heaven).',
    ex: [
      ['回来', '回來', 'huílái', 'voltar (para cá)', 'to come back'],
      ['未来', '未來', 'wèilái', 'futuro', 'future']
    ]
  },
  {
    s: '做', t: '做', p: 'zuò', pNum: 'zuo4', tone: 4, strokes: 11, hsk: 1, cat: 'actions',
    rad: '亻', radPt: 'pessoa', radEn: 'person',
    pt: 'fazer, fabricar, trabalhar como', en: 'to do, to make',
    etymPt: 'Pessoa (亻) + antigo (古) + ação (攵): alguém produzindo algo com as mãos.',
    etymEn: 'Person (亻) + ancient (古) + action (攵): a person making something.',
    ex: [
      ['做饭', '做飯', 'zuòfàn', 'cozinhar', 'to cook'],
      ['工作', '工作', 'gōngzuò', 'trabalho, trabalhar', 'work, job']
    ]
  },
  {
    s: '有', t: '有', p: 'yǒu', pNum: 'you3', tone: 3, strokes: 6, hsk: 1, cat: 'actions',
    rad: '月', radPt: 'carne/lua', radEn: 'meat/moon',
    pt: 'ter, haver, existir', en: 'to have, there is',
    etymPt: 'Uma mão segurando carne (月): possuir abundância.',
    etymEn: 'A hand holding meat (月): to possess, to have.',
    ex: [
      ['没有', '沒有', 'méiyǒu', 'não ter', 'do not have'],
      ['有趣', '有趣', 'yǒuqù', 'interessante', 'interesting']
    ]
  },
  {
    s: '在', t: '在', p: 'zài', pNum: 'zai4', tone: 4, strokes: 6, hsk: 1, cat: 'actions',
    rad: '土', radPt: 'terra', radEn: 'earth',
    pt: 'estar em, em, (gerúndio)', en: 'to be at, in, (ongoing action)',
    etymPt: 'Planta brotando firme na terra (土): existir, estar localizado em.',
    etymEn: 'A sprout firmly rooted in earth (土): to exist, to be located at.',
    ex: [
      ['现在', '現在', 'xiànzài', 'agora', 'now'],
      ['在家', '在家', 'zài jiā', 'em casa', 'at home']
    ]
  },
  {
    s: '想', t: '想', p: 'xiǎng', pNum: 'xiang3', tone: 3, strokes: 13, hsk: 1, cat: 'actions',
    rad: '心', radPt: 'coração', radEn: 'heart',
    pt: 'pensar, querer, sentir saudade', en: 'to think, to want, to miss',
    etymPt: 'Árvore (木) + olho (目) sobre o coração (心): olhar para dentro do coração e refletir.',
    etymEn: 'Tree (木) + eye (目) above heart (心): gazing inward to think or long for.',
    ex: [
      ['想你', '想你', 'xiǎng nǐ', 'sinto sua falta', 'I miss you'],
      ['想法', '想法', 'xiǎngfǎ', 'ideia, pensamento', 'idea']
    ]
  },
  {
    s: '会', t: '會', p: 'huì', pNum: 'hui4', tone: 4, strokes: 6, hsk: 1, cat: 'actions',
    rad: '人', radPt: 'pessoa', radEn: 'person',
    pt: 'saber (habilidade), ir (futuro), reunião', en: 'can (learned skill), will, meeting',
    etymPt: 'Um telhado (人) reunindo nuvens/palavras (云): encontro e domínio de habilidades.',
    etymEn: 'A roof (人) gathering people/clouds (云): meeting or mastering a skill.',
    ex: [
      ['会说中文', '會說中文', 'huì shuō Zhōngwén', 'saber falar chinês', 'can speak Chinese'],
      ['机会', '機會', 'jīhuì', 'oportunidade', 'opportunity']
    ]
  },
  {
    s: '能', t: '能', p: 'néng', pNum: 'neng2', tone: 2, strokes: 10, hsk: 1, cat: 'actions',
    rad: '月', radPt: 'carne/lua', radEn: 'meat/moon',
    pt: 'poder, ser capaz de, energia', en: 'can, to be able to, ability',
    etymPt: 'Originalmente o pictograma de um urso forte — símbolo de força e capacidade!',
    etymEn: 'Originally a pictograph of a strong bear — symbolizing power and ability!',
    ex: [
      ['可能', '可能', 'kěnéng', 'possível, talvez', 'maybe, possible'],
      ['能力', '能力', 'nénglì', 'capacidade, habilidade', 'ability']
    ]
  },

  // ── HSK 1: Family, People & Time ────────────────────────────────────────
  {
    s: '家', t: '家', p: 'jiā', pNum: 'jia1', tone: 1, strokes: 10, hsk: 1, cat: 'people',
    rad: '宀', radPt: 'teto', radEn: 'roof',
    pt: 'casa, lar, família', en: 'home, family',
    etymPt: 'Um porquinho (豕) sob um teto (宀): na China antiga, ter animais sob o teto significava lar próspero!',
    etymEn: 'A pig (豕) under a roof (宀): in ancient China, livestock under a roof meant a thriving home!',
    ex: [
      ['家人', '家人', 'jiārén', 'familiares', 'family members'],
      ['回家', '回家', 'huíjiā', 'voltar para casa', 'go home'],
      ['大家', '大家', 'dàjiā', 'todos', 'everyone']
    ]
  },
  {
    s: '爸', t: '爸', p: 'bà', pNum: 'ba4', tone: 4, strokes: 8, hsk: 1, cat: 'people',
    rad: '父', radPt: 'pai', radEn: 'father',
    pt: 'papai, pai', en: 'dad, father',
    etymPt: 'Pai (父) no topo + 巴 (som): forma carinhosa de chamar o pai.',
    etymEn: 'Father (父) on top + phonetic 巴: affectionate word for dad.',
    ex: [
      ['爸爸', '爸爸', 'bàba', 'papai', 'dad, father']
    ]
  },
  {
    s: '妈', t: '媽', p: 'mā', pNum: 'ma1', tone: 1, strokes: 6, hsk: 1, cat: 'people',
    rad: '女', radPt: 'mulher', radEn: 'woman',
    pt: 'mamãe, mãe', en: 'mom, mother',
    etymPt: 'Radical mulher (女) + cavalo (马, apenas pelo som "ma")!',
    etymEn: 'Woman radical (女) + horse (马, purely for the "ma" sound)!',
    ex: [
      ['妈妈', '媽媽', 'māma', 'mamãe', 'mom, mother']
    ]
  },
  {
    s: '朋', t: '朋', p: 'péng', pNum: 'peng2', tone: 2, strokes: 8, hsk: 1, cat: 'people',
    rad: '月', radPt: 'lua', radEn: 'moon',
    pt: 'amigo, companheiro', en: 'friend, companion',
    etymPt: 'Duas luas (月月) lado a lado — amigos inseparáveis que caminham juntos.',
    etymEn: 'Two moons (月月) side by side — close companions walking together.',
    ex: [
      ['朋友', '朋友', 'péngyou', 'amigo(a)', 'friend'],
      ['好朋友', '好朋友', 'hǎo péngyou', 'melhor amigo', 'good friend']
    ]
  },
  {
    s: '友', t: '友', p: 'yǒu', pNum: 'you3', tone: 3, strokes: 4, hsk: 1, cat: 'people',
    rad: '又', radPt: 'mão direita', radEn: 'right hand',
    pt: 'amigo, amizade', en: 'friend, friendship',
    etymPt: 'Duas mãos estendidas na mesma direção ajudando uma à outra.',
    etymEn: 'Two hands reaching in the same direction to help each other.',
    ex: [
      ['朋友', '朋友', 'péngyou', 'amigo', 'friend'],
      ['友好', '友好', 'yǒuhǎo', 'amigável', 'friendly']
    ]
  },
  {
    s: '老', t: '老', p: 'lǎo', pNum: 'lao3', tone: 3, strokes: 6, hsk: 1, cat: 'people',
    rad: '老', radPt: 'velho/sábio', radEn: 'old/venerable',
    pt: 'velho, experiente, respeitado', en: 'old, experienced, venerable',
    etymPt: 'Um sábio com cabelos compridos apoiado em sua bengala.',
    etymEn: 'A wise elder with long hair leaning on a walking cane.',
    ex: [
      ['老师', '老師', 'lǎoshī', 'professor(a)', 'teacher'],
      ['老板', '老闆', 'lǎobǎn', 'chefe, dono', 'boss']
    ]
  },
  {
    s: '师', t: '師', p: 'shī', pNum: 'shi1', tone: 1, strokes: 6, hsk: 1, cat: 'people',
    rad: '巾', radPt: 'tecido/faixa', radEn: 'cloth',
    pt: 'mestre, professor, especialista', en: 'teacher, master, specialist',
    etymPt: 'Usado para designar mestres em qualquer arte ou profissão.',
    etymEn: 'Used for teachers, masters, and skilled professionals.',
    ex: [
      ['老师', '老師', 'lǎoshī', 'professor', 'teacher'],
      ['大师', '大師', 'dàshī', 'grande mestre', 'grandmaster']
    ]
  },
  {
    s: '书', t: '書', p: 'shū', pNum: 'shu1', tone: 1, strokes: 4, hsk: 1, cat: 'culture',
    rad: '乙', radPt: 'curva', radEn: 'hook',
    pt: 'livro, caligrafia, escrever', en: 'book, calligraphy, writing',
    etymPt: 'Na tradicional (書), um pincel (聿) sobre palavras (曰). Na simplificada, prateleiras empilhadas com um marcador.',
    etymEn: 'Traditional (書) shows a brush (聿) over speech (曰); simplified looks like stacked shelves.',
    ex: [
      ['看书', '看書', 'kànshū', 'ler livro', 'read a book'],
      ['书法', '書法', 'shūfǎ', 'caligrafia chinesa', 'Chinese calligraphy'],
      ['书店', '書店', 'shūdiàn', 'livraria', 'bookstore']
    ]
  },
  {
    s: '今', t: '今', p: 'jīn', pNum: 'jin1', tone: 1, strokes: 4, hsk: 1, cat: 'time',
    rad: '人', radPt: 'pessoa', radEn: 'person',
    pt: 'hoje, agora, atual', en: 'today, now, current',
    etymPt: 'Um telhado reunindo o momento presente.',
    etymEn: 'A shelter capturing the present moment.',
    ex: [
      ['今天', '今天', 'jīntiān', 'hoje', 'today'],
      ['今年', '今年', 'jīnnián', 'este ano', 'this year']
    ]
  },
  {
    s: '明', t: '明', p: 'míng', pNum: 'ming2', tone: 2, strokes: 8, hsk: 1, cat: 'time',
    rad: '日', radPt: 'sol', radEn: 'sun',
    pt: 'brilhante, claro, amanhã', en: 'bright, clear, tomorrow',
    etymPt: 'Sol (日) + Lua (月) juntos! Nada pode ser mais brilhante e claro.',
    etymEn: 'Sun (日) + Moon (月) side by side! Nothing could be brighter or clearer.',
    ex: [
      ['明天', '明天', 'míngtiān', 'amanhã', 'tomorrow'],
      ['明白', '明白', 'míngbai', 'entender, compreender', 'to understand']
    ]
  },
  {
    s: '年', t: '年', p: 'nián', pNum: 'nian2', tone: 2, strokes: 6, hsk: 1, cat: 'time',
    rad: '干', radPt: 'seco/escudo', radEn: 'dry/shield',
    pt: 'ano, colheita', en: 'year, harvest',
    etymPt: 'Originalmente uma pessoa carregando grãos colhidos — uma colheita marcava um ano!',
    etymEn: 'Originally a person carrying harvested grain — one harvest marked one year!',
    ex: [
      ['新年快乐', '新年快樂', 'xīnnián kuàilè', 'Feliz Ano Novo!', 'Happy New Year!'],
      ['年轻', '年輕', 'niánqīng', 'jovem', 'young']
    ]
  },
  {
    s: '时', t: '時', p: 'shí', pNum: 'shi2', tone: 2, strokes: 7, hsk: 1, cat: 'time',
    rad: '日', radPt: 'sol', radEn: 'sun',
    pt: 'tempo, hora, época', en: 'time, hour, period',
    etymPt: 'Sol (日) + medida/polegada (寸): medindo o tempo pelo movimento do sol.',
    etymEn: 'Sun (日) + measure (寸): measuring time by the movement of the sun.',
    ex: [
      ['时间', '時間', 'shíjiān', 'tempo', 'time'],
      ['时候', '時候', 'shíhou', 'momento, quando', 'moment, time']
    ]
  },
  {
    s: '钱', t: '錢', p: 'qián', pNum: 'qian2', tone: 2, strokes: 10, hsk: 1, cat: 'abstract',
    rad: '钅', radPt: 'metal/ouro', radEn: 'metal/gold',
    pt: 'dinheiro, moeda', en: 'money, coin',
    etymPt: 'Radical de metal/ouro (钅) + 戋: moedas metálicas antigas.',
    etymEn: 'Metal/gold radical (钅) + 戋: ancient metal coins.',
    ex: [
      ['多少钱？', '多少錢？', 'duōshao qián?', 'quanto custa?', 'how much is it?'],
      ['钱包', '錢包', 'qiánbāo', 'carteira', 'wallet']
    ]
  },
  {
    s: '谢', t: '謝', p: 'xiè', pNum: 'xie4', tone: 4, strokes: 12, hsk: 1, cat: 'greetings',
    rad: '讠', radPt: 'fala', radEn: 'speech',
    pt: 'agradecer, obrigado', en: 'to thank, thanks',
    etymPt: 'Palavras (讠) + corpo (身) + cortesia (寸): agradecer com palavras e reverência.',
    etymEn: 'Speech (讠) + body (身) + measure (寸): thanking with words and a bow.',
    ex: [
      ['谢谢', '謝謝', 'xièxie', 'obrigado(a)', 'thank you'],
      ['非常感谢', '非常感謝', 'fēicháng gǎnxiè', 'muito obrigado', 'thank you very much']
    ]
  },
  {
    s: '再', t: '再', p: 'zài', pNum: 'zai4', tone: 4, strokes: 6, hsk: 1, cat: 'greetings',
    rad: '一', radPt: 'um', radEn: 'one',
    pt: 'novamente, de novo', en: 'again, once more',
    etymPt: 'Camadas repetidas de forma simétrica indicando repetição.',
    etymEn: 'Symmetric stacked layers indicating repetition.',
    ex: [
      ['再见', '再見', 'zàijiàn', 'tchau, até logo', 'goodbye'],
      ['再说一次', '再說一次', 'zài shuō yí cì', 'diga mais uma vez', 'say it again']
    ]
  },
  {
    s: '见', t: '見', p: 'jiàn', pNum: 'jian4', tone: 4, strokes: 4, hsk: 1, cat: 'actions',
    rad: '见', radPt: 'ver', radEn: 'see',
    pt: 'ver, encontrar', en: 'to see, to meet',
    etymPt: 'Um grande olho caminhando sobre pernas: ir ao encontro e ver.',
    etymEn: 'A big eye on two legs: walking over to see someone.',
    ex: [
      ['再见', '再見', 'zàijiàn', 'até logo', 'goodbye'],
      ['见面', '見面', 'jiànmiàn', 'encontrar-se', 'to meet up']
    ]
  },
  {
    s: '请', t: '請', p: 'qǐng', pNum: 'qing3', tone: 3, strokes: 10, hsk: 1, cat: 'greetings',
    rad: '讠', radPt: 'fala', radEn: 'speech',
    pt: 'por favor, convidar, pedir', en: 'please, to invite, to ask',
    etymPt: 'Palavras (讠) + azul-esverdeado/puro (青): palavras gentis e polidas.',
    etymEn: 'Speech (讠) + pure/green (青): polite, gracious words.',
    ex: [
      ['请问', '請問', 'qǐngwèn', 'com licença, posso perguntar?', 'excuse me, may I ask?'],
      ['请坐', '請坐', 'qǐng zuò', 'por favor, sente-se', 'please have a seat']
    ]
  },
  {
    s: '对', t: '對', p: 'duì', pNum: 'dui4', tone: 4, strokes: 5, hsk: 1, cat: 'greetings',
    rad: '寸', radPt: 'polegada/mão', radEn: 'inch/hand',
    pt: 'correto, certo, em direção a', en: 'correct, right, toward',
    etymPt: 'Mão direita (又) + medida (寸): perfeitamente ajustado, correto.',
    etymEn: 'Hand (又) + measure (寸): precisely aligned, correct.',
    ex: [
      ['对不起', '對不起', 'duìbuqǐ', 'desculpe', 'I am sorry'],
      ['不对', '不對', 'bú duì', 'incorreto', 'incorrect']
    ]
  },

  // ── HSK 2: Daily Life, Travel, Feelings & Descriptions ──────────────────
  {
    s: '高', t: '高', p: 'gāo', pNum: 'gao1', tone: 1, strokes: 10, hsk: 2, cat: 'abstract',
    rad: '高', radPt: 'alto', radEn: 'tall',
    pt: 'alto, elevado', en: 'tall, high',
    etymPt: 'Pictograma de um pavilhão chinês de dois andares com telhado pontudo!',
    etymEn: 'Pictograph of a tall two-story Chinese pavilion with a peaked roof!',
    ex: [
      ['高兴', '高興', 'gāoxìng', 'feliz, contente', 'happy, glad'],
      ['高铁', '高鐵', 'gāotiě', 'trem-bala', 'high-speed rail']
    ]
  },
  {
    s: '快', t: '快', p: 'kuài', pNum: 'kuai4', tone: 4, strokes: 7, hsk: 2, cat: 'abstract',
    rad: '忄', radPt: 'coração', radEn: 'heart',
    pt: 'rápido, alegre, quase', en: 'fast, quick, happy',
    etymPt: 'Coração (忄) + decidir (夬): coração leve, ágil e alegre.',
    etymEn: 'Heart (忄) + decisive (夬): swift and joyful.',
    ex: [
      ['快乐', '快樂', 'kuàilè', 'feliz, alegre', 'happy, joyful'],
      ['快点', '快點', 'kuài diǎn', 'mais rápido!', 'hurry up!']
    ]
  },
  {
    s: '乐', t: '樂', p: 'lè', pNum: 'le4', tone: 4, strokes: 5, hsk: 2, cat: 'culture',
    rad: '丿', radPt: 'traço inclinado', radEn: 'slash',
    pt: 'alegria, feliz (também yuè: música)', en: 'joy, happy (also yuè: music)',
    etymPt: 'Na tradicional (樂), sinos de seda sobre madeira — música que traz alegria!',
    etymEn: 'Traditional (樂) depicts silk bells on wood — music bringing joy!',
    ex: [
      ['快乐', '快樂', 'kuàilè', 'feliz', 'happy'],
      ['音乐', '音樂', 'yīnyuè', 'música', 'music']
    ]
  },
  {
    s: '美', t: '美', p: 'měi', pNum: 'mei3', tone: 3, strokes: 9, hsk: 2, cat: 'abstract',
    rad: '羊', radPt: 'ovelha', radEn: 'sheep',
    pt: 'belo, bonito, beleza', en: 'beautiful, pretty',
    etymPt: 'Ovelha (羊) acima de grande (大): uma grande ovelha era sinônimo de beleza e fartura!',
    etymEn: 'Sheep (羊) over big (大): a large, healthy sheep symbolized beauty and abundance!',
    ex: [
      ['美丽', '美麗', 'měilì', 'lindo, belo', 'beautiful'],
      ['美食', '美食', 'měishí', 'gastronomia, comida deliciosa', 'delicious food']
    ]
  },
  {
    s: '新', t: '新', p: 'xīn', pNum: 'xin1', tone: 1, strokes: 13, hsk: 2, cat: 'abstract',
    rad: '斤', radPt: 'machado', radEn: 'axe',
    pt: 'novo, fresco, recente', en: 'new, fresh',
    etymPt: 'Cortando madeira fresca (木) com um machado (斤): algo novinho em folha.',
    etymEn: 'Cutting fresh timber (木) with an axe (斤): brand new and fresh.',
    ex: [
      ['新年', '新年', 'xīnnián', 'Ano Novo', 'New Year'],
      ['新闻', '新聞', 'xīnwén', 'notícias', 'news']
    ]
  },
  {
    s: '走', t: '走', p: 'zǒu', pNum: 'zou3', tone: 3, strokes: 7, hsk: 2, cat: 'actions',
    rad: '走', radPt: 'caminhar', radEn: 'walk',
    pt: 'andar, caminhar, ir embora', en: 'to walk, to leave',
    etymPt: 'Uma pessoa balançando os braços sobre um pé (止) em movimento.',
    etymEn: 'A person swinging arms over a moving foot (止).',
    ex: [
      ['走路', '走路', 'zǒulù', 'caminhar', 'to walk'],
      ['走吧', '走吧', 'zǒu ba', 'vamos embora!', 'let’s go!']
    ]
  },
  {
    s: '路', t: '路', p: 'lù', pNum: 'lu4', tone: 4, strokes: 13, hsk: 2, cat: 'actions',
    rad: '足', radPt: 'pé', radEn: 'foot',
    pt: 'estrada, caminho, rota', en: 'road, path, way',
    etymPt: 'Pé (足) + cada (各): onde cada passo traça um caminho.',
    etymEn: 'Foot (足) + each (各): where footsteps form a road.',
    ex: [
      ['马路', '馬路', 'mǎlù', 'rua, avenida', 'street, road'],
      ['一路平安', '一路平安', 'yílù píng’ān', 'boa viagem!', 'safe travels!']
    ]
  },
  {
    s: '车', t: '車', p: 'chē', pNum: 'che1', tone: 1, strokes: 4, hsk: 2, cat: 'actions',
    rad: '车', radPt: 'veículo', radEn: 'vehicle',
    pt: 'carro, veículo', en: 'car, vehicle',
    etymPt: 'Vista de cima de uma carruagem antiga com eixo e rodas!',
    etymEn: 'Top-down view of an ancient chariot with axle and wheels!',
    ex: [
      ['汽车', '汽車', 'qìchē', 'automóvel', 'car'],
      ['自行车', '自行車', 'zìxíngchē', 'bicicleta', 'bicycle']
    ]
  },
  {
    s: '门', t: '門', p: 'mén', pNum: 'men2', tone: 2, strokes: 3, hsk: 2, cat: 'culture',
    rad: '门', radPt: 'porta', radEn: 'gate/door',
    pt: 'porta, portão, entrada', en: 'door, gate, entrance',
    etymPt: 'Pictograma de uma porta dupla de salão que abre para os dois lados.',
    etymEn: 'Pictograph of double swinging saloon doors.',
    ex: [
      ['开门', '開門', 'kāimén', 'abrir a porta', 'open the door'],
      ['天安门', '天安門', 'Tiān’ānmén', 'Praça Tiananmen', 'Tiananmen Gate']
    ]
  },
  {
    s: '问', t: '問', p: 'wèn', pNum: 'wen4', tone: 4, strokes: 6, hsk: 2, cat: 'actions',
    rad: '门', radPt: 'porta', radEn: 'door',
    pt: 'perguntar, questionar', en: 'to ask, to inquire',
    etymPt: 'Uma boca (口) na porta (门): bater à porta para fazer uma pergunta!',
    etymEn: 'A mouth (口) inside a doorway (门): knocking at the door to ask!',
    ex: [
      ['问题', '問題', 'wèntí', 'pergunta, problema', 'question, problem'],
      ['请问', '請問', 'qǐngwèn', 'posso perguntar?', 'may I ask?']
    ]
  },
  {
    s: '笑', t: '笑', p: 'xiào', pNum: 'xiao4', tone: 4, strokes: 10, hsk: 2, cat: 'people',
    rad: '竹', radPt: 'bambu', radEn: 'bamboo',
    pt: 'rir, sorrir', en: 'to laugh, to smile',
    etymPt: 'Bambu (⺮) em cima parecendo olhos fechados de tanto rir + 夭.',
    etymEn: 'Bamboo (⺮) on top looking like crinkling eyes when laughing!',
    ex: [
      ['微笑', '微笑', 'wēixiào', 'sorriso suave', 'smile'],
      ['笑话', '笑話', 'xiàohua', 'piada', 'joke']
    ]
  },
  {
    s: '早', t: '早', p: 'zǎo', pNum: 'zao3', tone: 3, strokes: 6, hsk: 2, cat: 'time',
    rad: '日', radPt: 'sol', radEn: 'sun',
    pt: 'cedo, manhã', en: 'early, morning',
    etymPt: 'O sol (日) nascendo logo acima da linha do horizonte / grama (十).',
    etymEn: 'The sun (日) rising just above the horizon/grass (十) in early morning.',
    ex: [
      ['早上好', '早上好', 'zǎoshang hǎo', 'bom dia!', 'good morning!'],
      ['早饭', '早飯', 'zǎofàn', 'café da manhã', 'breakfast']
    ]
  },
  {
    s: '晚', t: '晚', p: 'wǎn', pNum: 'wan3', tone: 3, strokes: 11, hsk: 2, cat: 'time',
    rad: '日', radPt: 'sol', radEn: 'sun',
    pt: 'noite, tarde (atrasado)', en: 'evening, night, late',
    etymPt: 'Sol (日) + 免 (escapando): o sol desaparecendo no fim do dia.',
    etymEn: 'Sun (日) + 免 (fading away): the sun setting into evening.',
    ex: [
      ['晚上好', '晚上好', 'wǎnshang hǎo', 'boa noite (ao chegar)', 'good evening'],
      ['晚安', '晚安', 'wǎn’ān', 'boa noite (ao dormir)', 'good night']
    ]
  },
  {
    s: '安', t: '安', p: 'ān', pNum: 'an1', tone: 1, strokes: 6, hsk: 2, cat: 'abstract',
    rad: '宀', radPt: 'teto', radEn: 'roof',
    pt: 'paz, segurança, tranquilidade', en: 'peace, safe, calm',
    etymPt: 'Uma mulher (女) tranquila sob um teto (宀): paz e segurança no lar.',
    etymEn: 'A woman (女) peacefully under a roof (宀): safety and calm.',
    ex: [
      ['晚安', '晚安', 'wǎn’ān', 'boa noite', 'good night'],
      ['安全', '安全', 'ānquán', 'seguro, segurança', 'safe, safety'],
      ['安静', '安靜', 'ānjìng', 'silencioso, calmo', 'quiet']
    ]
  },
  {
    s: '星', t: '星', p: 'xīng', pNum: 'xing1', tone: 1, strokes: 9, hsk: 2, cat: 'nature',
    rad: '日', radPt: 'sol', radEn: 'sun',
    pt: 'estrela', en: 'star',
    etymPt: 'Sol (日) + nascer (生): pequenos sóis que nascem no céu à noite.',
    etymEn: 'Sun (日) + born (生): tiny suns born in the night sky.',
    ex: [
      ['星期', '星期', 'xīngqī', 'semana', 'week'],
      ['星星', '星星', 'xīngxing', 'estrelinhas', 'stars']
    ]
  },
  {
    s: '鱼', t: '魚', p: 'yú', pNum: 'yu2', tone: 2, strokes: 8, hsk: 2, cat: 'food',
    rad: '鱼', radPt: 'peixe', radEn: 'fish',
    pt: 'peixe', en: 'fish',
    etymPt: 'Cabeça pontuda, corpo com escamas (田) e cauda embaixo — símbolo de abundância!',
    etymEn: 'Pointed head, scaled body (田), and tail — symbol of abundance!',
    ex: [
      ['年年有余', '年年有餘', 'niánnián yǒuyú', 'abundância todo ano (trocadilho com 鱼)', 'surplus every year'],
      ['金鱼', '金魚', 'jīnyú', 'peixinho dourado', 'goldfish']
    ]
  },
  {
    s: '马', t: '馬', p: 'mǎ', pNum: 'ma3', tone: 3, strokes: 3, hsk: 2, cat: 'nature',
    rad: '马', radPt: 'cavalo', radEn: 'horse',
    pt: 'cavalo', en: 'horse',
    etymPt: 'Crina, pescoço e patas galopando! Em tradicional (馬), os 4 pontos são as 4 patas.',
    etymEn: 'Mane, neck, and galloping legs! In traditional (馬), the 4 dots are its four hooves.',
    ex: [
      ['马上', '馬上', 'mǎshàng', 'imediatamente, já já', 'right away, immediately'],
      ['马路', '馬路', 'mǎlù', 'avenida, rua', 'road']
    ]
  },

  // ── HSK 3: Expressions, Culture, Study & Thinking ───────────────────────
  {
    s: '永', t: '永', p: 'yǒng', pNum: 'yong3', tone: 3, strokes: 5, hsk: 3, cat: 'culture',
    rad: '水', radPt: 'água', radEn: 'water',
    pt: 'eterno, para sempre', en: 'forever, eternal',
    etymPt: 'O caractere mais famoso da caligrafia! Contém todos os 8 traços fundamentais (永字八法).',
    etymEn: 'The most iconic character in calligraphy! Contains all 8 fundamental strokes (永字八法).',
    ex: [
      ['永远', '永遠', 'yǒngyuǎn', 'para sempre', 'forever'],
      ['永字八法', '永字八法', 'Yǒngzì bāfǎ', 'Os 8 Princípios de Yong', 'Eight Principles of Yong']
    ]
  },
  {
    s: '春', t: '春', p: 'chūn', pNum: 'chun1', tone: 1, strokes: 9, hsk: 3, cat: 'nature',
    rad: '日', radPt: 'sol', radEn: 'sun',
    pt: 'primavera, juventude', en: 'spring, youth',
    etymPt: 'Brotos saindo da terra aquecidos pelo sol (日) embaixo.',
    etymEn: 'Three shoots sprouting above the warming sun (日) below.',
    ex: [
      ['春天', '春天', 'chūntiān', 'primavera', 'springtime'],
      ['春节', '春節', 'Chūnjié', 'Festival da Primavera (Ano Novo Chinês)', 'Spring Festival']
    ]
  },
  {
    s: '夏', t: '夏', p: 'xià', pNum: 'xia4', tone: 4, strokes: 10, hsk: 3, cat: 'nature',
    rad: '夂', radPt: 'andar devagar', radEn: 'go slowly',
    pt: 'verão', en: 'summer',
    etymPt: 'Uma pessoa de cabeça erguida caminhando sob o sol quente do verão.',
    etymEn: 'A figure walking proudly under the bright summer sun.',
    ex: [
      ['夏天', '夏天', 'xiàtiān', 'verão', 'summer']
    ]
  },
  {
    s: '秋', t: '秋', p: 'qiū', pNum: 'qiu1', tone: 1, strokes: 9, hsk: 3, cat: 'nature',
    rad: '禾', radPt: 'grão', radEn: 'grain',
    pt: 'outono, colheita', en: 'autumn, fall',
    etymPt: 'Trigo/grão (禾) + fogo (火): folhas douradas como fogo na época da colheita!',
    etymEn: 'Grain (禾) + fire (火): fiery golden leaves during harvest season!',
    ex: [
      ['秋天', '秋天', 'qiūtiān', 'outono', 'autumn'],
      ['中秋节', '中秋節', 'Zhōngqiūjié', 'Festival do Meio Outono', 'Mid-Autumn Festival']
    ]
  },
  {
    s: '冬', t: '冬', p: 'dōng', pNum: 'dong1', tone: 1, strokes: 5, hsk: 3, cat: 'nature',
    rad: '冫', radPt: 'gelo', radEn: 'ice',
    pt: 'inverno', en: 'winter',
    etymPt: 'Duas gotas de gelo (冫) no fundo indicando a estação mais fria.',
    etymEn: 'Two ice crystals (冫) at the bottom signaling the coldest season.',
    ex: [
      ['冬天', '冬天', 'dōngtiān', 'inverno', 'winter']
    ]
  },
  {
    s: '音', t: '音', p: 'yīn', pNum: 'yin1', tone: 1, strokes: 9, hsk: 3, cat: 'culture',
    rad: '音', radPt: 'som', radEn: 'sound',
    pt: 'som, nota musical, pronúncia', en: 'sound, tone, music',
    etymPt: 'Ficar de pé (立) sobre sol/boca (日): vibrações sonoras no ar.',
    etymEn: 'Stand (立) over mouth/sun (日): resonant sound waves.',
    ex: [
      ['音乐', '音樂', 'yīnyuè', 'música', 'music'],
      ['拼音', '拼音', 'pīnyīn', 'Pinyin (romanização fonética)', 'Pinyin'],
      ['声音', '聲音', 'shēngyīn', 'voz, som', 'voice, sound']
    ]
  },
  {
    s: '画', t: '畫', p: 'huà', pNum: 'hua4', tone: 4, strokes: 8, hsk: 3, cat: 'culture',
    rad: '田', radPt: 'campo', radEn: 'field',
    pt: 'pintar, desenhar, pintura', en: 'to paint, to draw, painting',
    etymPt: 'Um campo emoldurado (田) dentro de um quadro — uma pintura tradicional.',
    etymEn: 'A framed field (田) inside a border — a painting.',
    ex: [
      ['画画', '畫畫', 'huàhuà', 'desenhar, pintar', 'to draw/paint'],
      ['国画', '國畫', 'guóhuà', 'pintura tradicional chinesa', 'traditional Chinese painting']
    ]
  },
  {
    s: '笔', t: '筆', p: 'bǐ', pNum: 'bi3', tone: 3, strokes: 10, hsk: 3, cat: 'culture',
    rad: '竹', radPt: 'bambu', radEn: 'bamboo',
    pt: 'pincel, caneta, traço', en: 'brush, pen, stroke',
    etymPt: 'Bambu (⺮) + pelo/crina (毛): exatamente como é feito um pincel de caligrafia chinês!',
    etymEn: 'Bamboo (⺮) + hair/fur (毛): literally how a Chinese calligraphy brush is made!',
    ex: [
      ['毛笔', '毛筆', 'máobǐ', 'pincel de caligrafia', 'calligraphy brush'],
      ['笔顺', '筆順', 'bǐshùn', 'ordem dos traços', 'stroke order'],
      ['笔记', '筆記', 'bǐjì', 'anotações', 'notes']
    ]
  },
  {
    s: '顺', t: '順', p: 'shùn', pNum: 'shun4', tone: 4, strokes: 9, hsk: 3, cat: 'culture',
    rad: '页', radPt: 'cabeça/página', radEn: 'head/page',
    pt: 'ordem, fluir suavemente, seguir', en: 'order, smooth, obey',
    etymPt: 'Rio fluindo (川) + cabeça (页): seguir o fluxo natural sem esforço.',
    etymEn: 'Flowing river (川) + head (页): going smoothly with the flow.',
    ex: [
      ['笔顺', '筆順', 'bǐshùn', 'ordem dos traços', 'stroke order'],
      ['顺利', '順利', 'shùnlì', 'tranquilo, sem contratempos', 'smoothly, successfully']
    ]
  },
  {
    s: '道', t: '道', p: 'dào', pNum: 'dao4', tone: 4, strokes: 12, hsk: 3, cat: 'culture',
    rad: '辶', radPt: 'caminho', radEn: 'walk/road',
    pt: 'caminho, Tao, via, saber', en: 'way, path, Dao/Tao',
    etymPt: 'Cabeça/mente (首) seguindo pelo caminho (辶): o Tao, o caminho da sabedoria.',
    etymEn: 'Head/mind (首) moving along a path (辶): the Way (Dao).',
    ex: [
      ['知道', '知道', 'zhīdào', 'saber', 'to know'],
      ['茶道', '茶道', 'chádào', 'cerimônia do chá', 'tea ceremony']
    ]
  },
  {
    s: '知', t: '知', p: 'zhī', pNum: 'zhi1', tone: 1, strokes: 8, hsk: 3, cat: 'abstract',
    rad: '矢', radPt: 'flecha', radEn: 'arrow',
    pt: 'saber, conhecimento', en: 'to know, knowledge',
    etymPt: 'Flecha (矢) + boca (口): falar com precisão e rapidez de uma flecha — conhecimento.',
    etymEn: 'Arrow (矢) + mouth (口): speaking with the precision of an arrow — knowledge.',
    ex: [
      ['知道', '知道', 'zhīdào', 'saber', 'to know'],
      ['知识', '知識', 'zhīshi', 'conhecimento', 'knowledge']
    ]
  },
  {
    s: '甜', t: '甜', p: 'tián', pNum: 'tian2', tone: 2, strokes: 11, hsk: 3, cat: 'food',
    rad: '甘', radPt: 'doce', radEn: 'sweet',
    pt: 'doce', en: 'sweet',
    etymPt: 'Língua (舌) saboreando algo doce (甘)!',
    etymEn: 'Tongue (舌) tasting something sweet (甘)!',
    ex: [
      ['甜点', '甜點', 'tiándiǎn', 'sobremesa', 'dessert'],
      ['甜蜜', '甜蜜', 'tiánmì', 'doce, carinhoso', 'sweet, tender']
    ]
  },
  {
    s: '海', t: '海', p: 'hǎi', pNum: 'hai3', tone: 3, strokes: 10, hsk: 3, cat: 'nature',
    rad: '氵', radPt: 'água', radEn: 'water',
    pt: 'mar, oceano', en: 'sea, ocean',
    etymPt: 'Água (氵) + cada/mãe (每): o grande mar, mãe de todas as águas.',
    etymEn: 'Water (氵) + every/mother (每): the sea, mother of all waters.',
    ex: [
      ['上海', '上海', 'Shànghǎi', 'Xangai', 'Shanghai'],
      ['海边', '海邊', 'hǎibiān', 'praia, beira-mar', 'seaside, beach']
    ]
  },
  {
    s: '城', t: '城', p: 'chéng', pNum: 'cheng2', tone: 2, strokes: 9, hsk: 3, cat: 'culture',
    rad: '土', radPt: 'terra', radEn: 'earth',
    pt: 'cidade, muralha', en: 'city, city wall',
    etymPt: 'Terra (土) + completar (成): muralhas de terra erguidas para proteger a cidade.',
    etymEn: 'Earth (土) + complete (成): earthen walls built to protect a city.',
    ex: [
      ['长城', '長城', 'Chángchéng', 'Grande Muralha', 'Great Wall'],
      ['城市', '城市', 'chéngshì', 'cidade', 'city']
    ]
  },

  // ── HSK 4–6: Calligraphy, Idioms, Philosophy & Rich Vocabulary ──────────
  {
    s: '梦', t: '夢', p: 'mèng', pNum: 'meng4', tone: 4, strokes: 11, hsk: 4, cat: 'abstract',
    rad: '夕', radPt: 'anoitecer', radEn: 'evening',
    pt: 'sonho, sonhar', en: 'dream, to dream',
    etymPt: 'Floresta escura (林) ao anoitecer (夕): o mundo misterioso dos sonhos.',
    etymEn: 'A quiet forest (林) at twilight (夕): the mysterious world of dreams.',
    ex: [
      ['梦想', '夢想', 'mèngxiǎng', 'sonho, aspiração', 'dream, aspiration'],
      ['做梦', '做夢', 'zuòmèng', 'sonhar', 'to dream']
    ]
  },
  {
    s: '福', t: '福', p: 'fú', pNum: 'fu2', tone: 2, strokes: 13, hsk: 4, cat: 'culture',
    rad: '礻', radPt: 'espírito/altar', radEn: 'spirit/altar',
    pt: 'boa sorte, bênção, felicidade', en: 'good fortune, blessing',
    etymPt: 'Altar (礻) + abundância no campo (畐): o caractere pendurado de ponta-cabeça no Ano Novo Chinês!',
    etymEn: 'Altar (礻) + abundant fields (畐): hung upside-down at Chinese New Year so fortune "arrives"!',
    ex: [
      ['幸福', '幸福', 'xìngfú', 'felicidade plena', 'happiness, well-being'],
      ['祝福', '祝福', 'zhùfú', 'desejar bênçãos', 'blessing, wish well']
    ]
  },
  {
    s: '龙', t: '龍', p: 'lóng', pNum: 'long2', tone: 2, strokes: 5, hsk: 4, cat: 'culture',
    rad: '龙', radPt: 'dragão', radEn: 'dragon',
    pt: 'dragão', en: 'dragon',
    etymPt: 'Símbolo imperial de sabedoria e boa sorte. Compare a forma simplificada (5 traços) com a majestosa 龍 (16 traços)!',
    etymEn: 'Imperial symbol of wisdom and fortune. Compare sleek 龙 (5 strokes) with majestic 龍 (16 strokes)!',
    ex: [
      ['龙年', '龍年', 'lóngnián', 'Ano do Dragão', 'Year of the Dragon'],
      ['恐龙', '恐龍', 'kǒnglóng', 'dinossauro', 'dinosaur']
    ]
  },
  {
    s: '墨', t: '墨', p: 'mò', pNum: 'mo4', tone: 4, strokes: 15, hsk: 5, cat: 'culture',
    rad: '土', radPt: 'terra', radEn: 'earth',
    pt: 'tinta nanquim (sumi), tinta chinesa', en: 'ink, inkstick',
    etymPt: 'Preto (黑) + terra (土): bastão de tinta sólida feita de fuligem de pinheiro e resina.',
    etymEn: 'Black (黑) + earth (土): traditional inkstick crafted from pine soot and resin.',
    ex: [
      ['墨水', '墨水', 'mòshuǐ', 'tinta líquida', 'ink'],
      ['水墨画', '水墨畫', 'shuǐmòhuà', 'pintura a nanquim', 'ink wash painting']
    ]
  },
  {
    s: '纸', t: '紙', p: 'zhǐ', pNum: 'zhi3', tone: 3, strokes: 7, hsk: 4, cat: 'culture',
    rad: '纟', radPt: 'seda/fio', radEn: 'silk',
    pt: 'papel', en: 'paper',
    etymPt: 'Fios de seda/fibra (纟) + 氏: fibras vegetais entrelaçadas formando o papel.',
    etymEn: 'Silk/fiber radical (纟) + 氏: interwoven plant fibers pressed into paper.',
    ex: [
      ['宣纸', '宣紙', 'xuānzhǐ', 'papel arroz Xuan (de caligrafia)', 'Xuan calligraphy paper'],
      ['纸张', '紙張', 'zhǐzhāng', 'folhas de papel', 'paper sheets']
    ]
  },
  {
    s: '静', t: '靜', p: 'jìng', pNum: 'jing4', tone: 4, strokes: 14, hsk: 4, cat: 'abstract',
    rad: '青', radPt: 'azul-verde', radEn: 'blue-green',
    pt: 'calmo, sereno, silencioso', en: 'quiet, calm, still',
    etymPt: 'Azul-verde da natureza (青) + 争: serenidade mesmo em meio ao movimento.',
    etymEn: 'Blue-green clarity (青) + 争: stillness and composure.',
    ex: [
      ['安静', '安靜', 'ānjìng', 'silencioso, calmo', 'quiet, peaceful'],
      ['冷静', '冷靜', 'lěngjìng', 'manter a calma', 'calm, composed']
    ]
  },
  {
    s: '艺', t: '藝', p: 'yì', pNum: 'yi4', tone: 4, strokes: 4, hsk: 4, cat: 'culture',
    rad: '艹', radPt: 'planta', radEn: 'grass',
    pt: 'arte, habilidade, talento', en: 'art, skill, craft',
    etymPt: 'Planta (艹) + cultivo (乙): na China antiga, cultivar plantas com maestria era a primeira forma de arte.',
    etymEn: 'Plant (艹) + craft (乙): cultivating plants with skill was the original art.',
    ex: [
      ['艺术', '藝術', 'yìshù', 'arte', 'art'],
      ['茶艺', '茶藝', 'cháyì', 'arte do chá', 'art of tea']
    ]
  },
  {
    s: '力', t: '力', p: 'lì', pNum: 'li4', tone: 4, strokes: 2, hsk: 4, cat: 'abstract',
    rad: '力', radPt: 'força', radEn: 'power',
    pt: 'força, poder, esforço', en: 'strength, power, effort',
    etymPt: 'Pictograma de um arado antigo ou músculo flexionado — símbolo de força.',
    etymEn: 'Pictograph of an ancient plow or flexed muscle — symbol of strength.',
    ex: [
      ['努力', '努力', 'nǔlì', 'esforçar-se muito', 'to work hard'],
      ['能力', '能力', 'nénglì', 'habilidade', 'ability']
    ]
  },
  {
    s: '努', t: '努', p: 'nǔ', pNum: 'nu3', tone: 3, strokes: 7, hsk: 4, cat: 'abstract',
    rad: '力', radPt: 'força', radEn: 'power',
    pt: 'esforçar-se, dedicar energia', en: 'to strive, to exert effort',
    etymPt: 'Força (力) na base sustentando o empenho diário.',
    etymEn: 'Strength (力) underneath driving daily perseverance.',
    ex: [
      ['努力学习', '努力學習', 'nǔlì xuéxí', 'estudar com dedicação', 'study hard']
    ]
  },
  {
    s: '和', t: '和', p: 'hé', pNum: 'he2', tone: 2, strokes: 8, hsk: 1, cat: 'abstract',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: 'e, com, harmonia, paz', en: 'and, with, harmony, peace',
    etymPt: 'Grãos/alimento (禾) + boca (口): quando todos têm alimento na boca, há harmonia e paz!',
    etymEn: 'Grain (禾) + mouth (口): when every mouth is fed, there is harmony and peace!',
    ex: [
      ['和平', '和平', 'hépíng', 'paz', 'peace'],
      ['我和你', '我和你', 'wǒ hé nǐ', 'eu e você', 'you and me']
    ]
  },
  {
    s: '平', t: '平', p: 'píng', pNum: 'ping2', tone: 2, strokes: 5, hsk: 4, cat: 'abstract',
    rad: '干', radPt: 'equilíbrio', radEn: 'level',
    pt: 'plano, equilibrado, pacífico', en: 'flat, level, peaceful',
    etymPt: 'Simetria perfeita entre os dois lados — balança equilibrada.',
    etymEn: 'Perfect symmetry on both sides — a balanced scale.',
    ex: [
      ['平安', '平安', 'píng’ān', 'paz e segurança', 'safe and sound'],
      ['水平', '水平', 'shuǐpíng', 'nível', 'level']
    ]
  },
  {
    s: '智', t: '智', p: 'zhì', pNum: 'zhi4', tone: 4, strokes: 12, hsk: 5, cat: 'abstract',
    rad: '日', radPt: 'sol', radEn: 'sun',
    pt: 'sabedoria, inteligência', en: 'wisdom, intelligence',
    etymPt: 'Saber (知) iluminado pelo sol (日): conhecimento claro que vira sabedoria.',
    etymEn: 'Knowledge (知) illuminated by the sun (日): wisdom.',
    ex: [
      ['智慧', '智慧', 'zhìhuì', 'sabedoria', 'wisdom'],
      ['人工智能', '人工智能', 'réngōng zhìnéng', 'inteligência artificial', 'artificial intelligence']
    ]
  },
  {
    s: '慧', t: '慧', p: 'huì', pNum: 'hui4', tone: 4, strokes: 15, hsk: 5, cat: 'abstract',
    rad: '心', radPt: 'coração', radEn: 'heart',
    pt: 'inteligente, perspicaz, sábio', en: 'intelligent, wise, bright',
    etymPt: 'Mente afiada sustentada pelo coração (心) embaixo.',
    etymEn: 'A keen mind grounded by the heart (心) beneath.',
    ex: [
      ['智慧', '智慧', 'zhìhuì', 'sabedoria', 'wisdom']
    ]
  },
  {
    s: '禅', t: '禪', p: 'chán', pNum: 'chan2', tone: 2, strokes: 12, hsk: 6, cat: 'culture',
    rad: '礻', radPt: 'espírito', radEn: 'spirit',
    pt: 'Zen, meditação profunda', en: 'Zen, Chan meditation',
    etymPt: 'Altar espiritual (礻) + simplicidade (单): serenidade meditativa (origem da palavra "Zen").',
    etymEn: 'Spirit radical (礻) + simple (单): meditative stillness (origin of the word "Zen").',
    ex: [
      ['禅意', '禪意', 'chányì', 'essência Zen', 'Zen spirit'],
      ['坐禅', '坐禪', 'zuòchán', 'meditar sentado', 'seated meditation']
    ]
  },
  {
    s: '韵', t: '韻', p: 'yùn', pNum: 'yun4', tone: 4, strokes: 13, hsk: 6, cat: 'culture',
    rad: '音', radPt: 'som', radEn: 'sound',
    pt: 'rima, ritmo, charme poético', en: 'rhyme, rhythm, poetic charm',
    etymPt: 'Som (音) + uniforme (匀): harmonia musical na poesia e na caligrafia (墨韵 = encanto da tinta!).',
    etymEn: 'Sound (音) + even (匀): musical harmony in poetry and ink (墨韵 = charm of calligraphy ink!).',
    ex: [
      ['墨韵', '墨韻', 'mòyùn', 'charme e fluxo da tinta', 'poetic charm of ink'],
      ['韵母', '韻母', 'yùnmǔ', 'vogal final do pinyin', 'pinyin final']
    ]
  },
  {
    s: '雅', t: '雅', p: 'yǎ', pNum: 'ya3', tone: 3, strokes: 12, hsk: 6, cat: 'culture',
    rad: '隹', radPt: 'pássaro', radEn: 'short-tailed bird',
    pt: 'elegante, refinado', en: 'elegant, refined',
    etymPt: 'Elegância clássica nas artes, literatura e caligrafia.',
    etymEn: 'Classical elegance in arts, literature, and calligraphy.',
    ex: [
      ['优雅', '優雅', 'yōuyǎ', 'elegante, gracioso', 'elegant, graceful']
    ]
  },
  {
    s: '旅', t: '旅', p: 'lǚ', pNum: 'lv3', tone: 3, strokes: 10, hsk: 3, cat: 'actions',
    rad: '方', radPt: 'direção/bandeira', radEn: 'direction/flag',
    pt: 'viajar, jornada', en: 'to travel, journey',
    etymPt: 'Pessoas seguindo uma bandeira (方) rumo a novos horizontes.',
    etymEn: 'Travelers following a banner (方) toward new horizons.',
    ex: [
      ['旅游', '旅遊', 'lǚyóu', 'viajar, turismo', 'travel, tourism'],
      ['旅行', '旅行', 'lǚxíng', 'viagem', 'trip, journey']
    ]
  },
  {
    s: '飞', t: '飛', p: 'fēi', pNum: 'fei1', tone: 1, strokes: 3, hsk: 1, cat: 'actions',
    rad: '飞', radPt: 'voar', radEn: 'fly',
    pt: 'voar', en: 'to fly',
    etymPt: 'Um pássaro com asas abertas subindo aos céus!',
    etymEn: 'A bird spreading its wings soaring upward!',
    ex: [
      ['飞机', '飛機', 'fēijī', 'avião', 'airplane'],
      ['起飞', '起飛', 'qǐfēi', 'decolar', 'to take off']
    ]
  },
  {
    s: '机', t: '機', p: 'jī', pNum: 'ji1', tone: 1, strokes: 6, hsk: 1, cat: 'abstract',
    rad: '木', radPt: 'madeira', radEn: 'wood',
    pt: 'máquina, aparelho, oportunidade', en: 'machine, device, opportunity',
    etymPt: 'Madeira (木) + 几: originalmente um tear mecânico de madeira.',
    etymEn: 'Wood (木) + 几: originally a wooden mechanical loom.',
    ex: [
      ['手机', '手機', 'shǒujī', 'celular', 'smartphone'],
      ['飞机', '飛機', 'fēijī', 'avião', 'airplane'],
      ['机会', '機會', 'jīhuì', 'oportunidade', 'opportunity']
    ]
  },
  {
    s: '手', t: '手', p: 'shǒu', pNum: 'shou3', tone: 3, strokes: 4, hsk: 2, cat: 'people',
    rad: '手', radPt: 'mão', radEn: 'hand',
    pt: 'mão', en: 'hand',
    etymPt: 'Dedos abertos com o pulso descendo em curva no meio.',
    etymEn: 'Outstretched fingers with a curved wrist line in the center.',
    ex: [
      ['手机', '手機', 'shǒujī', 'celular', 'mobile phone'],
      ['手表', '手錶', 'shǒubiǎo', 'relógio de pulso', 'wristwatch']
    ]
  },
  {
    s: '电', t: '電', p: 'diàn', pNum: 'dian4', tone: 4, strokes: 5, hsk: 1, cat: 'abstract',
    rad: '田', radPt: 'campo/relâmpago', radEn: 'field/lightning',
    pt: 'eletricidade, eletrônico', en: 'electricity, electronic',
    etymPt: 'Um raio brilhando! Em tradicional (電) traz chuva (雨) no topo.',
    etymEn: 'A bolt of lightning! Traditional (電) keeps rain (雨) on top.',
    ex: [
      ['电脑', '電腦', 'diànnǎo', 'computador', 'computer'],
      ['电影', '電影', 'diànyǐng', 'filme', 'movie'],
      ['电话', '電話', 'diànhuà', 'telefone', 'telephone']
    ]
  },
  {
    s: '云', t: '雲', p: 'yún', pNum: 'yun2', tone: 2, strokes: 4, hsk: 3, cat: 'nature',
    rad: '二', radPt: 'dois', radEn: 'two',
    pt: 'nuvem', en: 'cloud',
    etymPt: 'Vapor enrolando e subindo para o céu. Em tradicional (雲) tem chuva (雨) em cima.',
    etymEn: 'Curling mist rising into the sky. Traditional (雲) adds rain (雨) above.',
    ex: [
      ['白云', '白雲', 'báiyún', 'nuvem branca', 'white cloud']
    ]
  },
  {
    s: '雪', t: '雪', p: 'xuě', pNum: 'xue3', tone: 3, strokes: 11, hsk: 2, cat: 'nature',
    rad: '雨', radPt: 'chuva', radEn: 'rain',
    pt: 'neve', en: 'snow',
    etymPt: 'Chuva (雨) que pode ser varrida com uma mão/vassoura (彐): neve!',
    etymEn: 'Rain (雨) solid enough to sweep with a hand/broom (彐): snow!',
    ex: [
      ['下雪', '下雪', 'xiàxuě', 'nevar', 'to snow'],
      ['雪人', '雪人', 'xuěrén', 'boneco de neve', 'snowman']
    ]
  },
  {
    s: '猫', t: '貓', p: 'māo', pNum: 'mao1', tone: 1, strokes: 11, hsk: 1, cat: 'nature',
    rad: '犭', radPt: 'animal', radEn: 'animal',
    pt: 'gato', en: 'cat',
    etymPt: 'Radical animal (犭) + broto no campo (苗, que soa como "miau"!).',
    etymEn: 'Animal radical (犭) + seedling (苗, sounding like "meow"!).',
    ex: [
      ['小猫', '小貓', 'xiǎomāo', 'gatinho', 'kitten'],
      ['熊猫', '熊貓', 'xióngmāo', 'urso panda', 'giant panda']
    ]
  },
  {
    s: '狗', t: '狗', p: 'gǒu', pNum: 'gou3', tone: 3, strokes: 8, hsk: 1, cat: 'nature',
    rad: '犭', radPt: 'animal', radEn: 'animal',
    pt: 'cachorro, cão', en: 'dog',
    etymPt: 'Radical animal (犭) + 句 (som): o fiel amigo cão.',
    etymEn: 'Animal radical (犭) + phonetic 句: loyal dog.',
    ex: [
      ['小狗', '小狗', 'xiǎogǒu', 'cachorrinho', 'puppy']
    ]
  },
  {
    s: '红', t: '紅', p: 'hóng', pNum: 'hong2', tone: 2, strokes: 6, hsk: 2, cat: 'abstract',
    rad: '纟', radPt: 'seda', radEn: 'silk',
    pt: 'vermelho', en: 'red',
    etymPt: 'Seda (纟) + trabalho (工): seda tingida de vermelho, cor da sorte na China.',
    etymEn: 'Silk (纟) + craft (工): red-dyed silk, color of joy and luck in China.',
    ex: [
      ['红色', '紅色', 'hóngsè', 'cor vermelha', 'red color'],
      ['红茶', '紅茶', 'hóngchá', 'chá preto (lit. chá vermelho)', 'black tea']
    ]
  },
  {
    s: '白', t: '白', p: 'bái', pNum: 'bai2', tone: 2, strokes: 5, hsk: 2, cat: 'abstract',
    rad: '白', radPt: 'branco', radEn: 'white',
    pt: 'branco, puro, claro', en: 'white, pure, clear',
    etymPt: 'Um raio de luz saindo do sol (日): claridade branca.',
    etymEn: 'A ray of light emerging from the sun (日): pure white.',
    ex: [
      ['白色', '白色', 'báisè', 'cor branca', 'white color'],
      ['明白', '明白', 'míngbai', 'entender claramente', 'to understand']
    ]
  },
  {
    s: '黑', t: '黑', p: 'hēi', pNum: 'hei1', tone: 1, strokes: 12, hsk: 2, cat: 'abstract',
    rad: '黑', radPt: 'preto', radEn: 'black',
    pt: 'preto, escuro', en: 'black, dark',
    etymPt: 'Uma chaminé com fogo (灬) embaixo deixando a fuligem preta.',
    etymEn: 'A chimney blackened by fire flames (灬) burning underneath.',
    ex: [
      ['黑色', '黑色', 'hēisè', 'cor preta', 'black color'],
      ['黑夜', '黑夜', 'hēiyè', 'noite escura', 'dark night']
    ]
  },
  {
    s: '蓝', t: '藍', p: 'lán', pNum: 'lan2', tone: 2, strokes: 13, hsk: 3, cat: 'abstract',
    rad: '艹', radPt: 'planta', radEn: 'plant',
    pt: 'azul', en: 'blue',
    etymPt: 'Planta (艹) de índigo usada historicamente para tingir tecidos de azul.',
    etymEn: 'The indigo plant (艹) historically used to make blue dye.',
    ex: [
      ['蓝色', '藍色', 'lánsè', 'cor azul', 'blue color'],
      ['蓝天', '藍天', 'lántiān', 'céu azul', 'blue sky']
    ]
  },
  {
    s: '绿', t: '綠', p: 'lǜ', pNum: 'lv4', tone: 4, strokes: 11, hsk: 3, cat: 'abstract',
    rad: '纟', radPt: 'seda', radEn: 'silk',
    pt: 'verde', en: 'green',
    etymPt: 'Seda (纟) tingida em verde-jade.',
    etymEn: 'Silk (纟) dyed vibrant green.',
    ex: [
      ['绿色', '綠色', 'lǜsè', 'cor verde', 'green color'],
      ['绿茶', '綠茶', 'lǜchá', 'chá verde', 'green tea']
    ]
  }
];

// Merge core + expanded entries cleanly without duplicates
const _seenHanzi = new Set(HANZI_DB_CORE.map((e) => e.s));
export const HANZI_DB = [
  ...HANZI_DB_CORE,
  ...HANZI_DB_EXTRA.filter((e) => !_seenHanzi.has(e.s) && _seenHanzi.add(e.s))
];

export const THEMATIC_PACKS = [
  { id: 'greetings', pt: 'Saudações & Cortesia', en: 'Greetings & Politeness', icon: '👋' },
  { id: 'numbers', pt: 'Números (1–10)', en: 'Numbers (1–10)', icon: '🔢' },
  { id: 'people', pt: 'Pessoas & Família', en: 'People & Family', icon: '👨‍👩‍👧' },
  { id: 'nature', pt: 'Natureza & Estações', en: 'Nature & Seasons', icon: '🌿' },
  { id: 'food', pt: 'Comida & Bebida', en: 'Food & Drinks', icon: '🍵' },
  { id: 'actions', pt: 'Verbos Essenciais', en: 'Essential Verbs', icon: '⚡' },
  { id: 'time', pt: 'Tempo & Calendário', en: 'Time & Calendar', icon: '🌙' },
  { id: 'culture', pt: 'Caligrafia & Cultura', en: 'Calligraphy & Culture', icon: '🖌️' },
  { id: 'abstract', pt: 'Qualidades & Ideias', en: 'Qualities & Ideas', icon: '✨' }
];

// Fast lookup maps (by Simplified and by Traditional)
const byChar = new Map();
for (const entry of HANZI_DB) {
  byChar.set(entry.s, entry);
  if (entry.t && entry.t !== entry.s) {
    byChar.set(entry.t, entry);
  }
}

export function findEntry(char) {
  return byChar.get(char) || null;
}

export function getDisplayChar(entry, script = 'simplified') {
  if (!entry) return '';
  return script === 'traditional' ? (entry.t || entry.s) : entry.s;
}

export function getVariantChar(entry, script = 'simplified') {
  if (!entry) return null;
  const variant = script === 'traditional' ? entry.s : entry.t;
  const current = getDisplayChar(entry, script);
  return variant && variant !== current ? variant : null;
}

export function isChineseChar(ch) {
  if (!ch) return false;
  const code = ch.codePointAt(0);
  return (code >= 0x4e00 && code <= 0x9fff) || (code >= 0x3400 && code <= 0x4dbf);
}

export function extractUniqueHanzi(text) {
  const seen = new Set();
  const out = [];
  for (const ch of text) {
    if (isChineseChar(ch) && !seen.has(ch)) {
      seen.add(ch);
      out.push(ch);
    }
  }
  return out;
}

export function searchDictionary(query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return [];

  // Normalize accents for pinyin/PT search
  const norm = (str) =>
    (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const nq = norm(q);
  const results = [];

  for (const entry of HANZI_DB) {
    let score = 0;
    if (entry.s === q || entry.t === q) score = 100;
    else if (entry.pNum === nq || norm(entry.p) === nq) score = 90;
    else if (entry.pNum.startsWith(nq) || norm(entry.p).startsWith(nq)) score = 70;
    else if (norm(entry.pt).includes(nq) || norm(entry.en).includes(nq)) score = 55;
    else if (entry.ex?.some((e) => e[0].includes(q) || e[1].includes(q) || norm(e[3]).includes(nq) || norm(e[4]).includes(nq))) {
      score = 40;
    }

    if (score > 0) results.push({ entry, score });
  }

  results.sort((a, b) => b.score - a.score || a.entry.hsk - b.entry.hsk);
  return results.slice(0, 20).map((r) => r.entry);
}
