/* ═══════════════════════════════════════════════════════════
   CONTEÚDO — 21 Dias (dados completos + progresso por Supabase)
═══════════════════════════════════════════════════════════ */

var CAFE = (function () {

  var PHASES = [
    { id: 1, name: 'DESPERTAR',  subtitle: 'Quebrando a identidade limitante',        range: [1, 7]  },
    { id: 2, name: 'CONSTRUÇÃO', subtitle: 'Erguendo estrutura sobre nova fundação',  range: [8, 14] },
    { id: 3, name: 'ATIVAÇÃO',   subtitle: 'Integrando e declarando a nova versão',   range: [15,21] },
  ];

  var DAYS = [
    {
      id: 1, phase: 1,
      title: 'O Primeiro Gole',
      verse: { ref: 'ISAÍAS 43:19', text: 'Eis que faço coisa nova; agora brotará. Porventura não o sabereis?' },
      reflection: 'Toda transformação começa com uma decisão que ninguém vê. Antes do resultado visível, existe o instante silencioso em que você escolhe ser diferente do que foi ontem. Esse instante é hoje. Esse instante é esse café.',
      action: 'Reserve 10 minutos antes de qualquer tela. Com sua xícara, declare em voz alta quem você escolhe ser nesses 21 dias. Escreva uma frase: "Nesses 21 dias, escolho ser..."',
      declaration: 'Hoje começo o que será meu maior capítulo.',
    },
    {
      id: 2, phase: 1,
      title: 'A Anatomia do Compromisso',
      verse: { ref: 'PROVÉRBIOS 4:25', text: 'Que os teus olhos olhem para o que é reto, e que as tuas pálpebras se dirijam para o que está diante de ti.' },
      reflection: 'Comprometer-se não é fazer uma promessa. É fazer uma escolha que se renova a cada manhã, especialmente quando o humor não colabora. O compromisso verdadeiro existe exatamente onde a vontade falha — e é lá que o caráter se revela.',
      action: 'Escreva três razões profundas — não racionais, mas viscerais — pelas quais você precisa mudar agora. Não "quero melhorar". O que está em jogo se você não mudar?',
      declaration: 'Meu compromisso é maior do que meu humor de hoje.',
    },
    {
      id: 3, phase: 1,
      title: 'Silêncio Antes da Tempestade',
      verse: { ref: '1 REIS 19:12', text: 'E depois do fogo, uma voz mansa e delicada. — Deus não estava no vento, no terremoto, nem no fogo. Estava no silêncio.' },
      reflection: 'Você foi condicionado ao ruído. O silêncio te desconforta porque foi nele que suas maiores verdades tentaram falar — e você fugiu. A maturidade espiritual começa quando você aprende a habitar o vazio sem precisar preenchê-lo.',
      action: '5 minutos de silêncio absoluto antes do café. Sem música, telefone ou podcast. Apenas você, a xícara e o que está sendo construído dentro de você. Se surgir ansiedade, observe-a sem fugir.',
      declaration: 'No silêncio, ouço o que o barulho tem escondido de mim.',
    },
    {
      id: 4, phase: 1,
      title: 'A Identidade que Precede o Resultado',
      verse: { ref: 'ROMANOS 4:17', text: '...chama as coisas que não são como se fossem. — A fé opera na linguagem do ser, não do ter.' },
      reflection: 'Você não age conforme quem quer ser. Age conforme quem acredita que é. Toda tentativa de mudar comportamentos sem mudar identidade está destinada a falhar. Transformação real começa quando a identidade muda antes dos resultados aparecerem.',
      action: 'Reescreva sua identidade. Não "quero ser" — mas "eu sou". Escreva 5 afirmações de identidade no presente. Leia em voz alta, olhando no espelho, com a xícara na mão.',
      declaration: 'Sou quem escolho ser antes de ser o que o mundo pode ver.',
    },
    {
      id: 5, phase: 1,
      title: 'Disciplina como Ato de Amor Próprio',
      verse: { ref: 'HEBREUS 12:11', text: 'Nenhuma disciplina parece agradável no momento, mas dolorosa; depois, porém, produz fruto pacífico de justiça.' },
      reflection: 'Disciplina não é punição. É a declaração mais alta de respeito a si mesmo. Cada vez que você mantém o que prometeu a si mesmo, você se torna mais confiável aos seus próprios olhos. E quem não confia em si mesmo não pode ser confiado por mais ninguém.',
      action: 'Identifique um hábito que você prometeu a si mesmo e não manteve. Faça-o hoje — apenas hoje, não amanhã. A chave não é fazer perfeitamente. É fazer.',
      declaration: 'Cada ato de disciplina é um voto de confiança que dou a mim mesmo.',
    },
    {
      id: 6, phase: 1,
      title: 'Prosperidade como Responsabilidade',
      verse: { ref: 'DEUTERONÔMIO 8:18', text: 'Lembra-te do SENHOR, teu Deus, porque é ele que te dá força para adquirir riqueza, a fim de confirmar a sua aliança.' },
      reflection: 'A prosperidade não é um privilégio concedido aos especiais — é uma responsabilidade atribuída aos comprometidos. Quem compreende isso para de pedir permissão para crescer. Você foi criado para ser canal, não reservatório.',
      action: 'Defina o impacto que sua prosperidade vai gerar. Escreva: quando eu prosperar, quem vai ser beneficiado além de mim? Família, comunidade, causa? Esse propósito vai te mover quando a motivação faltar.',
      declaration: 'Prospero porque sou canal, não destino. O que flui por mim, transforma o que está ao meu redor.',
    },
    {
      id: 7, phase: 1,
      title: 'O Fim do Início',
      verse: { ref: 'JOSUÉ 1:9', text: 'Sê forte e corajoso; não te atemores, nem te espantes, porque o SENHOR, teu Deus, é contigo por onde quer que andares.' },
      reflection: 'Você chegou ao fim da primeira semana. Não por motivação — mas por decisão. Isso já te separa da maioria das pessoas que começam algo novo e abandonam nos primeiros dias. A persistência não é talento. É caráter. E você o demonstrou.',
      action: 'Registre o que mudou dentro de você nesses 7 dias. Não no externo — no interno. O que você vê diferente? O que você sente diferente? Escreva sem pressa. Esse registro é sagrado.',
      declaration: 'Quem termina a primeira semana já não é mais quem começou. Essa distância é real e eu a honro.',
    },
    {
      id: 8, phase: 2,
      title: 'A Mentalidade que Não Conhece Teto',
      verse: { ref: 'EFÉSIOS 3:20', text: 'Àquele que é poderoso para fazer infinitamente mais do que tudo quanto pedimos ou pensamos, segundo o poder que em nós opera.' },
      reflection: 'A maioria das pessoas limita o que pede a Deus pelo tamanho do que acredita merecer. Mas a promessa é inequívoca: Ele opera além dos seus pensamentos. O único teto é o da sua crença — e crenças se renovam a cada manhã em que você decide diferente.',
      action: 'Escreva um objetivo que você sempre considerou "grande demais para você". Ore sobre ele como se já fosse uma certeza. Não peça permissão — declare alinhamento.',
      declaration: 'Minha fé é maior do que meu medo de parecer ambicioso demais.',
    },
    {
      id: 9, phase: 2,
      title: 'Arquitetura do Dia Perfeito',
      verse: { ref: 'SALMOS 90:12', text: 'Ensina-nos a contar os nossos dias, para que alcancemos coração sábio.' },
      reflection: 'Ninguém se torna extraordinário por acidente. O dia de uma pessoa bem-sucedida não é mais longo — é mais intencional. Você não administra tempo; você administra decisões. E cada decisão tomada na manhã define a trajetória do dia inteiro.',
      action: 'Desenhe sua arquitetura de manhã ideal em 3 blocos inegociáveis: Espírito (oração, reflexão) · Mente (leitura, intenção) · Corpo (movimento). 10 minutos cada. Comece amanhã sem negociar.',
      declaration: 'Quem controla a manhã, controla o dia. Quem controla o dia, muda a vida.',
    },
    {
      id: 10, phase: 2,
      title: 'O Poder Sagrado do Não',
      verse: { ref: 'MATEUS 5:37', text: 'Seja, porém, o vosso falar: Sim, sim; Não, não. — Clareza de palavra é sinal de clareza de propósito.' },
      reflection: 'Cada "sim" que você dá ao que não importa é um "não" silencioso ao seu propósito. Pessoas sem foco não têm falta de capacidade — têm excesso de comprometimento com o errado. Clareza não é sobre adicionar. É sobre eliminar tudo que drena sem construir.',
      action: 'Liste 3 compromissos, hábitos ou dinâmicas que consomem sua energia sem retorno real. Para cada um, decida: eliminar, reduzir ou renegociar? Não deixe para amanhã — decida hoje.',
      declaration: "Meu 'não' é sagrado. Ele protege o 'sim' que realmente importa.",
    },
    {
      id: 11, phase: 2,
      title: 'A Arte de Não Depender do Humor',
      verse: { ref: 'FILIPENSES 4:11', text: 'Aprendi a estar contente em qualquer situação em que me encontre. — O contentamento não é passividade. É soberania emocional.' },
      reflection: 'Amadores esperam se sentir prontos. Pessoas extraordinárias agem independentemente de como se sentem. A disciplina não é motivada pelo humor — ela o transcende. A ação não é consequência do sentimento certo; ela é a causa dele.',
      action: 'Faça hoje uma tarefa importante que você vinha adiando porque "não estava no momento certo". Não espere a vontade chegar. Comece. Ela aparece depois — sempre aparece.',
      declaration: 'Ajo apesar de como me sinto. A ação é quem muda o sentimento — não o contrário.',
    },
    {
      id: 12, phase: 2,
      title: 'Visão Sem Pressa, Execução Sem Pausa',
      verse: { ref: 'HABACUQUE 2:3', text: 'Porque a visão tem seu tempo determinado; ela avança para o fim e não falhará; ainda que tarde, espera por ela.' },
      reflection: 'A pressa destrói visões porque força colheitas prematuras. Mas a passividade disfarçada de paciência é igualmente letal. O equilíbrio dos maduros: clareza total sobre o destino e movimento constante, sem ansiedade, no processo.',
      action: 'Revise seu objetivo principal desta jornada. Ele ainda ressoa com quem você está se tornando? Reafirme-o em voz alta. Depois defina a próxima ação concreta — não a próxima semana. Hoje.',
      declaration: 'Confio plenamente no tempo de Deus. E faço minha parte sem pausar.',
    },
    {
      id: 13, phase: 2,
      title: 'O Que Você Tolera, Você Ensina',
      verse: { ref: 'GÁLATAS 6:7', text: 'Não vos enganeis: Deus não se deixa escarnecer; pois aquilo que o homem semear, isso também ceifará.' },
      reflection: 'Cada padrão que você aceita em sua vida está ensinando ao universo o que pode te acontecer. A lei da semeadura não é punição — é espelho. Elevar seus padrões não é arrogância. É alinhamento com quem você foi chamado a ser.',
      action: 'Identifique um padrão baixo que você vem aceitando — em relacionamentos, finanças, saúde ou trabalho. Decida hoje qual é o novo padrão mínimo. Escreva-o. Assine embaixo.',
      declaration: 'Elevo meus padrões porque me recuso a ensinar o universo a me tratar abaixo do que mereço.',
    },
    {
      id: 14, phase: 2,
      title: 'O Marco dos Dois Terços',
      verse: { ref: '2 CRÔNICAS 15:7', text: 'Mas vós, sede fortes, e não desfaleçam as vossas mãos, pois haverá recompensa para o vosso trabalho.' },
      reflection: 'Este é o ponto onde a maioria abandona — não por falta de vontade, mas por falta de perspectiva. O entusiasmo do início já passou. O resultado final ainda não chegou. Você está exatamente no lugar onde o caráter se prova. E você ainda está aqui.',
      action: 'Celebre sem esperar o resultado final. Liste 5 transformações internas que já ocorreram nesses 14 dias. Perceba a distância real percorrida. Esse registro é a prova de que o processo funciona.',
      declaration: 'O que construo invisível hoje será visível e inegável amanhã.',
    },
    {
      id: 15, phase: 3,
      title: 'A Voz que Você Escolhe Ouvir',
      verse: { ref: 'JOÃO 10:27', text: 'As minhas ovelhas ouvem a minha voz; eu as conheço, e elas me seguem.' },
      reflection: 'Você está em constante guerra de narrativas internas. Sua mente produz histórias sobre quem você é e o que é possível para você — e a maioria dessas histórias foram escritas por outros. Aprender a identificar e seguir a voz certa é uma das habilidades mais raras e poderosas que existem.',
      action: 'Identifique a narrativa interna que mais te sabota. Escreva-a como ela realmente soa. Depois a reescreva com a voz de quem sabe que foi chamado para mais. Leia a nova versão em voz alta, 3 vezes.',
      declaration: 'Escolho deliberadamente qual voz vai guiar os meus próximos passos. E essa voz me chama para cima.',
    },
    {
      id: 16, phase: 3,
      title: 'O Dinheiro e a Espiritualidade Reconciliados',
      verse: { ref: '3 JOÃO 1:2', text: 'Amado, acima de tudo, desejo que te vá bem em tudo e que tenhas saúde, assim como bem vai à tua alma.' },
      reflection: 'A pobreza não é virtude. A prosperidade não é pecado. O que corrompeu tantas histórias não foi o dinheiro — foi o amor ao dinheiro acima do propósito. Quando você prospera com integridade e generosidade, o reino avança. Sua riqueza é um ato de obediência, não de orgulho.',
      action: 'Defina sua meta financeira para os próximos 12 meses — com número real. Ore sobre ela. Depois escreva 3 ações concretas que você fará esta semana na direção dessa meta.',
      declaration: 'Prospero com fé, trabalho e consciência. Isso não é ambição — é adoração em ação.',
    },
    {
      id: 17, phase: 3,
      title: 'Gratidão como Estratégia, Não Sentimento',
      verse: { ref: '1 TESSALONICENSES 5:18', text: 'Em tudo dai graças, porque esta é a vontade de Deus em Cristo Jesus para convosco.' },
      reflection: 'A gratidão não é uma emoção que você espera sentir. É uma disciplina que você pratica antes de sentir. Quem agradece antes de ver o resultado já opera no nível da fé ativa — e essa postura muda o que é possível receber.',
      action: 'Escreva 10 gratidões. As 7 primeiras por coisas já conquistadas. As 3 últimas por coisas que ainda não aconteceram, mas você acredita que vão. Escreva no tempo presente, como se já fossem reais.',
      declaration: 'Agradeço antes de ver porque minha fé precede minha vista — e isso muda o que eu atraio.',
    },
    {
      id: 18, phase: 3,
      title: 'Legado Antes do Fim',
      verse: { ref: 'PROVÉRBIOS 13:22', text: 'O homem bom deixa herança para os filhos de seus filhos.' },
      reflection: 'Legado não é o que você deixa depois de morrer. É o que você constrói enquanto vive. Cada decisão de hoje é um tijolo invisível no que as pessoas ao seu redor vão herdar — seus filhos, seus pares, sua comunidade.',
      action: 'Escreva uma carta para a pessoa que você será daqui a 5 anos. O que você espera que essa versão futura agradeça pelas decisões tomadas hoje? Seja específico. Seja honesto.',
      declaration: 'Construo hoje o que outros colherão amanhã. Isso não é obrigação — é propósito.',
    },
    {
      id: 19, phase: 3,
      title: 'A Presença que Transforma Ambientes',
      verse: { ref: 'GÊNESIS 39:2–3', text: 'O SENHOR era com José, e ele foi um homem bem-sucedido... E seu senhor viu que o SENHOR era com ele.' },
      reflection: 'Há pessoas que entram em um ambiente e o transformam apenas pela qualidade de sua presença. Isso não é carisma de palco — é o resultado de uma vida alinhada por dentro. Quando você está integrado, irradia sem esforço.',
      action: 'Identifique um ambiente onde sua presença não tem sido transformadora — trabalho, família, relacionamentos. O que precisa mudar em você — não no ambiente — para que isso mude?',
      declaration: 'Onde eu estou, algo muda. Não porque eu forço — porque eu escolhi ser presença.',
    },
    {
      id: 20, phase: 3,
      title: 'A Véspera da Nova Versão',
      verse: { ref: 'ISAÍAS 40:31', text: 'Os que esperam no SENHOR renovarão as suas forças; subirão com asas como águias; correrão e não se cansarão.' },
      reflection: 'Você está a um dia de completar algo que a maioria nunca termina. Mas o real prêmio não é um certificado — é a pessoa que você se tornou no processo. Essa versão de você não existia há 20 dias. Perceba a distância. Honre-a em silêncio.',
      action: 'Releia suas anotações de todos os dias anteriores. Perceba a distância percorrida. Prepare-se para o último dia como se fosse uma cerimônia — porque é.',
      declaration: 'Amanhã não concluo 21 dias. Inauguro a forma definitiva de viver que escolhi construir.',
    },
    {
      id: 21, phase: 3,
      title: 'O Dia Depois de Hoje',
      verse: { ref: 'JEREMIAS 29:11', text: 'Porque eu sei os pensamentos que tenho a vosso respeito, diz o SENHOR; pensamentos de paz e não de mal, para vos dar um futuro e uma esperança.' },
      reflection: 'Este não é o último dia. É o primeiro dia da sua nova base. O que você construiu aqui não era sobre 21 dias — era sobre provar a si mesmo que é capaz de honrar um compromisso com quem importa mais: você mesmo, diante de Deus. E você provou.',
      action: 'Defina 3 hábitos desta jornada que você carregará para sempre. Compartilhe sua trajetória com alguém de confiança. Declare sua nova identidade em voz alta, com a xícara na mão.',
      declaration: 'Cheguei ao final e percebi: não terminei. Apenas aprendi a começar do lugar certo — todos os dias.',
    },
  ];

  var progressCache = {};
  var progressCacheUserId = null;

  function getDay(id) {
    return DAYS.find(function(d){ return d.id === id; }) || null;
  }

  function getPhase(id) {
    if (id <= 7) return PHASES[0];
    if (id <= 14) return PHASES[1];
    return PHASES[2];
  }

  async function getProgress(forceRefresh) {
    if (!window.CafeSupabase || !CafeSupabase.isConfigured()) {
      return {};
    }

    var user = await CafeSupabase.getUser();
    if (!user) {
      progressCache = {};
      progressCacheUserId = null;
      return {};
    }

    if (!forceRefresh && progressCacheUserId === user.id) {
      return progressCache;
    }

    var response = await CafeSupabase.client
      .from('progress')
      .select('day, completed, audio_position, updated_at')
      .eq('user_id', user.id)
      .order('day', { ascending: true });

    if (response.error) {
      throw response.error;
    }

    progressCache = {};
    (response.data || []).forEach(function(row) {
      progressCache[row.day] = {
        completed: !!row.completed,
        audio_position: Number(row.audio_position || 0),
        updated_at: row.updated_at || null,
      };
    });
    progressCacheUserId = user.id;
    return progressCache;
  }

  async function upsertProgress(dayId, patch) {
    if (!window.CafeSupabase || !CafeSupabase.isConfigured()) {
      throw new Error('Supabase não configurado.');
    }

    var user = await CafeSupabase.getUser();
    if (!user) {
      throw new Error('Usuário não autenticado.');
    }

    var existing = (await getProgress())[dayId] || {};
    var payload = {
      user_id: user.id,
      day: dayId,
      completed: patch.completed !== undefined ? !!patch.completed : !!existing.completed,
      audio_position: patch.audio_position !== undefined
        ? Number(patch.audio_position || 0)
        : Number(existing.audio_position || 0),
      updated_at: new Date().toISOString(),
    };

    var response = await CafeSupabase.client
      .from('progress')
      .upsert(payload, { onConflict: 'user_id,day' })
      .select('day, completed, audio_position, updated_at')
      .single();

    if (response.error) {
      throw response.error;
    }

    progressCache[dayId] = {
      completed: !!response.data.completed,
      audio_position: Number(response.data.audio_position || 0),
      updated_at: response.data.updated_at || null,
    };
    progressCacheUserId = user.id;
    return progressCache[dayId];
  }

  async function markComplete(dayId) {
    return upsertProgress(dayId, { completed: true });
  }

  async function isCompleted(dayId) {
    var progress = await getProgress();
    return !!(progress[dayId] && progress[dayId].completed);
  }

  async function isUnlocked(dayId) {
    if (dayId === 1) return true;
    return isCompleted(dayId - 1);
  }

  async function totalCompleted() {
    var progress = await getProgress();
    return Object.keys(progress).filter(function(dayId) {
      return progress[dayId] && progress[dayId].completed;
    }).length;
  }

  async function currentDay() {
    var done = await totalCompleted();
    return Math.min(done + 1, 21);
  }

  async function saveAudioPos(dayId, sec) {
    return upsertProgress(dayId, { audio_position: sec });
  }

  async function getAudioPos(dayId) {
    var progress = await getProgress();
    return progress[dayId] ? Number(progress[dayId].audio_position || 0) : 0;
  }

  // ── Utilitários ────────────────────────────────────────
  function pad(n) { return String(n).padStart(2, '0'); }

  function toast(msg, isErr) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'on' + (isErr ? ' error' : '');
    clearTimeout(el._t);
    el._t = setTimeout(function(){ el.className = ''; }, 3200);
  }

  function hideOverlay() {
    var ov = document.getElementById('overlay');
    if (!ov) return;
    ov.classList.add('out');
    setTimeout(function(){ if(ov.parentNode) ov.parentNode.removeChild(ov); }, 600);
  }

  // ── URLs dos áudios ────────────────────────────────────
  // Substitua pelas URLs reais dos seus áudios hospedados
  // (Supabase Storage, AWS S3, Google Drive, etc.)
  var AUDIO_URLS = {
    1:  'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-01.mp3', 2:  'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-02.mp3', 3:  'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-03.mp3', 4:  'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-04.mp3', 5:  'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-05.mp3', 6:  'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-06.mp3', 7:  'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-07.mp3',
    8:  'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-08.mp3', 9:  'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-09.mp3', 10: 'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-10.mp3', 11: 'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-11.mp3', 12: 'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-12.mp3', 13: 'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-13.mp3', 14: 'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-14.mp3',
    15: 'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-15.mp3', 16: 'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-16.mp3', 17: 'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-17.mp3', 18: 'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-18.mp3', 19: 'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-19.mp3', 20: 'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-20.mp3', 21: 'https://gbffahowbarhulwqnwzb.supabase.co/storage/v1/object/public/audios/dia-21.mp3',
  };

  return {
    DAYS: DAYS,
    PHASES: PHASES,
    AUDIO_URLS: AUDIO_URLS,
    getDay: getDay,
    getPhase: getPhase,
    getProgress: getProgress,
    markComplete: markComplete,
    isCompleted: isCompleted,
    isUnlocked: isUnlocked,
    totalCompleted: totalCompleted,
    currentDay: currentDay,
    saveAudioPos: saveAudioPos,
    getAudioPos: getAudioPos,
    pad: pad,
    toast: toast,
    hideOverlay: hideOverlay,
  };
})();
