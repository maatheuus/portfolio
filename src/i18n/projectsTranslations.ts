export const projectsPt: Record<
  string,
  {
    title: string;
    tagline: string;
    role?: string;
    shortChallenge: string;
    shortSolution: string;
    challenge: string;
    solution: string;
    features: string[];
  }
> = {
  'arcana-docs': {
    title: 'Arcana Docs • Interface Editorial, Motion 3D e Tipografia de Leitura',
    tagline:
      'Motion 3D tátil, sistema visual editorial e tipografia fundamentada em neurociência da leitura.',
    role: 'Engenheiro Front-End',
    shortChallenge:
      'A maioria das aplicações web interativas cai em dois extremos: ou vira um dashboard genérico de cards arredondados, ou abusa de animações que sacrificam legibilidade. Eu queria construir uma interface editorial em que interação 3D tátil e conforto de leitura longa se reforçassem.',
    shortSolution:
      'Astro 5 SSG com ilhas React 19, TypeScript, Tailwind CSS v4 e Motion. Reúne física 3D arrastável com inércia, transição de tema claro/escuro medida direto no DOM, layout autoral em réguas e fontes locais escolhidas com base em neurociência da leitura.',
    challenge:
      'Projetos web interativos costumam puxar para dois lados opostos: ou ficam com cara de template genérico cheio de caixas arredondadas e sombras pesadas, ou carregam animações chamativas que atrapalham a leitura, travam o scroll no toque e cansam a vista em poucos minutos.\n\nEu queria construir uma aplicação de consulta densa em texto que tivesse a presença de um anuário impresso em movimento. Isso exigiu tratar animação como feedback físico — não enfeite —, reduzir a interface a hierarquia tipográfica e réguas de 1px/2px, e escolher cada fonte, largura de linha e polaridade de cor pensando em como o olho realmente decodifica texto em tela.',
    solution:
      'O Arcana Docs roda em Astro 5 (SSG) com React 19 hidratado apenas em ilhas interativas isoladas, mantendo as páginas estáticas leves enquanto dá controle total às animações mais complexas.\n\nO sistema de motion combina Motion (Framer Motion), transformações CSS 3D e a View Transitions API. Um componente reutilizável FlippableCard3D acompanha o ponteiro em 1:1 ao segurar e arrastar, calcula a velocidade do gesto para aplicar inércia, encaixa com física de mola no múltiplo de 180° mais próximo, desloca um reflexo especular dinâmico sobre a superfície e desambigua gestos com touch-pan-y para nunca bloquear o scroll vertical no celular. Ao alternar entre modo claro e escuro, uma transição coreografada lê as coordenadas reais da carta no DOM e seu ângulo na matriz CSS (getBoundingClientRect + atan2), levanta o elemento direto do layout e executa um flip 3D de Sol para Lua sincronizado com a troca de tema. Todas as animações respeitam prefers-reduced-motion via useReducedMotion().\n\nNo visual, a interface segue um sistema editorial rígido: cantos retos (0px), réguas de 1px e 2px no lugar de caixas aninhadas, zero pílulas decorativas e duas paletas de baixo cansaço visual — Papel Algodão (#F6F3EB) no claro e Ardósia Mineral (#171F1F) no escuro, sem branco nem preto puros.\n\nA tipografia foi pesquisada e documentada com foco em neurociência da leitura e carga cognitiva: Atkinson Hyperlegible Next Variable (Braille Institute) conduz corpo e UI para reduzir crowding visual e diferenciar glifos ambíguos (I/l/1, O/0, b/d/p/q); Newsreader Variable com eixo óptico ativo (opsz) fica restrita a títulos H1 e citações, evitando hastes finas que sofrem halation no modo escuro; e Atkinson Hyperlegible Mono cuida de dados numéricos tabulares com zero pontilhado nativo. Os textos longos ficam travados em medida de 66ch, o modo escuro abre o line-height e aplica leve tracking para compensar a halação, e todos os subsets de fonte são servidos localmente via @fontsource sem CLS. O app também é entregue como PWA instalável offline com Service Worker versionado por build.',
    features: [
      'Física 3D arrastável com rastreamento 1:1 de ponteiro, inércia de gesto, reflexo dinâmico e snap em 180° por mola',
      'Transição coreografada claro/escuro lendo coordenadas reais no DOM e rotação da matriz CSS',
      'Coreografia interativa de baralho em leque/pilha, Astro View Transitions e respeito a prefers-reduced-motion',
      'Sistema visual editorial baseado em réguas 1px/2px, geometria 0px e paletas Papel Algodão / Ardósia Mineral',
      'Stack tipográfica guiada por neurociência da leitura (Atkinson Hyperlegible Next/Mono + Newsreader Variable locais)',
      'Medida de leitura em 66ch e calibração de entrelinha/tracking no modo escuro contra halação',
      'Arquitetura de Ilhas em Astro 5 com React 19, TypeScript strict, Tailwind CSS v4 e PWA instalável offline',
    ],
  },
  vegcom: {
    title: 'Vegcom • Plataforma de Receitas Veganas e Vegetarianas',
    tagline:
      'Uma plataforma full-stack que une comunidade, culinária à base de plantas e diversão.',
    shortChallenge:
      'A maioria dos sites de receitas trata a culinária à base de plantas como um nicho. Eu queria construir algo que parecesse feito sob medida para isso — com ferramentas de busca e filtro de verdade, perfis pessoais e um feed de comunidade que não fosse apenas um complemento.',
    shortSolution:
      'Frontend em Next.js 15, backend em NestJS, Prisma + PostgreSQL. O sistema de receitas tem filtros avançados, favoritos e criação de texto rico. Os perfis têm personalidade. Há um chat de IA com Gemini e Stripe integrado para um futuro plano premium.',
    challenge:
      'A maioria das plataformas de receitas não foi realmente construída para veganos — foram construídas para todo mundo, com um filtro vegano colado por cima. Eu queria construir algo em que o produto inteiro assumisse a base vegetal como padrão. Isso significou pensar de verdade em busca e filtragem (tipo de refeição, tempo de preparo, dificuldade), construir perfis que refletissem uma identidade culinária em vez de apenas um nome de usuário, e criar um feed de comunidade onde as pessoas realmente quisessem postar. Além disso, eu queria espaço para crescer: um modelo de assinatura, um assistente de IA, ferramentas de moderação. Fazer tudo isso parecer coerente, em vez de encaixado à força, foi o verdadeiro desafio de design.',
    solution:
      'O frontend é Next.js 15 com o App Router, TypeScript em todo o projeto, Tailwind CSS v4 para estilização e TanStack Query para estado do servidor. O backend é NestJS com Prisma e PostgreSQL. A autenticação é baseada em JWT com interceptors no cliente Axios, de forma que o gerenciamento de tokens fica invisível para os componentes.\n\nO sistema de receitas suporta busca full-text, filtragem com múltiplos parâmetros, upload de imagens via Cloudinary, um editor de texto rico Tiptap para instruções passo a passo, e reordenação por drag-and-drop com dnd-kit. As receitas passam por um fluxo de revisão antes de serem publicadas.\n\nOs perfis de usuário têm duas seções personalizadas — uma para as receitas publicadas, outra para os favoritos salvos — com textos e estados vazios distintos para dar personalidade à interface em vez de apenas tabelas em branco.\n\nO feed da comunidade suporta três tipos de post (posts, recursos e anúncios), comentários aninhados, curtidas e salvamentos. Ele usa estado de aba mantido em React state em vez de parâmetros de URL, para evitar reexecuções desnecessárias de middleware a cada troca de aba.\n\nO chat de IA roda no Gemini. Cada sessão é isolada, e o histórico da conversa é buscado no banco de dados e enviado de volta ao modelo a cada requisição — o Gemini não tem estado de sessão persistente, então essa reconstrução acontece no servidor. Os limites de tokens são ajustados de acordo com o plano de assinatura.\n\nO Stripe está integrado para gerenciamento de assinaturas: sessões de checkout, o portal do cliente, e um webhook que atualiza o plano do usuário no backend.',
    features: [
      'Criação de receitas com texto rico, upload de imagens e reordenação de passos por drag-and-drop',
      'Busca avançada com filtros por tipo de refeição, tempo de preparo, dificuldade e categoria',
      'Perfis de usuário com receitas publicadas e favoritos salvos',
      'Feed de comunidade com posts, comentários aninhados, curtidas e salvamentos',
      'Chat de IA com Gemini e histórico de conversa por sessão',
      'Autenticação JWT com interceptors do Axios',
      'Checkout e gerenciamento de assinaturas com Stripe',
      'Sistema de notificações com contagem de não lidas em polling',
    ],
  },
  'meeting-transcriber': {
    title: 'Transcriber* • Gravador de Reuniões Local-First com Notas de IA',
    tagline:
      'Grave a conversa. Preserve o contexto. Transforme-o em trabalho que sobrevive à próxima reunião.',
    shortChallenge:
      'Decisões importantes ficam enterradas em uma hora de áudio e somem antes da próxima call. Eu queria que o registro útil continuasse pesquisável e sob o controle de quem participou.',
    shortSolution:
      'Um app desktop em Electron, React e TypeScript. Ele grava microfone e áudio do sistema, guarda as reuniões em SQLite local, usa Deepgram para transcrever e Gemini para resumos, itens de ação e perguntas sobre a transcrição.',
    challenge:
      'A reunião termina, a gravação vai para algum lugar e as decisões que importam começam a se perder. Rever tudo toma tempo. Um resumo genérico não basta quando alguém precisa reencontrar uma discussão específica, confirmar um combinado ou transformar aquilo em uma tarefa.\n\nA maior parte das ferramentas resolve isso tornando a gravação e o histórico parte de um serviço de terceiros. Eu queria uma alternativa desktop-first: os arquivos de áudio, a biblioteca de reuniões, a transcrição e o índice de busca ficam na máquina da pessoa. Quando precisa de transcrição ou IA, ela usa as próprias chaves de provedor.',
    solution:
      'O Transcriber* é construído com Electron 39, electron-vite, React 19 e TypeScript. O processo principal do Electron cuida do armazenamento e das integrações; a interface chega a ele por uma ponte de preload tipada, mantendo os recursos de desktop fora do renderer.\n\nO gravador combina a entrada do microfone com o áudio do sistema disponível e preserva um cronômetro contínuo ao pausar e retomar. Um controle flutuante mantém a gravação acessível enquanto a janela principal sai do caminho. Quando a captura termina, o Deepgram Nova-3 gera a transcrição com identificação de interlocutores, pontuação e formatação. Cada segmento é editável, o nome de um interlocutor pode ser corrigido em toda a reunião e uma linha leva o player de áudio direto ao momento correspondente.\n\nO Gemini trabalha a partir da transcrição — não do áudio — para gerar um resumo estruturado, extrair itens de ação marcáveis, responder perguntas sobre a reunião, sugerir título e tags e traduzir sem substituir o texto original. Os itens de ação ficam separados do resumo, então gerar de novo nunca apaga o que já foi concluído.\n\nA biblioteca local usa better-sqlite3 e SQLite FTS5 para deixar cada transcrição pesquisável, junto dos títulos das reuniões. Pastas, tags, fixação, lixeira recuperável e exportação para Markdown, texto simples, SRT, VTT ou JSON mantêm o registro útil depois que a call acaba.',
    features: [
      'Gravação de microfone e áudio do sistema, com pausa, retomada e controle flutuante',
      'Transcrição com Deepgram Nova-3, identificação de interlocutores, formatação e correções inline',
      'Resumos com Gemini, itens de ação marcáveis, perguntas à transcrição, nomeação, tags e tradução',
      'Segmentos editáveis que levam o player ao ponto correspondente do áudio',
      'Busca full-text nas transcrições locais com SQLite FTS5',
      'Pastas, tags, fixação, lixeira recuperável e exportação para Markdown, texto, SRT, VTT ou JSON',
    ],
  },
  'movie-life': {
    title: 'Movie Life • Explore e Favorite Filmes e Séries',
    tagline:
      'Uma plataforma full-stack para organizar seu universo pessoal de filmes e séries.',
    shortChallenge:
      'O TMDB tem ótimos dados, mas nenhuma memória do que você gostou. Eu queria construir a camada pessoal por cima — favoritos, listas para assistir, coisas que você realmente pode organizar.',
    shortSolution:
      'React + Node.js + MongoDB. O React Query cuida da parte assíncrona. A interface fica discreta para que navegar não pareça trabalho.',
    challenge:
      'O TMDB oferece um catálogo sólido, mas nada lembra das suas preferências. Construir a camada pessoal — autenticação, favoritos, listas para assistir — em cima de uma API de terceiros significa que cada pedaço de estado precisa ser intencional. A parte difícil não foi a busca; foi manter o estado local e remoto sincronizados sem que tudo parecesse lento.',
    solution:
      'Frontend em React com backend em Node.js e MongoDB para os dados do usuário. O React Query gerencia busca e cache para manter a interface ágil. Os usuários podem pesquisar títulos, marcar favoritos e organizar uma lista para assistir. A arquitetura mantém a integração com o TMDB limpa e isolada, para que trocá-la ou estendê-la depois não exija mexer no resto do app.',
    features: [
      'Pesquise e explore um grande catálogo de filmes e séries',
      'Favorite e organize conteúdos em uma lista pessoal para assistir',
      'Experiência fluida no client-side com React Query',
      'Design limpo e responsivo',
      'Estrutura modular pensada para futuras extensões',
    ],
  },
  'book-life': {
    title: 'Book Life • Descubra e Salve Suas Leituras Favoritas',
    tagline:
      'Uma plataforma de leitura full-stack que permite explorar, favoritar e organizar livros sem esforço.',
    shortChallenge:
      'A API do Google Books oferece busca. Ela não lembra do que você gostou. Construir autenticação por cima e manter a sincronização de favoritos limpa foi o principal desafio.',
    shortSolution:
      'React, Node.js, MongoDB. Autenticação JWT com rotas protegidas. Tailwind para a interface. React Query para cache. Os favoritos sincronizam com seu perfil sem atrito.',
    challenge:
      'A API do Google Books cuida do catálogo, mas não existe conceito de usuário do outro lado. Encaixar autenticação e fazer os favoritos parecerem nativos — e não como uma funcionalidade colada em um widget de busca — exigiu uma coordenação cuidadosa entre o estado do JWT, o cache do React Query e a camada de API.',
    solution:
      'Frontend em React com uma API em Node.js/Express e MongoDB. A integração com o Google Books fica isolada atrás de uma camada de serviço. A autenticação JWT protege as rotas pessoais. O React Query cuida do cache para que os resultados de busca não desapareçam ao navegar. O Tailwind mantém a interface limpa sem complicar.',
    features: [
      'Busca de livros com a API do Google Books',
      'Autenticação de usuário com JWT e rotas protegidas',
      'Sistema de favoritos sincronizado com o perfil do usuário',
      'Busca e cache de dados otimizados com React Query',
    ],
  },
  'hotel-trillo': {
    title: 'Hotel Trillo • Plataforma de Busca de Hotéis no Brasil',
    tagline:
      'Um app front-end em JavaScript puro para explorar e favoritar hotéis por todo o Brasil.',
    shortChallenge:
      'Eu queria construir um app completo de busca e favoritos sem nenhum framework. JavaScript puro + MVC significa que cada decisão de arquitetura é intencional.',
    shortSolution:
      'HTML, Sass, JavaScript puro. O padrão MVC manteve o código organizado. Paginação, busca de hotéis, favoritos — tudo sem tocar em React ou qualquer biblioteca.',
    challenge:
      'Sem framework não há atalhos. Construir uma interface de busca e favoritos com paginação em JavaScript puro exige pensar você mesmo em estado, tratamento de eventos e atualizações do DOM. O padrão MVC evitou que tudo virasse uma pilha de event listeners, mas foi preciso um planejamento de verdade para acertar a separação.',
    solution:
      'HTML, CSS com Sass e JavaScript puro. O padrão MVC divide a lógica do modelo, a renderização do DOM e a coordenação do controller em camadas distintas. Busca de hotéis, paginação e favoritos funcionam sem uma única dependência. Foi um exercício deliberado para entender o que os frameworks realmente abstraem.',
    features: [
      'Funcionalidade de busca de hotéis com paginação',
      'Sistema de favoritos para hotéis preferidos',
      'Estruturado com o padrão MVC',
      'Construído inteiramente com JavaScript puro, HTML5 e Sass',
    ],
  },
};
