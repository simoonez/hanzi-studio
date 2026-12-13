/* ==========================================================================
   Expanded Curated Mandarin Hanzi Database (HSK 1–6 — +140 Essential Hanzi)
   Merged seamlessly into HANZI_DB in dictionary.js
   ========================================================================== */

export const HANZI_DB_EXTRA = [
  // ── HSK 1 Complete Core Expansion ───────────────────────────────────────
  {
    s: '这', t: '這', p: 'zhè', pNum: 'zhe4', tone: 4, strokes: 7, hsk: 1, cat: 'abstract',
    rad: '辶', radPt: 'caminho', radEn: 'walk',
    pt: 'este, esta, isto', en: 'this',
    etymPt: 'Escrita (文) caminhando perto (辶): algo que está bem aqui, perto de você.',
    etymEn: 'Script (文) moving close (辶): something right here.',
    ex: [
      ['这个', '這個', 'zhège', 'este aqui', 'this one'],
      ['这里', '這裡', 'zhèlǐ', 'aqui', 'here'],
      ['这是我的书', '這是我的書', 'zhè shì wǒ de shū', 'este é meu livro', 'this is my book']
    ]
  },
  {
    s: '那', t: '那', p: 'nà', pNum: 'na4', tone: 4, strokes: 6, hsk: 1, cat: 'abstract',
    rad: '阝', radPt: 'cidade/colina', radEn: 'city',
    pt: 'aquele, aquela, então', en: 'that, then',
    etymPt: 'Aponta para um lugar mais distante (阝 = cidade ao longe).',
    etymEn: 'Points toward a distant place (阝 = distant city).',
    ex: [
      ['那个', '那個', 'nàge', 'aquele ali', 'that one'],
      ['那里', '那裡', 'nàlǐ', 'lá, ali', 'there']
    ]
  },
  {
    s: '哪', t: '哪', p: 'nǎ', pNum: 'na3', tone: 3, strokes: 9, hsk: 1, cat: 'abstract',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: 'qual, onde?', en: 'which, where?',
    etymPt: 'Boca (口) perguntando sobre "aquele" (那): qual deles?',
    etymEn: 'Mouth (口) asking about "that" (那): which one?',
    ex: [
      ['哪里？', '哪裡？', 'nǎlǐ?', 'onde? / imagina! (modéstia)', 'where? / not at all!'],
      ['哪国人？', '哪國人？', 'nǎ guó rén?', 'de qual país?', 'which nationality?']
    ]
  },
  {
    s: '谁', t: '誰', p: 'shéi', pNum: 'shei2', tone: 2, strokes: 10, hsk: 1, cat: 'people',
    rad: '讠', radPt: 'fala', radEn: 'speech',
    pt: 'quem?', en: 'who?',
    etymPt: 'Fala (讠) + pássaro (隹): perguntar quem está cantando ou falando.',
    etymEn: 'Speech (讠) + bird (隹): asking who is speaking.',
    ex: [
      ['他是谁？', '他是誰？', 'tā shì shéi?', 'quem é ele?', 'who is he?']
    ]
  },
  {
    s: '什', t: '什', p: 'shén', pNum: 'shen2', tone: 2, strokes: 4, hsk: 1, cat: 'abstract',
    rad: '亻', radPt: 'pessoa', radEn: 'person',
    pt: 'o quê (usado em 什么)', en: 'what (used in 什么)',
    etymPt: 'Pessoa (亻) + dez (十): usado junto de 么 para formar "o quê?".',
    etymEn: 'Person (亻) + ten (十): paired with 么 to ask "what?".',
    ex: [
      ['什么？', '什麼？', 'shénme?', 'o quê?', 'what?'],
      ['你叫什么名字？', '你叫什麼名字？', 'nǐ jiào shénme míngzi?', 'qual é o seu nome?', 'what is your name?']
    ]
  },
  {
    s: '么', t: '麼', p: 'me', pNum: 'me5', tone: 5, strokes: 3, hsk: 1, cat: 'abstract',
    rad: '丿', radPt: 'curva', radEn: 'slash',
    pt: '(sufixo interrogativo)', en: '(interrogative suffix)',
    etymPt: 'Forma palavras interrogativas essenciais como 什么 (o quê) e 怎么 (como).',
    etymEn: 'Forms key question words like 什么 (what) and 怎么 (how).',
    ex: [
      ['什么', '什麼', 'shénme', 'o quê', 'what'],
      ['怎么', '怎麼', 'zěnme', 'como', 'how'],
      ['那么', '那麼', 'nàme', 'tão, então', 'so, then']
    ]
  },
  {
    s: '吗', t: '嗎', p: 'ma', pNum: 'ma5', tone: 5, strokes: 6, hsk: 1, cat: 'greetings',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: '(partícula de pergunta sim/não)', en: '(yes/no question particle)',
    etymPt: 'Boca (口) + cavalo (马, pelo som): coloque no fim de qualquer frase para virar pergunta!',
    etymEn: 'Mouth (口) + horse (马, phonetic): add to the end of any statement to make it a yes/no question!',
    ex: [
      ['你好吗？', '你好嗎？', 'nǐ hǎo ma?', 'tudo bem com você?', 'how are you?'],
      ['你喜欢吗？', '你喜歡嗎？', 'nǐ xǐhuan ma?', 'você gosta?', 'do you like it?']
    ]
  },
  {
    s: '呢', t: '呢', p: 'ne', pNum: 'ne5', tone: 5, strokes: 8, hsk: 1, cat: 'greetings',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: 'e quanto a...? (partícula)', en: 'and what about...? (particle)',
    etymPt: 'Usada no final da frase para devolver a pergunta: "我很好，你呢？" (E você?).',
    etymEn: 'Bounces a question back naturally: "我很好，你呢？" (And you?).',
    ex: [
      ['你呢？', '你呢？', 'nǐ ne?', 'e você?', 'and you?'],
      ['我的手机呢？', '我的手機呢？', 'wǒ de shǒujī ne?', 'cadê meu celular?', 'where is my phone?']
    ]
  },
  {
    s: '很', t: '很', p: 'hěn', pNum: 'hen3', tone: 3, strokes: 9, hsk: 1, cat: 'abstract',
    rad: '彳', radPt: 'passo', radEn: 'step',
    pt: 'muito, bastante', en: 'very, quite',
    etymPt: 'Em mandarim, 很 liga sujeito + adjetivo naturalmente: "我很好" (eu estou bem).',
    etymEn: 'Naturally links subjects to adjectives in Mandarin: "我很好" (I am good).',
    ex: [
      ['很好', '很好', 'hěn hǎo', 'muito bom', 'very good'],
      ['很大', '很大', 'hěn dà', 'muito grande', 'very big'],
      ['很忙', '很忙', 'hěn máng', 'muito ocupado', 'very busy']
    ]
  },
  {
    s: '太', t: '太', p: 'tài', pNum: 'tai4', tone: 4, strokes: 4, hsk: 1, cat: 'abstract',
    rad: '大', radPt: 'grande', radEn: 'big',
    pt: 'demais, extremamente', en: 'too, extremely',
    etymPt: 'Grande (大) com um ponto extra embaixo: ainda maior que grande — demais!',
    etymEn: 'Big (大) with an extra dot: even beyond big — too much!',
    ex: [
      ['太好了！', '太好了！', 'tài hǎo le!', 'que maravilha!', 'awesome! / great!'],
      ['太贵了', '太貴了', 'tài guì le', 'caro demais', 'too expensive'],
      ['太阳', '太陽', 'tàiyáng', 'sol', 'the sun']
    ]
  },
  {
    s: '都', t: '都', p: 'dōu', pNum: 'dou1', tone: 1, strokes: 10, hsk: 1, cat: 'abstract',
    rad: '阝', radPt: 'cidade', radEn: 'city',
    pt: 'todos, ambos, tudo', en: 'all, both',
    etymPt: 'Todos os habitantes reunidos na capital (阝).',
    etymEn: 'All people gathered together in the capital city (阝).',
    ex: [
      ['我们都是朋友', '我們都是朋友', 'wǒmen dōu shì péngyou', 'somos todos amigos', 'we are all friends'],
      ['都很好', '都很好', 'dōu hěn hǎo', 'todos estão ótimos', 'all are great']
    ]
  },
  {
    s: '也', t: '也', p: 'yě', pNum: 'ye3', tone: 3, strokes: 3, hsk: 1, cat: 'abstract',
    rad: '乙', radPt: 'curva', radEn: 'hook',
    pt: 'também', en: 'also, too',
    etymPt: 'Vem sempre antes do verbo: "我也爱你" (eu também te amo).',
    etymEn: 'Always goes before the verb: "我也爱你" (I love you too).',
    ex: [
      ['我也喜欢', '我也喜歡', 'wǒ yě xǐhuan', 'eu também gosto', 'I like it too'],
      ['也许', '也許', 'yěxǔ', 'talvez', 'perhaps, maybe']
    ]
  },
  {
    s: '了', t: '了', p: 'le', pNum: 'le5', tone: 5, strokes: 2, hsk: 1, cat: 'abstract',
    rad: '乙', radPt: 'curva', radEn: 'hook',
    pt: '(marca ação concluída / mudança)', en: '(completed action / change marker)',
    etymPt: 'Parece um bebê embrulhado (子 sem braços) — indica que algo já aconteceu ou mudou!',
    etymEn: 'Looks like 子 without arms — marks completion or a new state!',
    ex: [
      ['下雨了', '下雨了', 'xiàyǔ le', 'começou a chover', 'it started raining'],
      ['我吃了', '我吃了', 'wǒ chī le', 'eu já comi', 'I already ate']
    ]
  },
  {
    s: '个', t: '個', p: 'gè', pNum: 'ge4', tone: 4, strokes: 3, hsk: 1, cat: 'numbers',
    rad: '人', radPt: 'pessoa', radEn: 'person',
    pt: '(classificador universal de unidade)', en: '(general measure word)',
    etymPt: 'Uma folha de bambu vista de cima: o classificador mais usado em chinês!',
    etymEn: 'A bamboo sprig: the most universal measure word in Mandarin!',
    ex: [
      ['一个人', '一個人', 'yí gè rén', 'uma pessoa / sozinho', 'one person / alone'],
      ['这个', '這個', 'zhège', 'este aqui', 'this one']
    ]
  },
  {
    s: '多', t: '多', p: 'duō', pNum: 'duo1', tone: 1, strokes: 6, hsk: 1, cat: 'numbers',
    rad: '夕', radPt: 'noite', radEn: 'evening',
    pt: 'muito, muitos, quanto?', en: 'many, much, how much?',
    etymPt: 'Duas noites (夕夕) empilhadas: muitas noites, abundância!',
    etymEn: 'Two evenings (夕夕) stacked: plenty, many!',
    ex: [
      ['很多', '很多', 'hěn duō', 'muitos', 'a lot, many'],
      ['多少钱？', '多少錢？', 'duōshao qián?', 'quanto custa?', 'how much money?'],
      ['多大？', '多大？', 'duō dà?', 'quantos anos? / que tamanho?', 'how old? / how big?']
    ]
  },
  {
    s: '少', t: '少', p: 'shǎo', pNum: 'shao3', tone: 3, strokes: 4, hsk: 1, cat: 'numbers',
    rad: '小', radPt: 'pequeno', radEn: 'small',
    pt: 'pouco, poucos, jovem', en: 'few, little, young',
    etymPt: 'Pequeno (小) com um corte diagonal embaixo: reduzido a pouco.',
    etymEn: 'Small (小) sliced underneath: few, little.',
    ex: [
      ['多少？', '多少？', 'duōshao?', 'quanto?', 'how much / how many?'],
      ['很少', '很少', 'hěn shǎo', 'muito pouco / raramente', 'very few / rarely']
    ]
  },
  {
    s: '百', t: '百', p: 'bǎi', pNum: 'bai3', tone: 3, strokes: 6, hsk: 2, cat: 'numbers',
    rad: '白', radPt: 'branco', radEn: 'white',
    pt: 'cem (100)', en: 'hundred (100)',
    etymPt: 'Um (一) acima de branco (白): uma centena!',
    etymEn: 'One (一) above white (白): one hundred!',
    ex: [
      ['一百', '一百', 'yìbǎi', 'cem', 'one hundred'],
      ['百分之百', '百分之百', 'bǎifēnzhībǎi', 'cem por cento', '100 percent']
    ]
  },
  {
    s: '千', t: '千', p: 'qiān', pNum: 'qian1', tone: 1, strokes: 3, hsk: 2, cat: 'numbers',
    rad: '十', radPt: 'dez', radEn: 'ten',
    pt: 'mil (1.000)', en: 'thousand (1,000)',
    etymPt: 'Um traço de pessoa sobre dez (十): mil!',
    etymEn: 'A stroke above ten (十): one thousand!',
    ex: [
      ['一千', '一千', 'yìqiān', 'mil', 'one thousand'],
      ['千万', '千萬', 'qiānwàn', 'de jeito nenhum / com certeza', 'by all means / must']
    ]
  },
  {
    s: '零', t: '零', p: 'líng', pNum: 'ling2', tone: 2, strokes: 13, hsk: 2, cat: 'numbers',
    rad: '雨', radPt: 'chuva', radEn: 'rain',
    pt: 'zero (0)', en: 'zero (0)',
    etymPt: 'Chuva (雨) + ordem (令): gotinhas esparsas até restar zero.',
    etymEn: 'Rain (雨) + phonetic 令: scattered drops down to zero.',
    ex: [
      ['零度', '零度', 'líng dù', 'zero grau', 'zero degrees'],
      ['零食', '零食', 'língshí', 'petisco, lanche', 'snacks']
    ]
  },
  {
    s: '上', t: '上', p: 'shàng', pNum: 'shang4', tone: 4, strokes: 3, hsk: 1, cat: 'actions',
    rad: '一', radPt: 'linha', radEn: 'one',
    pt: 'em cima, subir, ir (aula/trabalho)', en: 'up, on top, to attend',
    etymPt: 'Uma seta apontando acima da linha de base: para cima!',
    etymEn: 'A marker pointing above the horizon line: up!',
    ex: [
      ['上课', '上課', 'shàngkè', 'ter aula', 'attend class'],
      ['上班', '上班', 'shàngbān', 'ir trabalhar', 'go to work'],
      ['早上', '早上', 'zǎoshang', 'de manhã', 'morning']
    ]
  },
  {
    s: '下', t: '下', p: 'xià', pNum: 'xia4', tone: 4, strokes: 3, hsk: 1, cat: 'actions',
    rad: '一', radPt: 'linha', radEn: 'one',
    pt: 'embaixo, descer, próximo', en: 'down, below, next',
    etymPt: 'O oposto de 上: uma seta apontando abaixo da linha do teto!',
    etymEn: 'The opposite of 上: pointing below the top line!',
    ex: [
      ['下雨', '下雨', 'xiàyǔ', 'chover', 'to rain'],
      ['下午', '下午', 'xiàwǔ', 'à tarde', 'afternoon'],
      ['下周', '下週', 'xiàzhōu', 'semana que vem', 'next week']
    ]
  },
  {
    s: '里', t: '裡', p: 'lǐ', pNum: 'li3', tone: 3, strokes: 7, hsk: 1, cat: 'abstract',
    rad: '里', radPt: 'vila/dentro', radEn: 'village/inside',
    pt: 'dentro, interior, milha chinesa', en: 'inside, within, Chinese mile',
    etymPt: 'Campo (田) sobre terra (土): dentro da aldeia, interior.',
    etymEn: 'Field (田) over earth (土): inside the village.',
    ex: [
      ['这里', '這裡', 'zhèlǐ', 'aqui', 'here'],
      ['家里', '家裡', 'jiālǐ', 'dentro de casa', 'at home']
    ]
  },
  {
    s: '前', t: '前', p: 'qián', pNum: 'qian2', tone: 2, strokes: 9, hsk: 1, cat: 'time',
    rad: '刂', radPt: 'faca', radEn: 'knife',
    pt: 'frente, antes, passado', en: 'front, before, forward',
    etymPt: 'Originalmente um barco avançando para a frente.',
    etymEn: 'Originally a boat gliding forward.',
    ex: [
      ['前面', '前面', 'qiánmiàn', 'na frente', 'in front'],
      ['以前', '以前', 'yǐqián', 'antes, antigamente', 'before, previously']
    ]
  },
  {
    s: '后', t: '後', p: 'hòu', pNum: 'hou4', tone: 4, strokes: 6, hsk: 1, cat: 'time',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: 'atrás, depois, futuro', en: 'back, behind, after',
    etymPt: 'Indica o que vem atrás no espaço ou depois no tempo.',
    etymEn: 'Indicates behind in space or after in time.',
    ex: [
      ['后面', '後面', 'hòumiàn', 'atrás', 'behind'],
      ['以后', '以後', 'yǐhòu', 'depois, no futuro', 'after, later'],
      ['然后', '然後', 'ránhòu', 'e depois, então', 'and then']
    ]
  },
  {
    s: '左', t: '左', p: 'zuǒ', pNum: 'zuo3', tone: 3, strokes: 5, hsk: 2, cat: 'abstract',
    rad: '工', radPt: 'trabalho', radEn: 'work',
    pt: 'esquerda', en: 'left',
    etymPt: 'Mão segurando uma ferramenta de trabalho (工): a mão esquerda apoia!',
    etymEn: 'Hand holding a tool (工): left hand steadies the work!',
    ex: [
      ['左边', '左邊', 'zuǒbiān', 'lado esquerdo', 'left side'],
      ['左右', '左右', 'zuǒyòu', 'mais ou menos, aproximadamente', 'approximately']
    ]
  },
  {
    s: '右', t: '右', p: 'yòu', pNum: 'you4', tone: 4, strokes: 5, hsk: 2, cat: 'abstract',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: 'direita', en: 'right',
    etymPt: 'Mão levando comida à boca (口): a mão direita!',
    etymEn: 'Hand bringing food to the mouth (口): right hand!',
    ex: [
      ['右边', '右邊', 'yòubiān', 'lado direito', 'right side']
    ]
  },
  {
    s: '东', t: '東', p: 'dōng', pNum: 'dong1', tone: 1, strokes: 5, hsk: 1, cat: 'nature',
    rad: '一', radPt: 'um', radEn: 'one',
    pt: 'leste, oriente', en: 'east',
    etymPt: 'Na tradicional (東), o sol (日) nascendo atrás de uma árvore (木) — leste!',
    etymEn: 'Traditional (東) shows the sun (日) rising behind a tree (木) — east!',
    ex: [
      ['东西', '東西', 'dōngxi', 'coisa, objeto', 'thing, stuff'],
      ['东京', '東京', 'Dōngjīng', 'Tóquio', 'Tokyo']
    ]
  },
  {
    s: '西', t: '西', p: 'xī', pNum: 'xi1', tone: 1, strokes: 6, hsk: 1, cat: 'nature',
    rad: '西', radPt: 'oeste', radEn: 'west',
    pt: 'oeste, ocidente', en: 'west',
    etymPt: 'Um pássaro voltando ao ninho quando o sol se põe a oeste!',
    etymEn: 'A bird settling into its nest as the sun sets in the west!',
    ex: [
      ['巴西', '巴西', 'Bāxī', 'Brasil!', 'Brazil!'],
      ['西瓜', '西瓜', 'xīguā', 'melancia', 'watermelon'],
      ['东西', '東西', 'dōngxi', 'coisa', 'thing']
    ]
  },
  {
    s: '南', t: '南', p: 'nán', pNum: 'nan2', tone: 2, strokes: 9, hsk: 2, cat: 'nature',
    rad: '十', radPt: 'dez', radEn: 'ten',
    pt: 'sul', en: 'south',
    etymPt: 'Originalmente um sino pendurado ao sul de um templo.',
    etymEn: 'Originally a bronze bell hung at the southern gate.',
    ex: [
      ['南美', '南美', 'Nánměi', 'América do Sul', 'South America'],
      ['南方', '南方', 'nánfāng', 'região sul', 'the south']
    ]
  },
  {
    s: '北', t: '北', p: 'běi', pNum: 'bei3', tone: 3, strokes: 5, hsk: 1, cat: 'nature',
    rad: '匕', radPt: 'colher', radEn: 'spoon',
    pt: 'norte', en: 'north',
    etymPt: 'Duas pessoas de costas uma para a outra se protegendo do vento frio do norte!',
    etymEn: 'Two people standing back-to-back against the chilly north wind!',
    ex: [
      ['北京', '北京', 'Běijīng', 'Pequim', 'Beijing'],
      ['北方', '北方', 'běifāng', 'região norte', 'the north']
    ]
  },
  {
    s: '京', t: '京', p: 'jīng', pNum: 'jing1', tone: 1, strokes: 8, hsk: 1, cat: 'culture',
    rad: '亠', radPt: 'topo', radEn: 'lid',
    pt: 'capital', en: 'capital city',
    etymPt: 'Uma torre imperial alta no centro da capital.',
    etymEn: 'A grand imperial tower in the capital.',
    ex: [
      ['北京', '北京', 'Běijīng', 'Pequim (Capital do Norte)', 'Beijing'],
      ['南京', '南京', 'Nánjīng', 'Nanquim (Capital do Sul)', 'Nanjing']
    ]
  },

  // ── HSK 1–2: Everyday Actions, Feelings & Communication ─────────────────
  {
    s: '叫', t: '叫', p: 'jiào', pNum: 'jiao4', tone: 4, strokes: 5, hsk: 1, cat: 'actions',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: 'chamar, chamar-se, pedir', en: 'to call, to be named',
    etymPt: 'Boca (口) gritando ou chamando alguém pelo nome!',
    etymEn: 'Mouth (口) calling out someone’s name!',
    ex: [
      ['我叫……', '我叫……', 'wǒ jiào...', 'meu nome é...', 'my name is...']
    ]
  },
  {
    s: '名', t: '名', p: 'míng', pNum: 'ming2', tone: 2, strokes: 6, hsk: 1, cat: 'people',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: 'nome, fama', en: 'name, famous',
    etymPt: 'Noite (夕) + boca (口): no escuro, você usa a boca para dizer seu nome!',
    etymEn: 'Evening (夕) + mouth (口): in the dark, you speak your name so people know who you are!',
    ex: [
      ['名字', '名字', 'míngzi', 'nome', 'name'],
      ['有名', '有名', 'yǒumíng', 'famoso', 'famous']
    ]
  },
  {
    s: '喜', t: '喜', p: 'xǐ', pNum: 'xi3', tone: 3, strokes: 12, hsk: 1, cat: 'abstract',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: 'gostar, alegria, celebração', en: 'happiness, to like',
    etymPt: 'Tambor festivo acima de uma boca sorrindo (口): alegria pura (囍 = dupla felicidade!).',
    etymEn: 'A festive drum over a smiling mouth (口): pure joy (囍 = double happiness!).',
    ex: [
      ['喜欢', '喜歡', 'xǐhuan', 'gostar de', 'to like'],
      ['恭喜', '恭喜', 'gōngxǐ', 'parabéns!', 'congratulations!']
    ]
  },
  {
    s: '欢', t: '歡', p: 'huān', pNum: 'huan1', tone: 1, strokes: 6, hsk: 1, cat: 'greetings',
    rad: '欠', radPt: 'soprar', radEn: 'yawn/exhale',
    pt: 'alegre, acolher', en: 'joyous, welcome',
    etymPt: 'Mão aberta (又) + voz alegre (欠): receber de braços abertos!',
    etymEn: 'Open hand (又) + cheerful voice (欠): welcoming warmly!',
    ex: [
      ['欢迎', '歡迎', 'huānyíng', 'bem-vindo!', 'welcome!'],
      ['喜欢', '喜歡', 'xǐhuan', 'gostar', 'to like']
    ]
  },
  {
    s: '买', t: '買', p: 'mǎi', pNum: 'mai3', tone: 3, strokes: 6, hsk: 1, cat: 'actions',
    rad: '乙', radPt: 'curva', radEn: 'hook',
    pt: 'comprar', en: 'to buy',
    etymPt: 'Compare 买 (mǎi = comprar) e 卖 (mài = vender): vender tem um 十 (dinheiro extra) em cima!',
    etymEn: 'Compare 买 (buy) vs 卖 (sell): sell has an extra 十 on top (extra profit)!',
    ex: [
      ['买东西', '買東西', 'mǎi dōngxi', 'fazer compras', 'go shopping'],
      ['买咖啡', '買咖啡', 'mǎi kāfēi', 'comprar café', 'buy coffee']
    ]
  },
  {
    s: '卖', t: '賣', p: 'mài', pNum: 'mai4', tone: 4, strokes: 8, hsk: 2, cat: 'actions',
    rad: '十', radPt: 'dez', radEn: 'ten',
    pt: 'vender', en: 'to sell',
    etymPt: 'Igual a comprar (买), mas com um 十 no topo: colocar mercadoria à venda!',
    etymEn: 'Just like buy (买) with 十 on top: putting goods out to sell!',
    ex: [
      ['外卖', '外賣', 'wàimài', 'delivery / comida para entrega', 'food delivery']
    ]
  },
  {
    s: '开', t: '開', p: 'kāi', pNum: 'kai1', tone: 1, strokes: 4, hsk: 1, cat: 'actions',
    rad: '廾', radPt: 'duas mãos', radEn: 'two hands',
    pt: 'abrir, ligar, dirigir, começar', en: 'to open, turn on, drive, start',
    etymPt: 'Duas mãos abrindo o ferrolho de uma porta!',
    etymEn: 'Two hands unbolting and opening a door!',
    ex: [
      ['开心', '開心', 'kāixīn', 'feliz (lit. coração aberto)', 'happy (open heart)'],
      ['开始', '開始', 'kāishǐ', 'começar', 'to begin'],
      ['开车', '開車', 'kāichē', 'dirigir', 'to drive']
    ]
  },
  {
    s: '关', t: '關', p: 'guān', pNum: 'guan1', tone: 1, strokes: 6, hsk: 2, cat: 'actions',
    rad: '八', radPt: 'oito', radEn: 'eight',
    pt: 'fechar, desligar, relação', en: 'to close, turn off, relation',
    etymPt: 'Passar a tranca fechando a porta — oposto de 开 (abrir)!',
    etymEn: 'Latching the bolt shut — opposite of 开 (open)!',
    ex: [
      ['没关系', '沒關係', 'méi guānxi', 'sem problema / não tem importância', 'no problem / it’s okay'],
      ['关门', '關門', 'guānmén', 'fechar a porta', 'close the door']
    ]
  },
  {
    s: '坐', t: '坐', p: 'zuò', pNum: 'zuo4', tone: 4, strokes: 7, hsk: 1, cat: 'actions',
    rad: '土', radPt: 'terra', radEn: 'earth',
    pt: 'sentar-se, pegar (transporte)', en: 'to sit, to take (transport)',
    etymPt: 'Duas pessoas (人人) sentadas descansando sobre a terra (土)!',
    etymEn: 'Two people (人人) sitting on the ground (土)!',
    ex: [
      ['请坐', '請坐', 'qǐng zuò', 'por favor, sente-se', 'please sit down'],
      ['坐飞机', '坐飛機', 'zuò fēijī', 'viajar de avião', 'take a plane']
    ]
  },
  {
    s: '住', t: '住', p: 'zhù', pNum: 'zhu4', tone: 4, strokes: 7, hsk: 1, cat: 'actions',
    rad: '亻', radPt: 'pessoa', radEn: 'person',
    pt: 'morar, hospedar-se, ficar', en: 'to live, to stay',
    etymPt: 'Pessoa (亻) + dono/lâmpada (主): onde alguém acende sua luz e mora.',
    etymEn: 'Person (亻) + host/lamp (主): where a person resides.',
    ex: [
      ['你住在哪里？', '你住在哪裡？', 'nǐ zhù zài nǎlǐ?', 'onde você mora?', 'where do you live?']
    ]
  },
  {
    s: '回', t: '回', p: 'huí', pNum: 'hui2', tone: 2, strokes: 6, hsk: 1, cat: 'actions',
    rad: '囗', radPt: 'cercado', radEn: 'enclosure',
    pt: 'voltar, responder, vez', en: 'to return, to reply',
    etymPt: 'Um quadrado dentro de outro — uma espiral que dá a volta e retorna!',
    etymEn: 'A box inside a box — a whirlpool turning back to where it started!',
    ex: [
      ['回家', '回家', 'huíjiā', 'voltar para casa', 'go home'],
      ['回答', '回答', 'huídá', 'responder', 'to answer']
    ]
  },
  {
    s: '出', t: '出', p: 'chū', pNum: 'chu1', tone: 1, strokes: 5, hsk: 2, cat: 'actions',
    rad: '凵', radPt: 'recipiente', radEn: 'container',
    pt: 'sair, surgir, produzir', en: 'to go out, exit, produce',
    etymPt: 'Duas montanhas ou um pé saindo de uma caverna: ir para fora!',
    etymEn: 'A sprout or foot stepping out of an enclosure: exit!',
    ex: [
      ['出去', '出去', 'chūqù', 'sair', 'go out'],
      ['出发', '出發', 'chūfā', 'partir (viagem)', 'depart']
    ]
  },
  {
    s: '进', t: '進', p: 'jìn', pNum: 'jin4', tone: 4, strokes: 7, hsk: 2, cat: 'actions',
    rad: '辶', radPt: 'caminho', radEn: 'walk',
    pt: 'entrar, avançar, progredir', en: 'to enter, to advance',
    etymPt: 'Caminho (辶) + poço/meta (井): dar passos para dentro e progredir!',
    etymEn: 'Road (辶) + forward (井): stepping inside and making progress!',
    ex: [
      ['请进', '請進', 'qǐng jìn', 'por favor, entre', 'please come in'],
      ['进步', '進步', 'jìnbù', 'progresso, evoluir', 'progress, improve']
    ]
  },
  {
    s: '给', t: '給', p: 'gěi', pNum: 'gei3', tone: 3, strokes: 9, hsk: 2, cat: 'actions',
    rad: '纟', radPt: 'seda', radEn: 'silk',
    pt: 'dar, entregar, para', en: 'to give, for',
    etymPt: 'Seda (纟) + unir (合): presentear alguém com seda.',
    etymEn: 'Silk (纟) + join (合): offering a gift of silk.',
    ex: [
      ['给你', '給你', 'gěi nǐ', 'para você / toma aqui', 'here you go / for you'],
      ['给我一杯茶', '給我一杯茶', 'gěi wǒ yì bēi chá', 'me dê uma xícara de chá', 'give me a cup of tea']
    ]
  },
  {
    s: '帮', t: '幫', p: 'bāng', pNum: 'bang1', tone: 1, strokes: 9, hsk: 2, cat: 'actions',
    rad: '巾', radPt: 'pano', radEn: 'cloth',
    pt: 'ajudar, auxiliar', en: 'to help, to assist',
    etymPt: 'Apoiar e estender a mão a alguém.',
    etymEn: 'Supporting and lending a hand to someone.',
    ex: [
      ['帮忙', '幫忙', 'bāngmáng', 'ajudar, dar uma força', 'to help out'],
      ['帮助', '幫助', 'bāngzhù', 'ajuda, ajudar', 'help, assistance']
    ]
  },
  {
    s: '等', t: '等', p: 'děng', pNum: 'deng3', tone: 3, strokes: 12, hsk: 2, cat: 'actions',
    rad: '竹', radPt: 'bambu', radEn: 'bamboo',
    pt: 'esperar, aguardar, etc.', en: 'to wait, class, etc.',
    etymPt: 'Bambu (⺮) + templo (寺): aguardar pacientemente em ordem.',
    etymEn: 'Bamboo (⺮) + temple (寺): waiting patiently in order.',
    ex: [
      ['等一下', '等一下', 'děng yíxià', 'espere um minutinho!', 'wait a moment!']
    ]
  },
  {
    s: '找', t: '找', p: 'zhǎo', pNum: 'zhao3', tone: 3, strokes: 7, hsk: 2, cat: 'actions',
    rad: '扌', radPt: 'mão', radEn: 'hand',
    pt: 'procurar, encontrar, dar troco', en: 'to look for, find, give change',
    etymPt: 'Mão (扌) + lança (戈): procurar atentamente com as mãos.',
    etymEn: 'Hand (扌) + halberd (戈): searching carefully.',
    ex: [
      ['找到', '找到', 'zhǎodào', 'encontrar (com sucesso)', 'to find'],
      ['找钱', '找錢', 'zhǎoqián', 'dar troco', 'give change']
    ]
  },
  {
    s: '觉', t: '覺', p: 'jué', pNum: 'jue2', tone: 2, strokes: 9, hsk: 2, cat: 'actions',
    rad: '见', radPt: 'ver', radEn: 'see',
    pt: 'sentir, achar (também jiào: dormir)', en: 'to feel, think (also jiào: sleep)',
    etymPt: 'Estudar/sentir + ver (见): perceber, ter uma sensação.',
    etymEn: 'Sensing + seeing (见): perceiving or feeling.',
    ex: [
      ['觉得', '覺得', 'juéde', 'achar, sentir que', 'to feel / think that'],
      ['睡觉', '睡覺', 'shuìjiào', 'dormir', 'to sleep']
    ]
  },
  {
    s: '睡', t: '睡', p: 'shuì', pNum: 'shui4', tone: 4, strokes: 13, hsk: 1, cat: 'actions',
    rad: '目', radPt: 'olho', radEn: 'eye',
    pt: 'dormir', en: 'to sleep',
    etymPt: 'Olho (目) + pálpebras caindo (垂): fechar os olhos e dormir!',
    etymEn: 'Eye (目) + drooping (垂): eyelids closing into sleep!',
    ex: [
      ['睡觉', '睡覺', 'shuìjiào', 'dormir', 'to go to sleep'],
      ['睡得好', '睡得好', 'shuì de hǎo', 'dormir bem', 'sleep well']
    ]
  },
  {
    s: '工', t: '工', p: 'gōng', pNum: 'gong1', tone: 1, strokes: 3, hsk: 1, cat: 'actions',
    rad: '工', radPt: 'trabalho', radEn: 'work',
    pt: 'trabalho, obra, ofício', en: 'work, craft, labor',
    etymPt: 'Uma viga em I ou esquadro de carpinteiro: ferramenta de trabalho!',
    etymEn: 'A carpenter’s square or I-beam: symbol of craft and work!',
    ex: [
      ['工作', '工作', 'gōngzuò', 'trabalho, trabalhar', 'job, to work'],
      ['工人', '工人', 'gōngrén', 'trabalhador', 'worker']
    ]
  },
  {
    s: '作', t: '作', p: 'zuò', pNum: 'zuo4', tone: 4, strokes: 7, hsk: 1, cat: 'actions',
    rad: '亻', radPt: 'pessoa', radEn: 'person',
    pt: 'fazer, criar, obra', en: 'to do, work, creation',
    etymPt: 'Pessoa (亻) + 乍: alguém criando uma obra ou tarefa.',
    etymEn: 'Person (亻) + 乍: a person crafting or doing work.',
    ex: [
      ['工作', '工作', 'gōngzuò', 'trabalho', 'work'],
      ['作业', '作業', 'zuòyè', 'lição de casa', 'homework']
    ]
  },

  // ── HSK 1–2: Time, Weather & Daily Life ─────────────────────────────────
  {
    s: '昨', t: '昨', p: 'zuó', pNum: 'zuo2', tone: 2, strokes: 9, hsk: 1, cat: 'time',
    rad: '日', radPt: 'sol', radEn: 'sun',
    pt: 'ontem', en: 'yesterday',
    etymPt: 'Sol (日) + 乍: o dia que acabou de passar — ontem.',
    etymEn: 'Sun (日) + 乍: the day that just passed — yesterday.',
    ex: [
      ['昨天', '昨天', 'zuótiān', 'ontem', 'yesterday'],
      ['昨晚', '昨晚', 'zuówǎn', 'ontem à noite', 'last night']
    ]
  },
  {
    s: '点', t: '點', p: 'diǎn', pNum: 'dian3', tone: 3, strokes: 9, hsk: 1, cat: 'time',
    rad: '灬', radPt: 'fogo/pontos', radEn: 'fire/dots',
    pt: 'hora (relógio), ponto, pedir comida, um pouco', en: 'o’clock, dot, order food, a bit',
    etymPt: 'Os 4 pontinhos (灬) na base representam pequenas gotas ou horas no relógio.',
    etymEn: 'Four little dots (灬) at the bottom — dots, o’clock, or ordering items.',
    ex: [
      ['几点了？', '幾點了？', 'jǐ diǎn le?', 'que horas são?', 'what time is it?'],
      ['一点儿', '一點兒', 'yìdiǎnr', 'um pouquinho', 'a little bit'],
      ['点菜', '點菜', 'diǎncài', 'pedir pratos no restaurante', 'order dishes']
    ]
  },
  {
    s: '分', t: '分', p: 'fēn', pNum: 'fen1', tone: 1, strokes: 4, hsk: 1, cat: 'time',
    rad: '刀', radPt: 'faca', radEn: 'knife',
    pt: 'minuto, dividir, nota/ponto', en: 'minute, divide, score',
    etymPt: 'Separar em dois (八) usando uma faca (刀): dividir o tempo em minutos!',
    etymEn: 'Splitting apart (八) with a knife (刀): dividing hours into minutes!',
    ex: [
      ['分钟', '分鐘', 'fēnzhōng', 'minuto', 'minute'],
      ['分享', '分享', 'fēnxiǎng', 'compartilhar', 'to share']
    ]
  },
  {
    s: '气', t: '氣', p: 'qì', pNum: 'qi4', tone: 4, strokes: 4, hsk: 1, cat: 'nature',
    rad: '气', radPt: 'ar/energia', radEn: 'air/steam',
    pt: 'ar, clima, energia vital (Qi)', en: 'air, weather, vital energy (Qi)',
    etymPt: 'Três correntes de vapor subindo no ar — na tradicional (氣) tem arroz (米) cozinhando!',
    etymEn: 'Rising streams of vapor — traditional (氣) shows steam rising from cooking rice (米)!',
    ex: [
      ['天气', '天氣', 'tiānqì', 'clima', 'weather'],
      ['不客气', '不客氣', 'bú kèqi', 'de nada', 'you are welcome'],
      ['生气', '生氣', 'shēngqì', 'ficar bravo', 'angry']
    ]
  },
  {
    s: '冷', t: '冷', p: 'lěng', pNum: 'leng3', tone: 3, strokes: 7, hsk: 1, cat: 'nature',
    rad: '冫', radPt: 'gelo', radEn: 'ice',
    pt: 'frio', en: 'cold',
    etymPt: 'Duas gotas de gelo (冫) + 令: sensação gelada!',
    etymEn: 'Ice radical (冫) + phonetic 令: cold!',
    ex: [
      ['很冷', '很冷', 'hěn lěng', 'muito frio', 'very cold'],
      ['冰冷', '冰冷', 'bīnglěng', 'gelado', 'ice-cold']
    ]
  },
  {
    s: '热', t: '熱', p: 'rè', pNum: 're4', tone: 4, strokes: 10, hsk: 1, cat: 'nature',
    rad: '灬', radPt: 'fogo', radEn: 'fire',
    pt: 'quente, calor, animado', en: 'hot, warm, lively',
    etymPt: 'Fogo ardendo embaixo (灬): calor!',
    etymEn: 'Flames (灬) burning underneath: heat!',
    ex: [
      ['很热', '很熱', 'hěn rè', 'muito quente', 'very hot'],
      ['热茶', '熱茶', 'rèchá', 'chá quente', 'hot tea'],
      ['热闹', '熱鬧', 'rènao', 'animado, movimentado', 'lively, bustling']
    ]
  },

  // ── HSK 1–3: Food, Drinks & Restaurant Essentials ───────────────────────
  {
    s: '米', t: '米', p: 'mǐ', pNum: 'mi3', tone: 3, strokes: 6, hsk: 1, cat: 'food',
    rad: '米', radPt: 'arroz', radEn: 'rice',
    pt: 'arroz cru, metro', en: 'uncooked rice, meter',
    etymPt: 'Um talo de arroz com grãos espalhados para os quatro cantos — origem da grade 米字格!',
    etymEn: 'A rice stalk bursting with grains in all directions — namesake of the 米字格 calligraphy grid!',
    ex: [
      ['米饭', '米飯', 'mǐfàn', 'arroz cozido', 'steamed rice'],
      ['米字格', '米字格', 'mǐzìgé', 'grade caligráfica estrela', 'star calligraphy grid']
    ]
  },
  {
    s: '面', t: '麵', p: 'miàn', pNum: 'mian4', tone: 4, strokes: 9, hsk: 2, cat: 'food',
    rad: '面', radPt: 'rosto/massa', radEn: 'face/noodle',
    pt: 'macarrão, farinha, rosto, lado', en: 'noodles, flour, face, side',
    etymPt: 'Um rosto emoldurado (面) — na simplificada também representa massa/macarrão (麵).',
    etymEn: 'A framed face — in simplified also represents noodles/flour (麵).',
    ex: [
      ['面条', '麵條', 'miàntiáo', 'macarrão (lamen)', 'noodles'],
      ['面包', '麵包', 'miànbāo', 'pão', 'bread'],
      ['见面', '見面', 'jiànmiàn', 'encontrar-se pessoalmente', 'to meet in person']
    ]
  },
  {
    s: '菜', t: '菜', p: 'cài', pNum: 'cai4', tone: 4, strokes: 11, hsk: 1, cat: 'food',
    rad: '艹', radPt: 'planta', radEn: 'plant',
    pt: 'legume, prato (culinária)', en: 'vegetable, dish/cuisine',
    etymPt: 'Planta (艹) + colher (采): vegetais frescos colhidos para preparar um prato!',
    etymEn: 'Plant (艹) + pick (采): freshly picked vegetables cooked into a dish!',
    ex: [
      ['中国菜', '中國菜', 'Zhōngguócài', 'comida chinesa', 'Chinese food'],
      ['菜单', '菜單', 'càidān', 'cardápio', 'menu']
    ]
  },
  {
    s: '果', t: '果', p: 'guǒ', pNum: 'guo3', tone: 3, strokes: 8, hsk: 1, cat: 'food',
    rad: '木', radPt: 'árvore', radEn: 'tree',
    pt: 'fruta, resultado', en: 'fruit, result',
    etymPt: 'Uma fruta redonda (田) crescendo no topo de uma árvore (木)!',
    etymEn: 'A plump fruit (田) growing on top of a tree (木)!',
    ex: [
      ['水果', '水果', 'shuǐguǒ', 'fruta', 'fruit'],
      ['苹果', '蘋果', 'píngguǒ', 'maçã', 'apple'],
      ['如果', '如果', 'rúguǒ', 'se (condicional)', 'if']
    ]
  },
  {
    s: '杯', t: '杯', p: 'bēi', pNum: 'bei1', tone: 1, strokes: 8, hsk: 1, cat: 'food',
    rad: '木', radPt: 'madeira', radEn: 'wood',
    pt: 'copo, xícara, taça', en: 'cup, glass, mug',
    etymPt: 'Madeira (木) + 不 (som): antigamente copos eram esculpidos em madeira.',
    etymEn: 'Wood (木) + phonetic 不: ancient cups were carved from wood.',
    ex: [
      ['杯子', '杯子', 'bēizi', 'copo, xícara', 'cup, glass'],
      ['干杯！', '乾杯！', 'gānbēi!', 'saúde! (tim-tim!)', 'cheers!']
    ]
  },
  {
    s: '奶', t: '奶', p: 'nǎi', pNum: 'nai3', tone: 3, strokes: 5, hsk: 2, cat: 'food',
    rad: '女', radPt: 'mulher', radEn: 'woman',
    pt: 'leite, avó', en: 'milk, grandmother',
    etymPt: 'Mulher (女) + 乃: leite nutritivo e carinho materno.',
    etymEn: 'Woman (女) + 乃: nourishing milk.',
    ex: [
      ['牛奶', '牛奶', 'niúnǎi', 'leite de vaca', 'milk'],
      ['奶茶', '奶茶', 'nǎichá', 'bubble tea / chá com leite', 'milk tea'],
      ['奶奶', '奶奶', 'nǎinai', 'vovó (paterna)', 'grandma']
    ]
  },
  {
    s: '牛', t: '牛', p: 'niú', pNum: 'niu2', tone: 2, strokes: 4, hsk: 2, cat: 'food',
    rad: '牛', radPt: 'boi/vaca', radEn: 'ox/cow',
    pt: 'boi, vaca, incrível (gíria!)', en: 'cow, ox, awesome (slang!)',
    etymPt: 'Cabeça de boi vista de frente com chifres apontando para cima!',
    etymEn: 'Head of an ox seen from the front with horns pointing up!',
    ex: [
      ['牛肉', '牛肉', 'niúròu', 'carne bovina', 'beef'],
      ['牛奶', '牛奶', 'niúnǎi', 'leite', 'milk']
    ]
  },
  {
    s: '肉', t: '肉', p: 'ròu', pNum: 'rou4', tone: 4, strokes: 6, hsk: 2, cat: 'food',
    rad: '肉', radPt: 'carne', radEn: 'meat',
    pt: 'carne', en: 'meat',
    etymPt: 'Fatia de carne pendurada com duas marcas internas.',
    etymEn: 'A cut of meat with two marbling lines inside.',
    ex: [
      ['牛肉面', '牛肉麵', 'niúròumiàn', 'macarrão com carne', 'beef noodle soup'],
      ['鸡肉', '雞肉', 'jīròu', 'frango', 'chicken']
    ]
  },
  {
    s: '蛋', t: '蛋', p: 'dàn', pNum: 'dan4', tone: 4, strokes: 11, hsk: 2, cat: 'food',
    rad: '虫', radPt: 'criatura', radEn: 'insect/creature',
    pt: 'ovo', en: 'egg',
    etymPt: 'Usado em ovos e bolos deliciosos (蛋糕)!',
    etymEn: 'Used for eggs and delicious cakes (蛋糕)!',
    ex: [
      ['鸡蛋', '雞蛋', 'jīdàn', 'ovo de galinha', 'chicken egg'],
      ['蛋糕', '蛋糕', 'dàngāo', 'bolo', 'cake']
    ]
  },
  {
    s: '糖', t: '糖', p: 'táng', pNum: 'tang2', tone: 2, strokes: 16, hsk: 3, cat: 'food',
    rad: '米', radPt: 'arroz/grão', radEn: 'rice/grain',
    pt: 'açúcar, bala, doce', en: 'sugar, candy',
    etymPt: 'Arroz/grão (米) + 唐: açúcar e doces tradicionais.',
    etymEn: 'Rice/grain (米) + 唐: sugar and sweets.',
    ex: [
      ['少糖', '少糖', 'shǎo táng', 'pouco açúcar (ótimo para pedir bubble tea!)', 'less sugar'],
      ['糖果', '糖果', 'tángguǒ', 'balas, doces', 'candy']
    ]
  },
  {
    s: '辣', t: '辣', p: 'là', pNum: 'la4', tone: 4, strokes: 14, hsk: 3, cat: 'food',
    rad: '辛', radPt: 'picante', radEn: 'spicy/bitter',
    pt: 'apimentado, picante', en: 'spicy, hot',
    etymPt: 'Radical picante (辛) + 束: pimenta forte de Sichuan!',
    etymEn: 'Pungent radical (辛) + 束: spicy Sichuan chili heat!',
    ex: [
      ['不辣', '不辣', 'bú là', 'sem pimenta', 'not spicy'],
      ['微辣', '微辣', 'wēilà', 'levemente apimentado', 'mildly spicy']
    ]
  },

  // ── HSK 2–3: People, Family, School & Professions ───────────────────────
  {
    s: '男', t: '男', p: 'nán', pNum: 'nan2', tone: 2, strokes: 7, hsk: 2, cat: 'people',
    rad: '田', radPt: 'campo', radEn: 'field',
    pt: 'homem, masculino', en: 'man, male',
    etymPt: 'Campo (田) + força (力): quem trabalhava com força no campo antigamente.',
    etymEn: 'Field (田) + strength (力): working with strength in the fields.',
    ex: [
      ['男人', '男人', 'nánrén', 'homem', 'man'],
      ['男朋友', '男朋友', 'nánpéngyou', 'namorado', 'boyfriend']
    ]
  },
  {
    s: '女', t: '女', p: 'nǚ', pNum: 'nv3', tone: 3, strokes: 3, hsk: 2, cat: 'people',
    rad: '女', radPt: 'mulher', radEn: 'woman',
    pt: 'mulher, feminino', en: 'woman, female',
    etymPt: 'Silhueta graciosa de uma mulher ajoelhada com os braços cruzados.',
    etymEn: 'Graceful silhouette of a kneeling woman.',
    ex: [
      ['女人', '女人', 'nǚrén', 'mulher', 'woman'],
      ['女朋友', '女朋友', 'nǚpéngyou', 'namorada', 'girlfriend'],
      ['女儿', '女兒', 'nǚ’ér', 'filha', 'daughter']
    ]
  },
  {
    s: '子', t: '子', p: 'zǐ', pNum: 'zi3', tone: 3, strokes: 3, hsk: 1, cat: 'people',
    rad: '子', radPt: 'criança', radEn: 'child',
    pt: 'criança, filho (também sufixo de substantivo)', en: 'child, son (also noun suffix)',
    etymPt: 'Um bebê com cabecinha e bracinhos abertos!',
    etymEn: 'A little baby with outstretched arms!',
    ex: [
      ['孩子', '孩子', 'háizi', 'criança', 'child'],
      ['儿子', '兒子', 'érzi', 'filho', 'son'],
      ['桌子', '桌子', 'zhuōzi', 'mesa', 'table']
    ]
  },
  {
    s: '哥', t: '哥', p: 'gē', pNum: 'ge1', tone: 1, strokes: 10, hsk: 2, cat: 'people',
    rad: '口', radPt: 'boca', radEn: 'mouth',
    pt: 'irmão mais velho', en: 'older brother',
    etymPt: 'Dois 可 empilhados — originalmente significava cantar, depois virou irmão mais velho.',
    etymEn: 'Two 可 stacked — originally singing, now older brother.',
    ex: [
      ['哥哥', '哥哥', 'gēge', 'irmão mais velho', 'older brother']
    ]
  },
  {
    s: '姐', t: '姐', p: 'jiě', pNum: 'jie3', tone: 3, strokes: 8, hsk: 2, cat: 'people',
    rad: '女', radPt: 'mulher', radEn: 'woman',
    pt: 'irmã mais velha', en: 'older sister',
    etymPt: 'Mulher (女) + 且: irmã mais velha querida.',
    etymEn: 'Woman (女) + 且: older sister.',
    ex: [
      ['姐姐', '姐姐', 'jiějie', 'irmã mais velha', 'older sister'],
      ['小姐', '小姐', 'xiǎojiě', 'senhorita', 'Miss']
    ]
  },
  {
    s: '弟', t: '弟', p: 'dì', pNum: 'di4', tone: 4, strokes: 7, hsk: 2, cat: 'people',
    rad: '弓', radPt: 'arco', radEn: 'bow',
    pt: 'irmão mais novo', en: 'younger brother',
    etymPt: 'Fios enrolados em ordem sequencial — quem veio depois na família.',
    etymEn: 'Wound cords in sequence — the younger brother.',
    ex: [
      ['弟弟', '弟弟', 'dìdi', 'irmão mais novo', 'younger brother']
    ]
  },
  {
    s: '妹', t: '妹', p: 'mèi', pNum: 'mei4', tone: 4, strokes: 8, hsk: 2, cat: 'people',
    rad: '女', radPt: 'mulher', radEn: 'woman',
    pt: 'irmã mais nova', en: 'younger sister',
    etymPt: 'Mulher (女) + ainda jovem (未): irmã mais nova!',
    etymEn: 'Woman (女) + not yet grown (未): younger sister!',
    ex: [
      ['妹妹', '妹妹', 'mèimei', 'irmã mais nova', 'younger sister']
    ]
  },
  {
    s: '生', t: '生', p: 'shēng', pNum: 'sheng1', tone: 1, strokes: 5, hsk: 1, cat: 'nature',
    rad: '生', radPt: 'vida/nascer', radEn: 'life/birth',
    pt: 'nascer, vida, crescer, estudante', en: 'to be born, life, grow',
    etymPt: 'Uma plantinha brotando para fora do solo (土): nascimento e vida!',
    etymEn: 'A fresh sprout emerging from the earth (土): birth and life!',
    ex: [
      ['学生', '學生', 'xuésheng', 'estudante', 'student'],
      ['生日', '生日', 'shēngrì', 'aniversário', 'birthday'],
      ['生活', '生活', 'shēnghuó', 'vida cotidiana', 'daily life'],
      ['医生', '醫生', 'yīshēng', 'médico', 'doctor']
    ]
  },
  {
    s: '医', t: '醫', p: 'yī', pNum: 'yi1', tone: 1, strokes: 7, hsk: 1, cat: 'people',
    rad: '匚', radPt: 'caixa', radEn: 'box',
    pt: 'medicina, médico, curar', en: 'medicine, doctor, heal',
    etymPt: 'Uma caixa de primeiros socorros (匚) guardando uma flecha retirada (矢)!',
    etymEn: 'A medical kit (匚) holding an extracted arrow (矢)!',
    ex: [
      ['医生', '醫生', 'yīshēng', 'médico(a)', 'doctor'],
      ['医院', '醫院', 'yīyuàn', 'hospital', 'hospital']
    ]
  },
  {
    s: '校', t: '校', p: 'xiào', pNum: 'xiao4', tone: 4, strokes: 10, hsk: 1, cat: 'culture',
    rad: '木', radPt: 'madeira', radEn: 'wood',
    pt: 'escola, campus', en: 'school, campus',
    etymPt: 'Madeira (木) + cruzar (交): antigas salas de estudo construídas em madeira.',
    etymEn: 'Wood (木) + exchange (交): place of learning and exchange.',
    ex: [
      ['学校', '學校', 'xuéxiào', 'escola', 'school'],
      ['校园', '校園', 'xiàoyuán', 'campus escolar', 'campus']
    ]
  },
  {
    s: '语', t: '語', p: 'yǔ', pNum: 'yu3', tone: 3, strokes: 9, hsk: 1, cat: 'culture',
    rad: '讠', radPt: 'fala', radEn: 'speech',
    pt: 'idioma, língua, fala', en: 'language, speech',
    etymPt: 'Palavras (讠) + eu (吾): expressar a própria língua!',
    etymEn: 'Speech (讠) + I/self (吾): spoken language!',
    ex: [
      ['汉语', '漢語', 'hànyǔ', 'mandarim', 'Mandarin Chinese'],
      ['英语', '英語', 'yīngyǔ', 'inglês', 'English'],
      ['葡萄牙语', '葡萄牙語', 'Pútáoyáyǔ', 'português!', 'Portuguese!']
    ]
  },
  {
    s: '话', t: '話', p: 'huà', pNum: 'hua4', tone: 4, strokes: 8, hsk: 1, cat: 'actions',
    rad: '讠', radPt: 'fala', radEn: 'speech',
    pt: 'palavras, conversa, fala', en: 'words, speech, talk',
    etymPt: 'Fala (讠) + língua (舌): palavras que saem da língua!',
    etymEn: 'Speech (讠) + tongue (舌): spoken words!',
    ex: [
      ['说话', '說話', 'shuōhuà', 'conversar, falar', 'to speak'],
      ['电话', '電話', 'diànhuà', 'telefone', 'phone'],
      ['普通话', '普通話', 'pǔtōnghuà', 'mandarim padrão', 'Standard Mandarin']
    ]
  },

  // ── HSK 2–4: Travel, Places, Feelings & Useful Adjectives ───────────────
  {
    s: '店', t: '店', p: 'diàn', pNum: 'dian4', tone: 4, strokes: 8, hsk: 1, cat: 'culture',
    rad: '广', radPt: 'abrigo/edifício', radEn: 'shelter',
    pt: 'loja, hotel, estabelecimento', en: 'shop, store, hotel',
    etymPt: 'Teto amplo (广) + balcão (占): um comércio aberto ao público.',
    etymEn: 'Wide roof (广) + counter (占): a shop or inn.',
    ex: [
      ['商店', '商店', 'shāngdiàn', 'loja', 'shop, store'],
      ['酒店', '酒店', 'jiǔdiàn', 'hotel', 'hotel'],
      ['咖啡店', '咖啡店', 'kāfēidiàn', 'cafeteria', 'coffee shop']
    ]
  },
  {
    s: '馆', t: '館', p: 'guǎn', pNum: 'guan3', tone: 3, strokes: 11, hsk: 1, cat: 'culture',
    rad: '饣', radPt: 'alimento', radEn: 'food',
    pt: 'restaurante, biblioteca, museu, pavilhão', en: 'hall, restaurant, library, museum',
    etymPt: 'Comida (饣) + edifício oficial (官): pavilhão para receber visitantes.',
    etymEn: 'Food (饣) + official building (官): public hall or restaurant.',
    ex: [
      ['饭馆', '飯館', 'fànguǎn', 'restaurante', 'restaurant'],
      ['图书馆', '圖書館', 'túshūguǎn', 'biblioteca', 'library'],
      ['博物馆', '博物館', 'bówùguǎn', 'museu', 'museum']
    ]
  },
  {
    s: '场', t: '場', p: 'chǎng', pNum: 'chang3', tone: 3, strokes: 6, hsk: 2, cat: 'culture',
    rad: '土', radPt: 'terra', radEn: 'earth',
    pt: 'praça, campo, aeroporto', en: 'field, plaza, venue',
    etymPt: 'Terreno aberto de terra (土) onde pessoas se reúnem.',
    etymEn: 'Open ground (土) for gatherings or runways.',
    ex: [
      ['机场', '機場', 'jīchǎng', 'aeroporto', 'airport'],
      ['商场', '商場', 'shāngchǎng', 'shopping center', 'shopping mall']
    ]
  },
  {
    s: '票', t: '票', p: 'piào', pNum: 'piao4', tone: 4, strokes: 11, hsk: 2, cat: 'actions',
    rad: '示', radPt: 'mostrar', radEn: 'show',
    pt: 'bilhete, passagem, ingresso', en: 'ticket, pass',
    etymPt: 'Comprovante mostrado (示) para entrar ou viajar.',
    etymEn: 'A pass shown (示) to board or enter.',
    ex: [
      ['机票', '機票', 'jīpiào', 'passagem aérea', 'plane ticket'],
      ['门票', '門票', 'ménpiào', 'ingresso', 'admission ticket']
    ]
  },
  {
    s: '远', t: '遠', p: 'yuǎn', pNum: 'yuan3', tone: 3, strokes: 7, hsk: 2, cat: 'abstract',
    rad: '辶', radPt: 'caminho', radEn: 'walk',
    pt: 'longe, distante', en: 'far, distant',
    etymPt: 'Caminho (辶) + 元: uma longa estrada pela frente!',
    etymEn: 'Road (辶) + 元: a long distance ahead!',
    ex: [
      ['很远', '很遠', 'hěn yuǎn', 'muito longe', 'very far'],
      ['永远', '永遠', 'yǒngyuǎn', 'para sempre', 'forever']
    ]
  },
  {
    s: '近', t: '近', p: 'jìn', pNum: 'jin4', tone: 4, strokes: 7, hsk: 2, cat: 'abstract',
    rad: '辶', radPt: 'caminho', radEn: 'walk',
    pt: 'perto, recente', en: 'near, close, recent',
    etymPt: 'Caminho (辶) + 斤: a poucos passos de distância.',
    etymEn: 'Road (辶) + 斤: just a few steps away.',
    ex: [
      ['很近', '很近', 'hěn jìn', 'bem perto', 'very close'],
      ['最近', '最近', 'zuìjìn', 'ultimamente, recentemente', 'recently']
    ]
  },
  {
    s: '贵', t: '貴', p: 'guì', pNum: 'gui4', tone: 4, strokes: 9, hsk: 2, cat: 'abstract',
    rad: '贝', radPt: 'concha/dinheiro', radEn: 'shell/wealth',
    pt: 'caro, precioso, nobre', en: 'expensive, precious, noble',
    etymPt: 'Traz concha (贝 — dinheiro antigo!) embaixo: algo de alto valor!',
    etymEn: 'Has cowrie shell (贝 — ancient money!) at the bottom: high value!',
    ex: [
      ['太贵了', '太貴了', 'tài guì le', 'caro demais!', 'too expensive!'],
      ['宝贵', '寶貴', 'bǎoguì', 'precioso, valioso', 'precious']
    ]
  },
  {
    s: '便', t: '便', p: 'pián', pNum: 'pian2', tone: 2, strokes: 9, hsk: 2, cat: 'abstract',
    rad: '亻', radPt: 'pessoa', radEn: 'person',
    pt: 'barato (pián), conveniente (biàn)', en: 'cheap (pián), convenient (biàn)',
    etymPt: 'Pessoa (亻) + mudar (更): tornar a vida mais fácil e conveniente.',
    etymEn: 'Person (亻) + change (更): making life convenient.',
    ex: [
      ['便宜', '便宜', 'piányi', 'barato', 'cheap, inexpensive'],
      ['方便', '方便', 'fāngbiàn', 'conveniente, prático', 'convenient']
    ]
  },
  {
    s: '忙', t: '忙', p: 'máng', pNum: 'mang2', tone: 2, strokes: 6, hsk: 2, cat: 'abstract',
    rad: '忄', radPt: 'coração', radEn: 'heart',
    pt: 'ocupado, apressado', en: 'busy',
    etymPt: 'Coração (忄) + perder (亡): quando você está ocupado demais, parece até perder o fôlego!',
    etymEn: 'Heart (忄) + lost (亡): so busy you feel like losing your mind!',
    ex: [
      ['很忙', '很忙', 'hěn máng', 'muito ocupado', 'very busy'],
      ['帮忙', '幫忙', 'bāngmáng', 'ajudar', 'to help']
    ]
  },
  {
    s: '累', t: '累', p: 'lèi', pNum: 'lei4', tone: 4, strokes: 11, hsk: 2, cat: 'abstract',
    rad: '糸', radPt: 'fio', radEn: 'silk',
    pt: 'cansado, acumular', en: 'tired, accumulate',
    etymPt: 'Campo (田) sobre fios (糸): depois de trabalhar o dia inteiro, bate o cansaço!',
    etymEn: 'Field (田) over threads (糸): tired after a long day’s work!',
    ex: [
      ['有点累', '有點累', 'yǒudiǎn lèi', 'um pouco cansado', 'a bit tired']
    ]
  },
  {
    s: '慢', t: '慢', p: 'màn', pNum: 'man4', tone: 4, strokes: 14, hsk: 2, cat: 'abstract',
    rad: '忄', radPt: 'coração', radEn: 'heart',
    pt: 'devagar, lento', en: 'slow',
    etymPt: 'Coração (忄) tranquilo sem pressa — oposto de 快 (rápido)!',
    etymEn: 'Unrushed heart (忄) — opposite of 快 (fast)!',
    ex: [
      ['慢慢来', '慢慢來', 'mànmàn lái', 'vá com calma, sem pressa', 'take your time'],
      ['说慢一点', '說慢一點', 'shuō màn yìdiǎn', 'fale um pouco mais devagar', 'speak a little slower']
    ]
  },
  {
    s: '难', t: '難', p: 'nán', pNum: 'nan2', tone: 2, strokes: 10, hsk: 3, cat: 'abstract',
    rad: '又', radPt: 'mão', radEn: 'hand',
    pt: 'difícil, árduo', en: 'difficult, hard',
    etymPt: 'Mão (又) tentando capturar um pássaro (隹): não é fácil!',
    etymEn: 'Hand (又) trying to catch a bird (隹): difficult!',
    ex: [
      ['不难', '不難', 'bù nán', 'não é difícil', 'not difficult'],
      ['难过', '難過', 'nánguò', 'triste', 'sad']
    ]
  },
  {
    s: '简', t: '簡', p: 'jiǎn', pNum: 'jian3', tone: 3, strokes: 13, hsk: 3, cat: 'culture',
    rad: '竹', radPt: 'bambu', radEn: 'bamboo',
    pt: 'simples, conciso, tábua de bambu', en: 'simple, concise, bamboo slip',
    etymPt: 'Bambu (⺮) + espaço (间): antigas tiras de bambu usadas para escrever de forma concisa.',
    etymEn: 'Bamboo (⺮) + space (间): ancient bamboo writing slips — concise and simple.',
    ex: [
      ['简单', '簡單', 'jiǎndān', 'simples, fácil', 'simple, easy'],
      ['简体字', '簡體字', 'jiǎntǐzì', 'caracteres simplificados', 'simplified characters']
    ]
  },
  {
    s: '繁', t: '繁', p: 'fán', pNum: 'fan2', tone: 2, strokes: 17, hsk: 5, cat: 'culture',
    rad: '糸', radPt: 'seda', radEn: 'silk',
    pt: 'tradicional, numeroso, complexo', en: 'traditional, numerous, complex',
    etymPt: 'Muitos fios entrelaçados (糸) — nome dos caracteres tradicionais (繁体字)!',
    etymEn: 'Many intricate silk threads (糸) — name of traditional characters (繁体字)!',
    ex: [
      ['繁体字', '繁體字', 'fántǐzì', 'caracteres tradicionais', 'traditional characters'],
      ['繁荣', '繁榮', 'fánróng', 'próspero', 'prosperous']
    ]
  },
  {
    s: '真', t: '真', p: 'zhēn', pNum: 'zhen1', tone: 1, strokes: 10, hsk: 2, cat: 'abstract',
    rad: '目', radPt: 'olho', radEn: 'eye',
    pt: 'verdadeiro, realmente', en: 'real, truly, really',
    etymPt: 'Um olho reto enxergando a pura verdade!',
    etymEn: 'A clear eye seeing straight into the truth!',
    ex: [
      ['真的吗？', '真的嗎？', 'zhēn de ma?', 'sério mesmo?', 'really?'],
      ['认真', '認真', 'rènzhēn', 'sério, dedicado', 'earnest, diligent']
    ]
  },
  {
    s: '懂', t: '懂', p: 'dǒng', pNum: 'dong3', tone: 3, strokes: 15, hsk: 2, cat: 'actions',
    rad: '忄', radPt: 'coração', radEn: 'heart',
    pt: 'entender, compreender', en: 'to understand',
    etymPt: 'Coração (忄) + 董: quando algo faz sentido dentro do coração!',
    etymEn: 'Heart (忄) + 董: grasping something deeply!',
    ex: [
      ['听懂了', '聽懂了', 'tīngdǒng le', 'entendi (ouvindo)!', 'understood (by listening)!'],
      ['不懂', '不懂', 'bù dǒng', 'não entendo', 'don’t understand']
    ]
  },
  {
    s: '忘', t: '忘', p: 'wàng', pNum: 'wang4', tone: 4, strokes: 7, hsk: 3, cat: 'actions',
    rad: '心', radPt: 'coração', radEn: 'heart',
    pt: 'esquecer', en: 'to forget',
    etymPt: 'Desaparecer (亡) do coração (心): esquecer!',
    etymEn: 'Vanished (亡) from the heart (心): to forget!',
    ex: [
      ['忘记', '忘記', 'wàngjì', 'esquecer', 'to forget'],
      ['别忘了', '別忘了', 'bié wàng le', 'não se esqueça!', 'don’t forget!']
    ]
  },
  {
    s: '记', t: '記', p: 'jì', pNum: 'ji4', tone: 4, strokes: 5, hsk: 3, cat: 'actions',
    rad: '讠', radPt: 'fala', radEn: 'speech',
    pt: 'lembrar, anotar, registrar', en: 'to remember, record, note',
    etymPt: 'Palavras (讠) + si mesmo (己): guardar palavras para si — lembrar!',
    etymEn: 'Words (讠) + self (己): keeping words in mind — remember!',
    ex: [
      ['记得', '記得', 'jìde', 'lembrar-se', 'to remember'],
      ['日记', '日記', 'rìjì', 'diário', 'diary'],
      ['笔记', '筆記', 'bǐjì', 'anotações', 'notes']
    ]
  },
  {
    s: '希', t: '希', p: 'xī', pNum: 'xi1', tone: 1, strokes: 7, hsk: 2, cat: 'abstract',
    rad: '巾', radPt: 'tecido', radEn: 'cloth',
    pt: 'esperança, raro', en: 'hope, rare',
    etymPt: 'Tecido raro e precioso — usado em 希望 (esperar / desejar).',
    etymEn: 'Rare fine cloth — used in 希望 (to hope).',
    ex: [
      ['希望', '希望', 'xīwàng', 'esperança, esperar que', 'hope, to wish']
    ]
  },
  {
    s: '望', t: '望', p: 'wàng', pNum: 'wang4', tone: 4, strokes: 11, hsk: 2, cat: 'abstract',
    rad: '月', radPt: 'lua', radEn: 'moon',
    pt: 'olhar ao longe, esperar, desejar', en: 'to gaze afar, hope, expect',
    etymPt: 'Olhar para a lua cheia (月) cheia de esperança!',
    etymEn: 'Gazing up at the full moon (月) with hope!',
    ex: [
      ['希望', '希望', 'xīwàng', 'esperança', 'hope']
    ]
  },
  {
    s: '成', t: '成', p: 'chéng', pNum: 'cheng2', tone: 2, strokes: 6, hsk: 3, cat: 'abstract',
    rad: '戈', radPt: 'lança', radEn: 'halberd',
    pt: 'tornar-se, completar, sucesso', en: 'to become, succeed, complete',
    etymPt: 'Alcançar um objetivo e completar uma obra.',
    etymEn: 'Accomplishing a goal and completing a work.',
    ex: [
      ['成功', '成功', 'chénggōng', 'sucesso, ter êxito', 'success, succeed'],
      ['成语', '成語', 'chéngyǔ', 'provérbio chinês de 4 caracteres', 'Chinese 4-char idiom']
    ]
  },
  {
    s: '功', t: '功', p: 'gōng', pNum: 'gong1', tone: 1, strokes: 5, hsk: 3, cat: 'culture',
    rad: '力', radPt: 'força', radEn: 'power',
    pt: 'mérito, conquista, habilidade (Kung Fu)', en: 'achievement, skill (Kung Fu)',
    etymPt: 'Trabalho (工) + força/esforço (力): habilidade conquistada com dedicação!',
    etymEn: 'Work (工) + effort (力): mastery earned through dedication!',
    ex: [
      ['成功', '成功', 'chénggōng', 'sucesso', 'success'],
      ['功夫', '功夫', 'gōngfu', 'Kung Fu / habilidade dominada com tempo', 'Kung Fu / skill']
    ]
  },
  {
    s: '德', t: '德', p: 'dé', pNum: 'de2', tone: 2, strokes: 15, hsk: 5, cat: 'culture',
    rad: '彳', radPt: 'passo', radEn: 'step',
    pt: 'virtude, moral, caráter', en: 'virtue, morality, ethics',
    etymPt: 'Caminhar (彳) com olhos retos e coração íntegro (心): virtude!',
    etymEn: 'Walking (彳) with straight eyes and an upright heart (心): virtue!',
    ex: [
      ['道德', '道德', 'dàodé', 'moral, ética (Tao Te Ching)', 'morality, ethics'],
      ['德国', '德國', 'Déguó', 'Alemanha', 'Germany']
    ]
  },
  {
    s: '光', t: '光', p: 'guāng', pNum: 'guang1', tone: 1, strokes: 6, hsk: 3, cat: 'nature',
    rad: '儿', radPt: 'pernas', radEn: 'legs',
    pt: 'luz, brilho, raio', en: 'light, ray, bright',
    etymPt: 'Uma pessoa carregando fogo/tocha no alto da cabeça iluminando o caminho!',
    etymEn: 'A figure carrying fire above their head shining bright light!',
    ex: [
      ['阳光', '陽光', 'yángguāng', 'luz do sol', 'sunlight'],
      ['时光', '時光', 'shíguāng', 'tempo, momentos', 'time, years']
    ]
  },
  {
    s: '影', t: '影', p: 'yǐng', pNum: 'ying3', tone: 3, strokes: 15, hsk: 1, cat: 'culture',
    rad: '彡', radPt: 'raios', radEn: 'rays',
    pt: 'sombra, imagem, filme', en: 'shadow, image, film',
    etymPt: 'Sol (日) batendo numa torre (京) projetando raios e sombra (彡)!',
    etymEn: 'Sunlight (日) hitting a tower (京) casting rays and shadow (彡)!',
    ex: [
      ['电影', '電影', 'diànyǐng', 'filme', 'movie'],
      ['影响', '影響', 'yǐngxiǎng', 'influência', 'influence']
    ]
  },
  {
    s: '画', t: '畫', p: 'huà', pNum: 'hua4', tone: 4, strokes: 8, hsk: 3, cat: 'culture',
    rad: '田', radPt: 'campo', radEn: 'field',
    pt: 'pintura, desenhar', en: 'painting, to draw',
    etymPt: 'Quadro emoldurado com paisagem.',
    etymEn: 'Framed landscape painting.',
    ex: []
  }
].filter((x, i, arr) => x.ex && x.ex.length > 0 && arr.findIndex((y) => y.s === x.s) === i);
