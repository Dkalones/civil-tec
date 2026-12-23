export const EVENT = {
  shortName: "CivilTec",
  name: "Congresso de Tecnologia em Construções",
  editionLabel: "Edição 2027",
  dateLabel: "3 a 6 de maio de 2027",
  dateShort: "03 — 06 MAI 2027",
  startISO: "2027-05-03T08:00:00-03:00",
  endISO: "2027-05-06T18:00:00-03:00",
  city: "Araruna · Paraíba",
  venue: "Campus VIII · Prof.ª Maria da Penha (CCTS/UEPB)",
  address: "Av. Cel. Pedro Targino, s/n · Centro, Araruna — PB, 58233-000",
  email: "civitecuepb.pb@gmail.com",
  instagram: "@civiltec.uepb",
  instagramUrl: "https://www.instagram.com/civiltec.uepb/",
  whatsapp: "83 99852-1803",
  whatsappUrl: "https://wa.me/5583998521803",
  issn: "2965-789X",
  map: { lat: -6.535202, lng: -35.7324759 },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.+Cel.+Pedro+Targino%2C+s%2Fn%2C+Centro%2C+Araruna+-+PB%2C+58233-000",
  images: {
    hero: "https://media.db.com/images/public/6afdc4a9cf978caf479dc410/507689db9_generated_82f0fc1d.png",
    concrete:
      "https://media.db.com/images/public/6afdc4a9cf978caf479dc410/130f87d26_generated_2a0ef90e.png",
    venue:
      "/assets/civiltec/campus-ccts-araruna.webp",
  },
};

export const STATS = [];

export const PILLARS = [
  "Conteúdo técnico aplicado ao canteiro",
  "Networking com empresas e profissionais",
  "Prática em campo com visitas técnicas",
  "Troca de conhecimento e experiências",
];

