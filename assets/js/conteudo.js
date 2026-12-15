/* =============================================================
   CONTEÚDO EDITÁVEL DO SITE ACABARTE
   Para atualizar obras e depoimentos, edite só este arquivo.
   As fotos ficam em assets/img/ (de preferência .webp ou .jpg,
   com até 1600 px de largura).
   ============================================================= */

/* WhatsApp do Sérgio (só números, com 55 + DDD) */
const WHATSAPP = "5531982028982";

/* Mensagem que já aparece escrita quando o cliente abre o WhatsApp */
const MENSAGEM_WHATSAPP = "Olá, Sérgio! Vim pelo site da ACABARTE e gostaria de conversar sobre uma obra.";

/* -------------------------------------------------------------
   OBRAS (portfólio)
   Cada obra é um bloco { ... }. A primeira foto da lista é a capa.
   Use as iniciais do cliente no nome (ex.: "Projeto F&F").
   ilustrativa: true  → mostra o aviso "Imagens ilustrativas".
   aviso: texto livre que aparece no lugar desse aviso (opcional).
   Quando chegarem as fotos reais, troque as fotos e mude para false.
   ------------------------------------------------------------- */
const OBRAS = [
  {
    nome: "Projeto F&F",
    local: "Condomínio Gran Royalle · Casa Branca, Brumadinho",
    descricao: "Residência em condomínio executada pela equipe ACABARTE, com acompanhamento de perto em todas as etapas da obra.",
    fotos: [
      { arquivo: "casa.webp", legenda: "Projeto F&F · fachada (imagem ilustrativa do projeto)" },
      { arquivo: "ff-obra-1.jpg", legenda: "Estrutura e lajes concluídas · vista aérea" },
      { arquivo: "ff-obra-2.jpg", legenda: "Estrutura em concreto aparente" },
      { arquivo: "ff-obra-3.jpg", legenda: "Fachada e acesso em execução" },
      { arquivo: "ff-obra-4.jpg", legenda: "Área interna: gesso e preparação do piso" },
      { arquivo: "ff-obra-5.jpg", legenda: "Fachada em fase final de acabamento" }
    ],
    ilustrativa: false,
    aviso: "Fachada: imagem ilustrativa do projeto. Demais fotos: registros reais da obra.",
    /* Depoimento que acompanha esta obra (opcional).
       foto: coloque o arquivo em assets/img/ (quadrado, ~300 px). Sem foto, aparecem as iniciais. */
    depoimento: {
      texto: "O Sérgio é um profissional muito competente, dedicado e responsável. Conduziu a nossa obra com organização e sempre com muita preocupação com a qualidade de cada serviço.",
      nome: "Flávio Izac",
      detalhe: "Proprietário · Projeto F&F",
      foto: "flavio-izac.jpg"
    }
  }
  /* MODELO PARA A PRÓXIMA OBRA (tire as barras e o asterisco para ativar):
  ,{
    nome: "Projeto A&B",
    local: "Condomínio ... · Piedade do Paraopeba, Brumadinho",
    descricao: "Construção completa, da fundação ao acabamento.",
    fotos: [
      { arquivo: "obra-ab-1.webp", legenda: "Fachada" },
      { arquivo: "obra-ab-2.webp", legenda: "Área gourmet" }
    ],
    ilustrativa: false
  }
  */
];

/* -------------------------------------------------------------
   DEPOIMENTOS
   A seção "O que dizem nossos clientes" só aparece no site
   quando houver pelo menos um depoimento aqui.
   Use somente depoimentos reais, com autorização do cliente.
   ------------------------------------------------------------- */
const DEPOIMENTOS = [
  /* MODELO (tire as barras e o asterisco para ativar):
  {
    texto: "O Sérgio cuidou de tudo, do começo ao fim. O acabamento ficou impecável.",
    nome: "Fulano de Tal",
    obra: "Casa em Casa Branca, Brumadinho"
  },
  */
];
