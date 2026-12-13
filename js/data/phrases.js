/* ==========================================================================
   Mandarin Phrasebook, Everyday Sentences & Classic Chengyu Idioms (PT / EN)
   ========================================================================== */

export const PHRASE_CATEGORIES = [
  { id: 'all', icon: '🌟', pt: 'Todas as Frases', en: 'All Phrases' },
  { id: 'greetings', icon: '👋', pt: 'Cumprimentos & Apresentação', en: 'Greetings & Intro' },
  { id: 'daily', icon: '💬', pt: 'Conversa do Dia a Dia', en: 'Everyday Chat' },
  { id: 'food', icon: '🍜', pt: 'Restaurante & Bubble Tea', en: 'Food & Bubble Tea' },
  { id: 'travel', icon: '✈️', pt: 'Viagem & Direções', en: 'Travel & Directions' },
  { id: 'shopping', icon: '🛍️', pt: 'Compras & Preços', en: 'Shopping & Prices' },
  { id: 'study', icon: '📚', pt: 'Estudo & Mandarim', en: 'Study & Mandarin' },
  { id: 'chengyu', icon: '🏮', pt: 'Provérbios (成语 Chengyu)', en: 'Idioms (成语 Chengyu)' }
];

export const PHRASES_DB = [
  // ── Greetings & Introductions ───────────────────────────────────────────
  {
    id: 'p-1', cat: 'greetings', hsk: 1,
    s: '你好！很高兴认识你。',
    t: '你好！很高興認識你。',
    p: 'Nǐ hǎo! Hěn gāoxìng rènshi nǐ.',
    pt: 'Olá! Muito prazer em te conhecer.',
    en: 'Hello! Very nice to meet you.',
    litPt: 'Você bem! Muito feliz conhecer você.',
    litEn: 'You good! Very happy know you.',
    notePt: 'Lembre do sandhi do 3º tom: 你好 (nǐ hǎo) soa como ní hǎo!',
    noteEn: 'Remember 3rd-tone sandhi: 你好 (nǐ hǎo) is spoken as ní hǎo!'
  },
  {
    id: 'p-2', cat: 'greetings', hsk: 1,
    s: '你叫什么名字？我叫西蒙妮。',
    t: '你叫什麼名字？我叫西蒙妮。',
    p: 'Nǐ jiào shénme míngzi? Wǒ jiào Xīméngnī.',
    pt: 'Qual é o seu nome? Eu me chamo Simone.',
    en: 'What is your name? My name is Simone.',
    litPt: 'Você chama qual nome? Eu chamo Simone.',
    litEn: 'You called what name? I called Simone.',
    notePt: 'Em chinês a palavra interrogativa (什么) fica no mesmo lugar da resposta!',
    noteEn: 'In Chinese, question words (什么) stay in the exact same position as the answer!'
  },
  {
    id: 'p-3', cat: 'greetings', hsk: 1,
    s: '我是巴西人，我住在巴西。',
    t: '我是巴西人，我住在巴西。',
    p: 'Wǒ shì Bāxīrén, wǒ zhù zài Bāxī.',
    pt: 'Eu sou brasileiro(a), moro no Brasil.',
    en: 'I am Brazilian, I live in Brazil.',
    litPt: 'Eu ser Brasil-pessoa, eu morar em Brasil.',
    litEn: 'I am Brazil-person, I live at Brazil.',
    notePt: 'País + 人 forma qualquer nacionalidade: 巴西人 (brasileiro), 中国人 (chinês).',
    noteEn: 'Country + 人 forms any nationality: 巴西人 (Brazilian), 中国人 (Chinese).'
  },
  {
    id: 'p-4', cat: 'greetings', hsk: 1,
    s: '最近怎么样？我很好，你呢？',
    t: '最近怎麼樣？我很好，你呢？',
    p: 'Zuìjìn zěnmeyàng? Wǒ hěn hǎo, nǐ ne?',
    pt: 'Como você tem estado ultimamente? Estou ótimo, e você?',
    en: 'How have you been lately? I’m great, and you?',
    litPt: 'Recentemente como-está? Eu muito bom, você e-quanto?',
    litEn: 'Recently how? I very good, you what-about?',
    notePt: '呢 no fim da frase devolve a mesma pergunta com naturalidade.',
    noteEn: '呢 at the end bounces the same question right back naturally.'
  },
  {
    id: 'p-5', cat: 'greetings', hsk: 1,
    s: '谢谢你！不客气。',
    t: '謝謝你！不客氣。',
    p: 'Xièxie nǐ! Bú kèqi.',
    pt: 'Obrigado(a)! De nada.',
    en: 'Thank you! You’re welcome.',
    litPt: 'Agradeço você! Não cerimônia.',
    litEn: 'Thank you! No formality.',
    notePt: '不 (bù) vira 2º tom (bú) antes do 4º tom de 客 (kè).',
    noteEn: '不 (bù) shifts to 2nd tone (bú) before 4th-tone 客 (kè).'
  },
  {
    id: 'p-6', cat: 'greetings', hsk: 1,
    s: '对不起，没关系！',
    t: '對不起，沒關係！',
    p: 'Duìbuqǐ, méi guānxi!',
    pt: 'Desculpe! Sem problema / Não tem importância!',
    en: 'I’m sorry! No problem / It’s totally fine!',
    litPt: 'Desculpe, não-há relação!',
    litEn: 'Sorry, no connection/matter!',
    notePt: 'Par clássico de desculpa e resposta gentil em mandarim.',
    noteEn: 'Classic apology and polite reassurance pair in Mandarin.'
  },
  {
    id: 'p-7', cat: 'greetings', hsk: 1,
    s: '早上好！今天天气真好。',
    t: '早上好！今天天氣真好。',
    p: 'Zǎoshang hǎo! Jīntiān tiānqì zhēn hǎo.',
    pt: 'Bom dia! O clima hoje está realmente ótimo.',
    en: 'Good morning! Today’s weather is really lovely.',
    litPt: 'Manhã boa! Hoje clima verdadeiro bom.',
    litEn: 'Morning good! Today weather truly good.',
    notePt: '真 (zhēn) dá ênfase emocional: "realmente / muito mesmo!".',
    noteEn: '真 (zhēn) adds genuine emotional emphasis: "truly / really!".'
  },
  {
    id: 'p-8', cat: 'greetings', hsk: 1,
    s: '晚安，做个好梦！',
    t: '晚安，做個好夢！',
    p: 'Wǎn’ān, zuò ge hǎo mèng!',
    pt: 'Boa noite, tenha bons sonhos!',
    en: 'Good night, sweet dreams!',
    litPt: 'Noite-paz, faça um bom sonho!',
    litEn: 'Night-peace, make a good dream!',
    notePt: '晚安 só é usado ao se despedir para dormir; ao chegar à noite usa-se 晚上好.',
    noteEn: '晚安 is only for bedtime; use 晚上好 when greeting someone in the evening.'
  },

  // ── Everyday Conversation ───────────────────────────────────────────────
  {
    id: 'p-9', cat: 'daily', hsk: 1,
    s: '现在几点了？现在八点半。',
    t: '現在幾點了？現在八點半。',
    p: 'Xiànzài jǐ diǎn le? Xiànzài bā diǎn bàn.',
    pt: 'Que horas são agora? Agora são oito e meia.',
    en: 'What time is it now? It’s 8:30 now.',
    litPt: 'Agora quantas horas? Agora oito horas meia.',
    litEn: 'Now what hour? Now eight o’clock half.',
    notePt: '半 (bàn) = meia hora (30 min). Ex.: 三点半 = 3h30.',
    noteEn: '半 (bàn) means half past (30 min). E.g. 三点半 = 3:30.'
  },
  {
    id: 'p-10', cat: 'daily', hsk: 1,
    s: '你有什么爱好？我喜欢看书和听音乐。',
    t: '你有什麼愛好？我喜歡看書和聽音樂。',
    p: 'Nǐ yǒu shénme àihào? Wǒ xǐhuan kànshū hé tīng yīnyuè.',
    pt: 'Quais são seus hobbies? Eu gosto de ler e ouvir música.',
    en: 'What hobbies do you have? I like reading and listening to music.',
    litPt: 'Você tem qual hobby? Eu gosto olhar-livro e ouvir música.',
    litEn: 'You have what hobby? I like read-book and listen music.',
    notePt: '和 (hé) liga substantivos e atividades paralelas.',
    noteEn: '和 (hé) connects nouns and parallel activities.'
  },
  {
    id: 'p-11', cat: 'daily', hsk: 2,
    s: '今天有点累，我想早点睡觉。',
    t: '今天有點累，我想早點睡覺。',
    p: 'Jīntiān yǒudiǎn lèi, wǒ xiǎng zǎodiǎn shuìjiào.',
    pt: 'Hoje estou um pouco cansado(a), quero dormir mais cedo.',
    en: 'I’m a bit tired today, I want to go to sleep earlier.',
    litPt: 'Hoje tem-pouco cansado, eu querer cedo-pouco dormir.',
    litEn: 'Today a-bit tired, I want early-bit sleep.',
    notePt: '有点(儿) antes de adjetivo indica "um pouco" (geralmente algo indesejado).',
    noteEn: '有点(儿) before an adjective means "a bit" (often slightly negative).'
  },
  {
    id: 'p-12', cat: 'daily', hsk: 2,
    s: '外面下雨了，别忘了带雨伞！',
    t: '外面下雨了，別忘了帶雨傘！',
    p: 'Wàimiàn xiàyǔ le, bié wàng le dài yǔsǎn!',
    pt: 'Está chovendo lá fora, não esqueça de levar guarda-chuva!',
    en: 'It’s raining outside, don’t forget to bring an umbrella!',
    litPt: 'Lado-fora cair-chuva já, não esquecer levar guarda-chuva!',
    litEn: 'Outside fall-rain (change), don’t forget bring umbrella!',
    notePt: '别 (bié) + verbo significa "não faça...!" (imperativo amigável).',
    noteEn: '别 (bié) + verb means "don’t...!" (friendly imperative).'
  },
  {
    id: 'p-13', cat: 'daily', hsk: 2,
    s: '我们周末一起去爬山吧！',
    t: '我們週末一起去爬山吧！',
    p: 'Wǒmen zhōumò yìqǐ qù páshān ba!',
    pt: 'Vamos fazer uma trilha na montanha juntos no fim de semana!',
    en: 'Let’s go hiking together this weekend!',
    litPt: 'Nós fim-de-semana juntos ir escalar-montanha (sugestão)!',
    litEn: 'We weekend together go climb-mountain (suggestion)!',
    notePt: '吧 (ba) no final suaviza e transforma a frase em um convite: "vamos...!".',
    noteEn: '吧 (ba) at the end turns a sentence into a warm suggestion: "let’s...!".'
  },
  {
    id: 'p-14', cat: 'daily', hsk: 2,
    s: '真的吗？太好了！',
    t: '真的嗎？太好了！',
    p: 'Zhēn de ma? Tài hǎo le!',
    pt: 'Sério mesmo? Que maravilha!',
    en: 'Really? That’s awesome!',
    litPt: 'Verdadeiro mesmo? Demais bom!',
    litEn: 'Real (particle)? Too good!',
    notePt: '太 + adjetivo + 了 é a estrutura número 1 para exclamações positivas!',
    noteEn: '太 + adjective + 了 is the #1 pattern for enthusiastic exclamations!'
  },
  {
    id: 'p-15', cat: 'daily', hsk: 3,
    s: '慢慢来，不用着急。',
    t: '慢慢來，不用著急。',
    p: 'Mànmàn lái, búyòng zháojí.',
    pt: 'Vá com calma, não precisa ter pressa.',
    en: 'Take your time, no need to rush.',
    litPt: 'Devagar-devagar vir, não-precisa ansioso.',
    litEn: 'Slowly come, no-need worry/rush.',
    notePt: 'Expressão super acolhedora muito usada no dia a dia na China e Taiwan.',
    noteEn: 'Warm everyday expression widely used in China and Taiwan.'
  },

  // ── Food & Restaurant & Bubble Tea ──────────────────────────────────────
  {
    id: 'p-16', cat: 'food', hsk: 1,
    s: '请问，可以看一下菜单吗？',
    t: '請問，可以看一下菜單嗎？',
    p: 'Qǐngwèn, kěyǐ kàn yíxià càidān ma?',
    pt: 'Com licença, posso dar uma olhada no cardápio?',
    en: 'Excuse me, may I take a look at the menu?',
    litPt: 'Peço-perguntar, pode olhar uma-vez cardápio?',
    litEn: 'Please-ask, may look a-bit menu?',
    notePt: '一下 (yíxià) após o verbo torna o pedido leve e educado ("dar uma olhadinha").',
    noteEn: '一下 (yíxià) after a verb makes requests polite and casual ("take a quick look").'
  },
  {
    id: 'p-17', cat: 'food', hsk: 1,
    s: '我要一杯珍珠奶茶，少糖，少冰。',
    t: '我要一杯珍珠奶茶，少糖，少冰。',
    p: 'Wǒ yào yì bēi zhēnzhū nǎichá, shǎo táng, shǎo bīng.',
    pt: 'Eu quero um bubble tea (chá com pérolas), pouco açúcar e pouco gelo.',
    en: 'I’d like a pearl milk tea, less sugar, less ice.',
    litPt: 'Eu querer um copo pérola leite-chá, pouco açúcar, pouco gelo.',
    litEn: 'I want one cup pearl milk-tea, less sugar, less ice.',
    notePt: 'Frase de sobrevivência obrigatória em qualquer cafeteria da Ásia! 无糖 = sem açúcar.',
    noteEn: 'Essential survival phrase across Asia! 无糖 = no sugar, 去冰 = no ice.'
  },
  {
    id: 'p-18', cat: 'food', hsk: 2,
    s: '这个菜非常好吃，一点也不辣。',
    t: '這個菜非常好吃，一點也不辣。',
    p: 'Zhège cài fēicháng hǎochī, yìdiǎn yě bú là.',
    pt: 'Este prato está delicioso, não é nada apimentado.',
    en: 'This dish is super delicious, not spicy at all.',
    litPt: 'Este prato extremamente gostoso, um-pouco também não picante.',
    litEn: 'This dish extremely delicious, a-bit also not spicy.',
    notePt: '一点也不 + adjetivo = "nem um pouco / nada..." (super natural!).',
    noteEn: '一点也不 + adjective = "not ... at all" (very natural pattern!).'
  },
  {
    id: 'p-19', cat: 'food', hsk: 1,
    s: '服务员，买单！',
    t: '服務員，買單！',
    p: 'Fúwùyuán, mǎidān!',
    pt: 'Garçom, a conta por favor!',
    en: 'Waiter, check please!',
    litPt: 'Atendente, comprar-conta!',
    litEn: 'Server, pay-bill!',
    notePt: 'Na China usa-se 服务员 (fúwùyuán) para chamar o atendente; em Taiwan, 老板 ou 不好意思.',
    noteEn: 'In Mainland China say 服务员; in Taiwan 老板 or 不好意思 is more common.'
  },
  {
    id: 'p-20', cat: 'food', hsk: 2,
    s: '我不吃肉，请问有素菜吗？',
    t: '我不吃肉，請問有素菜嗎？',
    p: 'Wǒ bù chī ròu, qǐngwèn yǒu sùcài ma?',
    pt: 'Eu não como carne, vocês têm pratos vegetarianos?',
    en: 'I don’t eat meat, do you have vegetarian dishes?',
    litPt: 'Eu não comer carne, licença há prato-vegetariano?',
    litEn: 'I not eat meat, excuse-me have veggie-dish?',
    notePt: '素 (sù) significa vegetariano/vegano em cardápios chineses.',
    noteEn: '素 (sù) marks vegetarian options on Chinese menus.'
  },
  {
    id: 'p-21', cat: 'food', hsk: 1,
    s: '干杯！祝大家身体健康！',
    t: '乾杯！祝大家身體健康！',
    p: 'Gānbēi! Zhù dàjiā shēntǐ jiànkāng!',
    pt: 'Saúde (tim-tim)! Desejo boa saúde a todos!',
    en: 'Cheers! Wishing everyone good health!',
    litPt: 'Secar-copo! Desejo todos corpo saudável!',
    litEn: 'Dry-cup! Wish everyone body healthy!',
    notePt: '干杯 literalmente significa "secar o copo" — o brinde clássico chinês!',
    noteEn: '干杯 literally means "dry the cup" — the classic Chinese toast!'
  },

  // ── Travel & Directions ─────────────────────────────────────────────────
  {
    id: 'p-22', cat: 'travel', hsk: 1,
    s: '请问，洗手间在哪里？',
    t: '請問，洗手間在哪裡？',
    p: 'Qǐngwèn, xǐshǒujiān zài nǎlǐ?',
    pt: 'Com licença, onde fica o banheiro?',
    en: 'Excuse me, where is the restroom?',
    litPt: 'Licença, lavar-mão-sala estar onde?',
    litEn: 'Please-ask, wash-hand-room at where?',
    notePt: '洗手间 (sala de lavar as mãos) é a forma mais educada de perguntar pelo banheiro.',
    noteEn: '洗手间 (hand-washing room) is the most polite word for restroom.'
  },
  {
    id: 'p-23', cat: 'travel', hsk: 2,
    s: '往前走，然后在左边。',
    t: '往前走，然後在左邊。',
    p: 'Wǎng qián zǒu, ránhòu zài zuǒbiān.',
    pt: 'Siga em frente, e depois fica à esquerda.',
    en: 'Walk straight ahead, then it’s on the left.',
    litPt: 'Em-direção frente andar, depois estar esquerda-lado.',
    litEn: 'Toward front walk, then at left-side.',
    notePt: '往 + direção + 走: 往前走 (siga reto), 往左拐 (vire à esquerda), 往右拐 (vire à direita).',
    noteEn: '往 + direction + 走: 往前走 (go straight), 往左拐 (turn left), 往右拐 (turn right).'
  },
  {
    id: 'p-24', cat: 'travel', hsk: 2,
    s: '去机场要多长时间？',
    t: '去機場要多長時間？',
    p: 'Qù jīchǎng yào duō cháng shíjiān?',
    pt: 'Quanto tempo leva para ir ao aeroporto?',
    en: 'How long does it take to get to the airport?',
    litPt: 'Ir aeroporto precisa quão longo tempo?',
    litEn: 'Go airport need how long time?',
    notePt: '多长时间 (quão longo tempo) é a forma padrão de perguntar durações.',
    noteEn: '多长时间 (how long time) is the standard way to ask duration.'
  },
  {
    id: 'p-25', cat: 'travel', hsk: 2,
    s: '请带我去这个地址，谢谢！',
    t: '請帶我去這個地址，謝謝！',
    p: 'Qǐng dài wǒ qù zhège dìzhǐ, xièxie!',
    pt: 'Por favor, leve-me a este endereço, obrigado(a)!',
    en: 'Please take me to this address, thank you!',
    litPt: 'Favor levar eu ir este endereço, obrigado!',
    litEn: 'Please bring me go this address, thanks!',
    notePt: 'Perfeita para mostrar ao motorista de táxi ou Didi junto com o endereço no celular.',
    noteEn: 'Perfect to say to a taxi or rideshare driver while showing the address.'
  },
  {
    id: 'p-26', cat: 'travel', hsk: 2,
    s: '一路平安！到家给我发消息。',
    t: '一路平安！到家給我發消息。',
    p: 'Yílù píng’ān! Dào jiā gěi wǒ fā xiāoxi.',
    pt: 'Boa viagem! Me mande mensagem quando chegar em casa.',
    en: 'Safe travels! Text me when you get home.',
    litPt: 'Toda-estrada paz! Chegar casa dar eu enviar mensagem.',
    litEn: 'Whole-road peace! Arrive home to me send message.',
    notePt: '一路平安 é o desejo tradicional de boa viagem em mandarim.',
    noteEn: '一路平安 is the classic Chinese wish for safe travels.'
  },

  // ── Shopping & Numbers ──────────────────────────────────────────────────
  {
    id: 'p-27', cat: 'shopping', hsk: 1,
    s: '请问，这个多少钱？',
    t: '請問，這個多少錢？',
    p: 'Qǐngwèn, zhège duōshao qián?',
    pt: 'Com licença, quanto custa este aqui?',
    en: 'Excuse me, how much is this one?',
    litPt: 'Licença, este quanto dinheiro?',
    litEn: 'Excuse me, this how-much money?',
    notePt: 'Aponte para o item e diga 这个多少钱 — funciona em qualquer loja ou mercado!',
    noteEn: 'Point at an item and ask 这个多少钱 — works everywhere!'
  },
  {
    id: 'p-28', cat: 'shopping', hsk: 2,
    s: '太贵了！可以便宜一点吗？',
    t: '太貴了！可以便宜一點嗎？',
    p: 'Tài guì le! Kěyǐ piányi yìdiǎn ma?',
    pt: 'Está caro demais! Pode fazer um pouquinho mais barato?',
    en: 'Too expensive! Could you make it a little cheaper?',
    litPt: 'Demais caro! Pode barato um-pouco?',
    litEn: 'Too expensive! Can cheap a-little?',
    notePt: 'Indispensável em feiras e mercados tradicionais!',
    noteEn: 'Essential bargaining phrase at street markets!'
  },
  {
    id: 'p-29', cat: 'shopping', hsk: 2,
    s: '可以用手机支付吗？',
    t: '可以用手機支付嗎？',
    p: 'Kěyǐ yòng shǒujī zhīfù ma?',
    pt: 'Posso pagar com o celular?',
    en: 'Can I pay by phone?',
    litPt: 'Pode usar celular pagar?',
    litEn: 'Can use mobile-phone pay?',
    notePt: 'Na China quase tudo é pago via QR code no celular (WeChat Pay / Alipay).',
    noteEn: 'In China nearly everything is paid via mobile QR (WeChat Pay / Alipay).'
  },

  // ── Study & Mandarin Practice ───────────────────────────────────────────
  {
    id: 'p-30', cat: 'study', hsk: 1,
    s: '我正在学习中文，请说慢一点。',
    t: '我正在學習中文，請說慢一點。',
    p: 'Wǒ zhèngzài xuéxí Zhōngwén, qǐng shuō màn yìdiǎn.',
    pt: 'Estou estudando chinês, por favor fale um pouco mais devagar.',
    en: 'I am studying Chinese, please speak a little slower.',
    litPt: 'Eu em-andamento estudar chinês, favor falar devagar um-pouco.',
    litEn: 'I right-now study Chinese, please speak slow a-bit.',
    notePt: '正在 (zhèngzài) + verbo indica ação acontecendo agora (gerúndio).',
    noteEn: '正在 (zhèngzài) + verb marks an action in progress (-ing).'
  },
  {
    id: 'p-31', cat: 'study', hsk: 2,
    s: '这个汉字怎么读？是什么意思？',
    t: '這個漢字怎麼讀？是什麼意思？',
    p: 'Zhège hànzì zěnme dú? Shì shénme yìsi?',
    pt: 'Como se lê este hanzi? O que significa?',
    en: 'How do you pronounce this character? What does it mean?',
    litPt: 'Este hanzi como ler? Ser qual significado?',
    litEn: 'This hanzi how read? Is what meaning?',
    notePt: 'A frase mais poderosa para aprender direto com falantes nativos!',
    noteEn: 'The most useful phrase for learning directly from native speakers!'
  },
  {
    id: 'p-32', cat: 'study', hsk: 2,
    s: '对不起，我没听懂，可以再说一次吗？',
    t: '對不起，我沒聽懂，可以再說一次嗎？',
    p: 'Duìbuqǐ, wǒ méi tīngdǒng, kěyǐ zài shuō yí cì ma?',
    pt: 'Desculpe, não entendi — pode repetir mais uma vez?',
    en: 'Sorry, I didn’t catch that — could you say it one more time?',
    litPt: 'Desculpe, eu não ouvir-entender, pode novamente dizer uma vez?',
    litEn: 'Sorry, I didn’t listen-understand, can again say one time?',
    notePt: '听懂 (ouvir + entender) é um complemento de resultado clássico em mandarim.',
    noteEn: '听懂 (listen + understand) is a classic Mandarin result complement.'
  },
  {
    id: 'p-33', cat: 'study', hsk: 3,
    s: '每天练习写汉字，进步会很快！',
    t: '每天練習寫漢字，進步會很快！',
    p: 'Měitiān liànxí xiě hànzì, jìnbù huì hěn kuài!',
    pt: 'Praticando escrever hanzi todo dia, seu progresso será bem rápido!',
    en: 'Practice writing hanzi every day, and you’ll improve fast!',
    litPt: 'Todo-dia praticar escrever hanzi, progresso vai muito rápido!',
    litEn: 'Every-day practice write hanzi, progress will very fast!',
    notePt: '每天 (todo dia) + verbo é ótimo para falar de hábitos diários.',
    noteEn: '每天 (every day) + verb is great for talking about daily habits.'
  },

  // ── Classic 4-Character Idioms (成语 Chengyu) ──────────────────────────────
  {
    id: 'p-34', cat: 'chengyu', hsk: 4,
    s: '一心一意',
    t: '一心一意',
    p: 'yì xīn yí yì',
    pt: 'De corpo e alma / Com foco total',
    en: 'Wholeheartedly / With undivided devotion',
    litPt: 'Um coração, uma mente.',
    litEn: 'One heart, one mind.',
    notePt: 'Note a mudança de tom do 一: yì xīn (4º antes do 1º) e yí yì (2º antes do 4º)!',
    noteEn: 'Notice 一 tone sandhi: yì xīn (4th before 1st) and yí yì (2nd before 4th)!'
  },
  {
    id: 'p-35', cat: 'chengyu', hsk: 4,
    s: '千里之行，始于足下',
    t: '千里之行，始於足下',
    p: 'qiān lǐ zhī xíng, shǐ yú zú xià',
    pt: 'Uma jornada de mil milhas começa com um único passo.',
    en: 'A journey of a thousand miles begins with a single step.',
    litPt: 'Mil milhas de jornada, começa sob o pé.',
    litEn: 'Thousand-mile journey begins beneath the foot.',
    notePt: 'Famosa frase de Laozi no Tao Te Ching — perfeita para quem estuda mandarim!',
    noteEn: 'Famous Laozi quote from the Dao De Jing — inspiring for Mandarin learners!'
  },
  {
    id: 'p-36', cat: 'chengyu', hsk: 4,
    s: '水滴石穿',
    t: '水滴石穿',
    p: 'shuǐ dī shí chuān',
    pt: 'Água mole em pedra dura tanto bate até que fura.',
    en: 'Dripping water hollows out stone (perseverance pays off).',
    litPt: 'Água pinga, pedra atravessa.',
    litEn: 'Water drips, stone pierces.',
    notePt: 'Idêntico ao nosso ditado em português! Celebra a constância nos estudos.',
    noteEn: 'Celebrates steady daily persistence overcoming any obstacle.'
  },
  {
    id: 'p-37', cat: 'chengyu', hsk: 4,
    s: '马马虎虎',
    t: '馬馬虎虎',
    p: 'mǎmǎhūhū',
    pt: 'Mais ou menos / Assim-assim',
    en: 'So-so / Passable',
    litPt: 'Cavalo-cavalo tigre-tigre.',
    litEn: 'Horse-horse tiger-tiger.',
    notePt: 'Vem de uma história de um pintor que pintou cabeça de tigre em corpo de cavalo!',
    noteEn: 'From a folk tale of a painter who painted a tiger’s head on a horse’s body!'
  },
  {
    id: 'p-38', cat: 'chengyu', hsk: 4,
    s: '一举两得',
    t: '一舉兩得',
    p: 'yì jǔ liǎng dé',
    pt: 'Matar dois coelhos com uma cajadada só.',
    en: 'Kill two birds with one stone.',
    litPt: 'Uma ação, dois ganhos.',
    litEn: 'One move, two gains.',
    notePt: 'Muito usado em conversas cotidianas e profissionais.',
    noteEn: 'Very common in both casual and professional Mandarin.'
  },
  {
    id: 'p-39', cat: 'chengyu', hsk: 5,
    s: '入乡随俗',
    t: '入鄉隨俗',
    p: 'rù xiāng suí sú',
    pt: 'Em Roma, faça como os romanos.',
    en: 'When in Rome, do as the Romans do.',
    litPt: 'Entrar vila, seguir costume.',
    litEn: 'Enter village, follow customs.',
    notePt: 'Ótimo provérbio sobre respeito cultural ao viajar.',
    noteEn: 'Great proverb about cultural respect when traveling.'
  },
  {
    id: 'p-40', cat: 'chengyu', hsk: 4,
    s: '人山人海',
    t: '人山人海',
    p: 'rén shān rén hǎi',
    pt: 'Um mar de gente / Lotadíssimo!',
    en: 'A sea of people / Packed with crowds!',
    litPt: 'Pessoa montanha, pessoa mar.',
    litEn: 'People mountain, people sea.',
    notePt: 'Imagem poética super fácil de memorizar usando apenas 人, 山 e 海!',
    noteEn: 'Vivid imagery easy to remember using just 人, 山, and 海!'
  },
  {
    id: 'p-41', cat: 'chengyu', hsk: 5,
    s: '温故知新',
    t: '溫故知新',
    p: 'wēn gù zhī xīn',
    pt: 'Revisar o antigo para compreender o novo.',
    en: 'Review the old to gain new insights.',
    litPt: 'Aquecer o antigo, conhecer o novo.',
    litEn: 'Warm the old, know the new.',
    notePt: 'Ensinamento de Confúcio (论语) — exatamente a filosofia da revisão espaçada SRS!',
    noteEn: 'Confucius teaching (Analects) — the exact philosophy behind SRS review!'
  },
  {
    id: 'p-42', cat: 'chengyu', hsk: 4,
    s: '半途而废',
    t: '半途而廢',
    p: 'bàn tú ér fèi',
    pt: 'Desistir no meio do caminho.',
    en: 'Give up halfway.',
    litPt: 'Meio caminho e abandonar.',
    litEn: 'Halfway road and quit.',
    notePt: 'Usado para se motivar: "学习中文不要半途而废!" (Não desista no meio do caminho!).',
    noteEn: 'Often used as encouragement: "不要半途而废!" (Don’t quit halfway!).'
  }
];