export const SPEAKERS = [
  {
    id: "marcelo-franca",
    name: "Marcelo França",
    role: "Engenheiro Civil · Mestre em Estruturas",
    org: "UFPE · Ministério Público Federal",
    credentials: "Professor e perito de carreira do Ministério Público Federal.",
    bio: "Mestre em Estruturas pela Universidade Federal de Pernambuco (UFPE), com 25 anos de experiência em consultorias e projetos na área de Engenharia Estrutural.",
    image: "/assets/palestrantes/marcelo%20fran%C3%A7a.jpeg",
    status: "Primeiro palestrante confirmado",
  },
  {
    id: "aline-nobrega",
    name: "Aline Nóbrega",
    role: "Engenheira Civil · Doutora em Engenharia Civil",
    org: "UFCG · UFPB · UFPE",
    credentials: "Professora da UFCG, orientadora de mestrado e doutorado e líder do grupo de pesquisa Estruturas e Materiais.",
    bio: "Engenheira Civil pela UFPB, mestre em Engenharia Urbana e doutora em Engenharia Civil pela UFPE. Realizou um ano de experiência acadêmica na University of Illinois, nos Estados Unidos. Também atua como vice-coordenadora do GT Argamassa da ANTAC (2026–2028).",
    image: "/assets/palestrantes/foto-ana-maria-nobrega.svg",
    status: "Segunda palestrante confirmada",
  },
  {
    id: "wilson-cartaxo",
    name: "Wilson Cartaxo",
    role: "Engenheiro Civil · Doutor em Engenharia Civil",
    org: "Concresolo · Copesolos",
    credentials: "MBA em Gestão Empresarial pela FGV e premiado pela Fundação Getulio Vargas.",
    bio: "Engenheiro Civil pela UFPB, mestre em Geotecnia pela USP e doutor em Engenharia Civil pela UFPE. Atua como diretor técnico da Concresolo Consultoria em Concreto e Solos e da Copesolo Estacas e Fundações, nas áreas de concretos, solos, estacas e fundações.",
    image: "/assets/palestrantes/foto%20wilson%20cartaxo.jpeg",
    status: "Terceiro palestrante confirmado",
  },
  {
    id: "cicero-fellipe-diniz-de-santana",
    name: "Cícero Fellipe Diniz de Santana",
    role: "Engenheiro Sanitarista e Ambiental · Doutor em Engenharia Civil e Ambiental",
    org: "UFCG · CCTA · LIDAS",
    credentials: "Professor da UFCG, campus Pombal, e coordenador do Laboratório de Inteligência de Dados Aplicada à Sustentabilidade (LIDAS).",
    bio: "Engenheiro Sanitarista e Ambiental pela UEPB, especialista em Engenharia de Segurança do Trabalho, mestre e doutor em Engenharia Civil e Ambiental pela UFCG. É professor da UFCG, campus Pombal, e coordenador do LIDAS, com atuação em recursos hídricos, geotecnologias, inteligência artificial e sustentabilidade.",
    image: "/assets/palestrantes/card-cicero-fellipe-santana.png",
    status: "Quarto palestrante confirmado",
  },
  {
    id: "luara-lopes",
    name: "Luara Lopes",
    role: "Engenheira Civil · Doutora em Engenharia Civil",
    org: "UFBA · UFPB · ARCE-UFPB",
    credentials: "Professora Adjunta da UFPB, coordenadora do grupo ARCE-UFPB, da Célula BIM da UFPB e do laboratório MIMEE.",
    bio: "Engenheira Civil pela UFBA, mestre e doutora em Engenharia Civil pela mesma instituição, com experiências acadêmicas na Western Kentucky University e na Universidade de Purdue. Atua em Construção 4.0, BIM, transformação digital, construção enxuta e gestão sustentável de obras.",
    image: "/assets/palestrantes/Captura%20de%20tela%202026-12-15%20163150.png",
    status: "Quinta palestrante confirmada",
  },
  {
    id: "andre-agra",
    name: "André Agra",
    role: "Engenheiro Civil · Mestre em Engenharia de Transportes",
    org: "UFPB · TCE-PB",
    credentials: "Auditor de Controle Externo do Tribunal de Contas do Estado da Paraíba e professor de pós-graduação.",
    bio: "Engenheiro Civil e mestre em Engenharia de Transportes pela UFPB, mestre em Ciências das Religiões e doutorando em Administração Pública e Gênero pela Universidade de Salamanca. Possui experiência internacional em Cidades Inteligentes e atuação na gestão pública de Campina Grande, com passagem pelas Secretarias de Obras e de Planejamento, Gestão e Transparência.",
    image: "/assets/palestrantes/andr%C3%A9.png",
    status: "Sexto palestrante confirmado",
  },
  {
    id: "ana-leticia",
    name: "Ana Letícia",
    role: "Engenheira Civil · Mestre em Engenharia Civil e Ambiental · Doutoranda em Engenharia Civil",
    org: "UFCG · UFPE",
    credentials: "Mestre em Engenharia Civil e Ambiental pela Universidade Federal de Campina Grande (UFCG) e doutoranda em Engenharia Civil pela Universidade Federal de Pernambuco (UFPE), na área de Transportes e Gestão das Infraestruturas Urbanas.",
    bio: "Possui experiência acadêmica e profissional nas áreas de mobilidade urbana sustentável, planejamento urbano, políticas públicas e engenharia de transportes. Atua em pesquisas relacionadas aos Objetivos de Desenvolvimento Sustentável (ODS) e à Agenda 2030, participando de projetos de pesquisa do CNPq voltados aos desafios da mobilidade nas cidades brasileiras. Sua trajetória inclui experiências em projetos de requalificação de encostas urbanas, aeroportos, CAD/BIM e gestão e supervisão de projetos de engenharia, com destaque para sua atuação no Projeto de Integração do Rio São Francisco.",
    image: "/assets/palestrantes/ana%20leticia.png",
    status: "Oitava palestrante confirmada",
  },
  {
    id: "lara-pereira",
    name: "Lara Pereira",
    role: "Engenheira Civil · Mestre e doutoranda em Engenharia Civil e Ambiental",
    org: "UNIFSM · UFCG",
    credentials: "Experiência na docência do ensino superior e atuação em pesquisas sobre infraestrutura de transportes.",
    bio: "Engenheira Civil pelo UNIFSM, mestre e doutoranda em Engenharia Civil e Ambiental pela UFCG. Atua na docência e pesquisa em infraestrutura de transportes, geotecnia e pavimentação, com foco em soluções sustentáveis e inovação na engenharia rodoviária.",
    image: "/assets/palestrantes/lara.png",
    status: "Sétima palestrante confirmada",
  },
];

export const AGENDA_DAYS = [
  { id: "dia-1", label: "Dia 1", date: "03 mai" },
  { id: "dia-2", label: "Dia 2", date: "04 mai" },
  { id: "dia-3", label: "Dia 3", date: "05 mai" },
  { id: "dia-4", label: "Dia 4", date: "06 mai" },
];

export const AGENDA_TYPES = [
  { id: "todos", label: "Tudo" },
  { id: "palestra", label: "Palestras" },
  { id: "minicurso", label: "Minicursos" },
  { id: "visita", label: "Visitas" },
  { id: "competicao", label: "Competições" },
  { id: "social", label: "Social" },
];

export const AGENDA = [];

// Cadastro dos minicursos será preenchido com as informações oficiais da organização.
export const MINICOURSES = [];

export const TICKETS = [];

export const SUBMISSION_DEADLINES = [];

export const SUBMISSION_AREAS = [];

export const SUBMISSION_RULES = [];

export const FAQ = [
  {
    q: "Como faço minha inscrição?",
    a: "Pelo formulário de inscrição do site. Você preenche nome, e-mail, CPF, categoria e instituição. Depois do envio, aguarde a confirmação da comissão organizadora e as instruções oficiais de pagamento.",
  },
  {
    q: "Recebo certificado de participação?",
    a: "Sim. O certificado é emitido para quem tiver no mínimo 75% de presença nas atividades e fica disponível após o encerramento do congresso, com carga horária discriminada por atividade.",
  },
  {
    q: "Posso pedir reembolso?",
    a: "Pela política padrão da Sympla, o comprador pode solicitar o cancelamento e o reembolso em até 7 dias corridos a partir da data da compra. A solicitação deve ser feita diretamente pela conta Sympla, em “Meus Ingressos”, seguindo as orientações da plataforma.",
  },
  {
    q: "Há alimentação no local?",
    a: "O campus conta com refeitório e lanchonetes com preços acessíveis. Também há restaurantes nas proximidades.",
  },
  {
    q: "Como funciona o credenciamento?",
    a: "O credenciamento abre uma hora antes da primeira atividade de cada dia, na entrada do Campus VIII. Leve um documento com foto e o comprovante de inscrição.",
  },
  {
    q: "As vagas de minicurso são garantidas?",
    a: "Não. Cada minicurso oferece 25 vagas. A escolha é feita por ordem de chegada no momento do credenciamento, com prioridade para quem tem o plano com minicurso.",
  },
  {
    q: "Posso submeter trabalho sem estar inscrito?",
    a: "A submissão é aberta a todos, mas a publicação nos anais exige que ao menos um dos autores esteja com inscrição confirmada.",
  },
];

export const SPONSOR_TIERS = [
  { tier: "Diamante", slots: 1, note: "Cota principal do congresso" },
  { tier: "Ouro", slots: 2, note: "Patrocínio de atividade" },
  { tier: "Prata", slots: 3, note: "Apoio institucional" },
  { tier: "Apoio", slots: 4, note: "Universidades e entidades" },
];

export const VENUE_TIPS = [
  {
    title: "De carro",
    text: "Acesso pela PB-111, seguindo a sinalização para o Campus VIII da UEPB. Há estacionamento no campus durante o evento.",
  },
  {
    title: "De ônibus",
    text: "O terminal rodoviário de Araruna fica a 10 minutos do campus. Linhas urbanas passam na entrada do Campus VIII.",
  },
  {
    title: "De avião",
    text: "Os aeroportos mais próximos são Campina Grande e João Pessoa, com traslado rodoviário até Araruna.",
  },
];