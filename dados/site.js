/* =====================================================================
   ATELIÊ CRIATIVA: CONTEÚDO DO SITE
   =====================================================================

   Este é o ÚNICO arquivo que você precisa editar para mudar o site.
   Fotos, preços, produtos, abas do catálogo, textos, WhatsApp, redes e
   depoimentos ficam todos aqui. O passo a passo está no COMO-EDITAR.md.

   REGRAS DE OURO (leia antes de editar):

   1. Mude só o que está ENTRE AS ASPAS "assim".
      Não apague as aspas, as vírgulas, os dois-pontos, as chaves { }
      nem os colchetes [ ].
   2. Use sempre as aspas retas do teclado: "
      Se o celular trocar por aspas curvas (“ ”), o site para de funcionar.
   3. Dentro de um texto, não use aspas retas ("). Se precisar,
      use aspas simples ('assim') ou aspas curvas (“assim”).
   4. Cada texto precisa ficar numa linha só (não aperte Enter no meio).
   5. Palavra entre *asteriscos* aparece em itálico rosa no site.
      Exemplo: "Nossas *Criações*"
   6. As linhas que começam com // são só explicações (comentários).
      O site ignora essas linhas.

   Se o site ficar em branco ou mostrar uma mensagem de erro depois de
   editar, veja a parte "Se o site quebrar" no COMO-EDITAR.md.
   ===================================================================== */

const SITE = {

  // ===================================================================
  // 1. CONTATO E REDES SOCIAIS
  // ===================================================================

  contato: {
    // Número do WhatsApp: só números, com 55 (Brasil) + DDD + número.
    // Exemplo: (11) 98765-4321 vira "5511987654321"
    whatsapp: "5598970257225",

    // Nome de usuário das redes, SEM o @
    instagram: "ateliecriativa._",
    tiktok: "ateliecriativa._",
  },

  // Mensagens que já aparecem escritas quando a cliente abre o WhatsApp.
  // Em "produto", o [PRODUTO] é trocado sozinho pelo nome do produto.
  mensagensWhatsapp: {
    geral: "Olá, Ateliê Criativa! Vi o site e gostaria de fazer uma encomenda.",
    produto: "Olá, Ateliê Criativa! Vi o site e tenho interesse em: [PRODUTO]. Pode me passar mais informações?",
    noivas: "Olá, Ateliê Criativa! Vou me casar e queria um orçamento de peças para noiva.",
    // Começo e fim da mensagem do pedido que sai da sacola
    pedidoInicio: "Olá, Ateliê Criativa! Quero fazer este pedido pelo site:",
    pedidoFim: "Pode calcular o frete e confirmar as cores e o prazo?",
  },


  // ===================================================================
  // 2. CATEGORIAS (são as ABAS do catálogo)
  // ===================================================================
  //
  // Cada categoria vira uma aba no catálogo e um círculo na página
  // principal. A ordem aqui é a ordem das abas.
  //
  //   nome  → nome da aba (os produtos usam esse mesmo nome em "categoria")
  //   texto → frase curtinha que aparece embaixo do círculo
  //   icone → desenho do círculo (lista de ícones no fim deste arquivo)
  //
  // Uma aba só aparece se tiver pelo menos 1 produto.
  // Para criar uma aba nova, copie uma linha, cole embaixo e mude.

  categorias: {
    titulo: "Nossas *Criações*",
    lista: [
      { nome: "Laços", texto: "Vários tamanhos, cores e tecidos", icone: "laco" },
      { nome: "Tiaras", texto: "Para o dia a dia ou ocasiões especiais", icone: "tiara" },
      { nome: "Faixas de bebê", texto: "Macias, delicadas e que não apertam", icone: "faixa" },
      { nome: "Peças bordadas", texto: "Vestidos, bodies e sapatinhos", icone: "body" },
      { nome: "Maternidade", texto: "Porta-maternidade para receber o bebê", icone: "porta" },
      { nome: "Noivas", texto: "Buquê, porta-aliança e acessórios", icone: "aliancas" },
      { nome: "Sob encomenda", texto: "Bordado livre do jeitinho que você imaginar", icone: "agulha" },
    ],
  },


  // ===================================================================
  // 3. PRODUTOS (o catálogo)
  // ===================================================================
  //
  // Cada produto é um bloco entre chaves { }, seguido de vírgula.
  //
  //   nome      → nome do produto (também vai na mensagem do WhatsApp)
  //   categoria → em qual aba ele aparece. Use o nome de uma categoria
  //               da parte 2, escrito igual (ex.: "Tiaras").
  //               Se usar um nome novo, o site cria uma aba nova sozinho.
  //   descricao → texto do produto
  //   preco     → "" (vazio) mostra "Consulte valores"
  //               "R$ 35,00" mostra o preço
  //               "A partir de R$ 35,00" também funciona
  //   foto      → "" (vazio) mostra um bloco rosa-claro no lugar da foto
  //               UMA foto:  "imagens/produtos/tiara-perola.jpg"
  //               VÁRIAS fotos (passam para o lado), entre colchetes:
  //               ["imagens/produtos/tiara-1.jpg", "imagens/produtos/tiara-2.jpg"]
  //               (as fotos precisam estar na pasta imagens/produtos)
  //   escolherCor → true = a cliente escolhe a cor. false = não aparece cor.
  //   cores     → (só com escolherCor: true) as cores, entre colchetes.
  //               [] (vazio) = a cliente escreve a cor que quer.
  //               ["Rosa", "Branco", "Azul bebê"]
  //               O site pinta a bolinha sozinho para as cores mais comuns.
  //               Para uma cor diferente, coloque o código dela depois do
  //               nome: "Goiabinha #F07E86"
  //   quantasCores → (opcional) quantas cores a cliente escolhe.
  //               Sem essa linha, ela escolhe 1. Para um kit de 5 cores:
  //               quantasCores: 5,
  //   escolherTamanho → true = a cliente escolhe o tamanho (ex.: sapatinho).
  //               false ou sem essa linha = não aparece tamanho.
  //   tamanhos  → (só com escolherTamanho: true) os tamanhos, entre colchetes:
  //               ["15", "16", "17"] ou ["P", "M", "G"]
  //   personalizavel → true = aparece o campo para a cliente escrever o
  //               nome (ou tema, data). false = não aparece.
  //   video     → (opcional) link de um vídeo do produto no TikTok ou no
  //               Instagram. Aparece na ficha do produto, depois das fotos.
  //               Ex.: video: "https://www.tiktok.com/@ateliecriativa._/video/123",
  //   Sem cor, sem tamanho e sem nome, o botão "Adicionar à sacola" coloca
  //   direto na sacola.
  //
  // EXEMPLO de produto com preço e várias fotos (copie, cole e mude):
  //
  //   {
  //     nome: "Tiara de pérolas",
  //     categoria: "Tiaras",
  //     descricao: "Tiara forrada com pérolas, confortável e leve.",
  //     preco: "R$ 45,00",
  //     foto: ["imagens/produtos/tiara-1.jpg", "imagens/produtos/tiara-2.jpg"],
  //     cores: ["Branco", "Rosa", "Dourado"],
  //     escolherCor: true,
  //     personalizavel: false,
  //   },
  //
  // Para ADICIONAR um produto: copie um bloco inteiro, do { até o },
  //   (com a vírgula), cole logo abaixo e mude os dados.
  // Para REMOVER um produto: apague o bloco inteiro, do { até o },
  // A ordem aqui é a ordem em que os produtos aparecem no site.

  produtos: [

    // ----- Laços -----
    {
      nome: "Laço Bordado",
      categoria: "Laços",
      descricao: "Laço em linho adaptável pra bico de pato e faixa",
      preco: "R$ 49,90",
      foto: ["imagens/produtos/laco-bordado-20261206-185326-1.jpg", "imagens/produtos/laco-bordado-20261206-185326-2.jpg", "imagens/produtos/laco-bordado-20261206-185326-3.jpg"],
      cores: [],
      escolherCor: false,
      personalizavel: false,
    },
    {
      nome: "Par de laços Lauren",
      categoria: "Laços",
      descricao: "Par de laços em gorgurão, delicadamente decorados com flores e pérolas. Personalizável nas cores de sua preferência. O valor corresponde ao par.",
      preco: "R$ 29,90",
      foto: "imagens/produtos/par-de-lacos-lauren-20261206-233337-1.jpg",
      cores: [],
      escolherCor: false,
      personalizavel: false,
    },

    // ----- Tiaras -----
    {
      nome: "Tiara Jardim das Borboletas",
      categoria: "Tiaras",
      descricao: "Tiara inquebrável com dentinhos, ideal para meninas a partir de 5 anos. Personalizável nas cores de sua preferência.",
      preco: "R$ 64,90",
      foto: "imagens/produtos/tiara-jardim-das-borboletas-20261206-191551-1.jpg",
      cores: [],
      escolherCor: false,
      personalizavel: false,
    },

    // ----- Faixas de bebê -----
    {
      nome: "Kit faixa de bebê",
      categoria: "Faixas de bebê",
      descricao: "Personalize seu kit escolhendo as 5 cores de sua preferência, entre as opções disponíveis.",
      preco: "R$ 49,90",
      foto: "imagens/produtos/kit-faixa-de-bebe-20261206-191113-1.jpg",
      cores: [],
      escolherCor: false,
      quantasCores: 5,
      personalizavel: false,
    },
    {
      nome: "Kit de faixas RN - 3 unidades",
      categoria: "Faixas de bebê",
      descricao: "",
      preco: "R$ 35,00",
      foto: "imagens/produtos/kit-de-faixas-rn-3-unidades-20261206-232800-1.jpg",
      cores: [],
      escolherCor: false,
      personalizavel: false,
    },

    // ----- Peças bordadas -----
    {
      nome: "Vestido bordado",
      categoria: "Peças bordadas",
      descricao: "Vestidos com bordado feito à mão, personalizáveis com nome e desenhos.",
      preco: "",
      foto: "",
      cores: [],
      escolherCor: false,
      personalizavel: false,
    },
    {
      nome: "Body bordado",
      categoria: "Peças bordadas",
      descricao: "Bodies com bordado personalizado, lindos para ensaios, mesversário e presentes.",
      preco: "",
      foto: "",
      cores: [],
      escolherCor: false,
      personalizavel: false,
    },
    {
      nome: "Sapato personalizado",
      categoria: "Peças bordadas",
      descricao: "Sapatinhos bordados à mão, perfeitos para completar o look da sua princesa",
      preco: "R$ 149,90",
      foto: ["imagens/produtos/sapato-personalizado-20261206-190852-1.jpg", "imagens/produtos/sapato-personalizado-20261206-190852-2.jpg", "imagens/produtos/sapato-personalizado-20261206-190852-3.jpg"],
      cores: [],
      escolherCor: false,
      tamanhos: ["13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34"],
      escolherTamanho: true,
      personalizavel: false,
    },

    // ----- Maternidade -----
    {
      nome: "Porta-maternidade",
      categoria: "Maternidade",
      descricao: "Enfeite de porta personalizado para dar as boas-vindas ao bebê na maternidade.",
      preco: "",
      foto: "",
      cores: [],
      escolherCor: false,
      personalizavel: false,
    },

    // ----- Noivas -----
    {
      nome: "Buquê de noiva",
      categoria: "Noivas",
      descricao: "Buquê feito à mão, que dura para sempre como lembrança do grande dia.",
      preco: "",
      foto: "",
      cores: [],
      escolherCor: false,
      personalizavel: false,
    },
    {
      nome: "Porta-aliança",
      categoria: "Noivas",
      descricao: "Porta-aliança artesanal para tornar a entrada das alianças ainda mais especial.",
      preco: "",
      foto: "",
      cores: [],
      escolherCor: false,
      personalizavel: false,
    },
    {
      nome: "Acessórios de noiva",
      categoria: "Noivas",
      descricao: "Acessórios para cabelo e sapato que dão o toque final ao visual da noiva.",
      preco: "",
      foto: "",
      cores: [],
      escolherCor: false,
      personalizavel: false,
    },

    // ----- Sob encomenda -----
    {
      nome: "Bordado livre",
      categoria: "Sob encomenda",
      descricao: "Tem uma ideia? A gente borda! Peças únicas criadas sob encomenda.",
      preco: "",
      foto: "",
      cores: [],
      escolherCor: false,
      personalizavel: false,
    },

  ],


  // ===================================================================
  // 4. DEPOIMENTOS
  // ===================================================================
  //
  // Enquanto a lista estiver vazia, a seção "Depoimentos" fica escondida
  // (e o link "Depoimentos" do menu também). Ela aparece sozinha assim
  // que tiver pelo menos 1 depoimento.
  //
  //   nome  → nome da cliente (ex.: "Juliana, mãe da Alice")
  //   texto → o que ela escreveu
  //   foto  → opcional: print da conversa ou foto da peça,
  //           na pasta imagens/depoimentos. Deixe "" se não tiver.
  //
  // EXEMPLO (copie, cole entre os colchetes [ ] abaixo e mude):
  //
  //   {
  //     nome: "Nome da cliente",
  //     texto: "O que a cliente escreveu sobre a peça.",
  //     foto: "",
  //   },

  depoimentos: [

  ],


  // ===================================================================
  // 5. TEXTOS DO SITE (na ordem em que aparecem)
  // ===================================================================

  // Frase que aparece no rodapé e na aba do navegador
  slogan: "Bordado à mão para os momentos mais especiais.",

  // Faixa de PROMOÇÃO (aparece em cima de tudo, em destaque).
  // Dá para ligar e desligar pelo painel, em "Faixa de promoção".
  //   ligada → true = aparece. false = some.
  //   texto  → o que aparece na faixa. Ex.: "Dia das Mães: 10% de desconto até domingo"
  //   ate    → (opcional) último dia da promoção, no formato "2026-05-10".
  //            Depois desse dia a faixa some sozinha. Vazio = fica até desligar.
  promocao: {
    ligada: false,
    texto: "",
    ate: "",
  },

  // Formas de pagamento (aparecem na sacola, no "Como encomendar" e no rodapé)
  //   parcelamento → ex.: "em até 3x sem juros". Vazio = não aparece.
  pagamento: {
    formas: ["Pix", "Cartão de crédito", "Cartão de débito"],
    parcelamento: "",
  },

  // Faixa rosa fininha bem no topo do site
  faixaTopo: "Envio para todo o Brasil • Peças feitas à mão • Encomendas pelo WhatsApp",

  // ----- Topo da página principal -----
  topo: {
    linhaPequena: "Feito à mão • Com amor • Para você",
    titulo: "Delicadeza em cada detalhe.",
    tituloDestaque: "Feito para você.",   // segunda linha, em itálico rosa
    subtitulo: "Laços, tiaras, peças bordadas e acessórios de noiva feitos à mão, com carinho e atenção a cada detalhe. Enviamos para todo o Brasil.",
    botaoWhatsapp: "Fazer minha encomenda",
    botaoProdutos: "Ver catálogo",

    // Foto do topo. Vazio ("") mostra o monograma AC da logo.
    // Para usar outra foto: "imagens/sobre/minha-foto.jpg"
    foto: "imagens/sobre/dona-do-atelie.jpg",
    // Descrição da foto (para quem usa leitor de tela; não aparece no site)
    fotoDescricao: "Dona do Ateliê Criativa segurando um laço rosa",

    // Os 3 selos com ícone embaixo dos botões.
    selos: [
      { icone: "tesoura", texto: "Feito à mão" },
      { icone: "laco", texto: "Peças personalizadas" },
      { icone: "caixa", texto: "Envio para todo o Brasil" },
    ],
  },

  // ----- Produtos na página principal (a faixa que passa para o lado) -----
  secaoProdutos: {
    titulo: "Feitos com *carinho*",
    subtitulo: "Cada peça é produzida à mão e pode ser personalizada com nome, cores e detalhes.",
    botao: "Adicionar à sacola",
    semPreco: "Consulte valores",           // aparece quando o preço está vazio
    botaoCatalogo: "Ver catálogo completo",
  },

  // ----- Página do catálogo -----
  catalogo: {
    linhaPequena: "Catálogo",
    titulo: "Nosso *catálogo*",
    subtitulo: "Toque numa aba ou arraste para o lado para ver cada categoria. Toque na peça para ver as fotos e os detalhes.",
    abaTodos: "Todos",
  },

  // ----- Destaque Noivas -----
  noivas: {
    linhaPequena: "Para o grande dia",
    titulo: "Detalhes que fazem o *seu sim* inesquecível",
    texto: "Do buquê ao porta-aliança, criamos peças únicas que combinam com o estilo do seu casamento e viram lembranças para a vida toda.",
    botao: "Quero um orçamento para meu casamento",
    // Cada item pode ter uma foto (pasta imagens/produtos). Vazio mostra o ícone.
    itens: [
      { nome: "Buquê de noiva", icone: "buque", foto: "" },
      { nome: "Porta-aliança", icone: "aliancas", foto: "" },
      { nome: "Acessórios para cabelo", icone: "tiara", foto: "" },
      { nome: "Acessórios para sapato", icone: "sapato", foto: "" },
    ],
  },

  // ----- Sobre o ateliê -----
  sobre: {
    linhaPequena: "Sobre o ateliê",
    titulo: "Feito à mão. *Feito com amor.*",
    // Texto provisório: troque pela sua história quando quiser.
    texto: "O Ateliê Criativa nasceu do amor pelos trabalhos manuais e pelos detalhes que tornam cada momento especial. Aqui, cada laço, bordado e acessório é feito à mão, com cuidado e dedicação, para acompanhar você nas fases mais importantes da vida: a chegada do bebê, os primeiros passos e o dia do seu casamento.",
    // Foto da seção. Para usar a sua: "imagens/sobre/minha-foto.jpg"
    foto: "imagens/logo/logo-completa.jpg",
    diferenciais: [
      "Peças 100% feitas à mão",
      "Personalização com nome, cores e detalhes",
      "Atendimento próximo pelo WhatsApp",
      "Envio para todo o Brasil",
    ],
  },

  // ----- Como encomendar (3 passos) -----
  comoEncomendar: {
    titulo: "Como *encomendar*",
    passos: [
      { titulo: "Escolha sua peça", texto: "Veja os produtos e escolha o que mais combina com você." },
      { titulo: "Fale com a gente", texto: "Chame no WhatsApp e conte os detalhes: nome, cores e data." },
      { titulo: "Receba em casa", texto: "A gente produz com carinho e envia para qualquer lugar do Brasil." },
    ],
  },

  // ----- Título da seção de depoimentos -----
  secaoDepoimentos: {
    titulo: "O que dizem nossas *clientes*",
  },

  // ----- Instagram e TikTok -----
  redes: {
    titulo: "Acompanhe nosso *ateliê*",
    texto: "Veja as novidades, os bastidores e as peças prontas no nosso Instagram e TikTok.",
  },

  // ----- Chamada final (antes do rodapé) -----
  chamadaFinal: {
    titulo: "Vamos criar *algo especial* juntas?",
    texto: "Conte sua ideia e a gente transforma em uma peça única, feita à mão para você.",
    botao: "Chamar no WhatsApp",
  },

  // ----- Sacola (carrinho) -----
  sacola: {
    titulo: "Sua sacola",
    vazia: "Sua sacola está vazia.",
    personalizacao: "Personalização (opcional)",
    dicaPersonalizacao: "Ex.: nome para bordar, tema, data",
    botaoFinalizar: "Fazer encomenda",
    aviso: "O pedido vai pelo WhatsApp. Lá a gente calcula o frete para o seu CEP e confirma as cores e o prazo.",
    freteNoWhatsapp: "Calculado pelo WhatsApp",
    rotuloCep: "Seu CEP (para calcularmos o frete)",
    redirecionando: "Estamos te levando para o WhatsApp…",
    avisoPrazo: "O prazo do frete conta a partir do envio, depois que a peça fica pronta.",
    redirecionandoDetalhe: "Sua sacola já vai escrita na mensagem. É só tocar em enviar.",
  },

  // ----- Rodapé -----
  rodape: {
    envio: "Envio para todo o Brasil",
    direitos: "Todos os direitos reservados.",   // o ano é colocado sozinho
  },

  // ===================================================================
  // 6. FRETE
  // ===================================================================
  //
  // HOJE: o frete é calculado por vocês no WhatsApp. Na sacola aparece
  // "Calculado pelo WhatsApp" e o CEP da cliente vai junto na mensagem.
  //
  // (Opcional, para o futuro) Com "enderecoCalculo" preenchido, a sacola
  // mostra PAC e SEDEX com preço e prazo, calculados pelo Melhor Envio.
  // Ou preencha a tabela porRegiao / porEstado para mostrar uma estimativa.

  frete: {
    // CEP de onde os pedidos saem (São Paulo).
    cepDeSaida: "02554-000",

    // Endereço do cálculo na Cloudflare (passo a passo no COMO-EDITAR.md,
    // parte "Frete calculado"). Ex.: "https://frete-atelie.seunome.workers.dev"
    // (desligado: o frete é calculado pelo WhatsApp. Para ligar de novo, cole:
    //  "https://frete-atelie.carlosvalecesv11-d6d.workers.dev")
    enderecoCalculo: "",

    // Tamanho e peso de UMA peça já embalada, quando o produto não tem
    // os seus próprios. Medidas em centímetros, peso em gramas.
    // (Para um produto diferente, coloque no produto: peso: 500,
    //  e se precisar: altura: 10, largura: 20, comprimento: 30,)
    pacotePadrao: { peso: 300, altura: 6, largura: 15, comprimento: 20 },

    // Quais empresas aparecem para a cliente. ["Correios"] = só PAC e SEDEX.
    // Para mostrar todas (Jadlog etc.), deixe vazio: []
    empresas: ["Correios"],
    // Quais serviços aparecem (os que dá para pagar no balcão).
    // Vazio [] = todos.
    servicos: ["PAC", "SEDEX"],

    // Valor declarado (seguro) no cálculo. false = sem seguro (mais barato),
    // como quando vocês mandam no balcão sem declarar valor.
    declararValor: false,

    // Margem em cima do frete calculado, em porcentagem (30 = +30%).
    // O Melhor Envio calcula o preço da etiqueta DELE, que é mais barato
    // que o balcão dos Correios. Como vocês pagam no balcão, a margem
    // deixa o valor parecido com o do balcão. Compare com o que pagarem
    // nos primeiros envios e ajuste. 0 = sem margem.
    margem: 30,

    // Entrega por Uber em São Paulo capital: aparece como primeira opção
    // quando o CEP da cliente é da cidade de São Paulo.
    //   valor: "" (vazio) = "A combinar" no WhatsApp. Ou um valor fixo: "R$ 25,00"
    //   Para tirar essa opção, apague o nome: nome: "",
    entregaLocal: {
      nome: "Entrega por Uber (São Paulo capital)",
      valor: "",
      prazo: "Dia combinado pelo WhatsApp",
      cidade: "São Paulo",
      uf: "SP",
      // Faixas de CEP da capital (usadas se a busca da cidade falhar)
      faixasCep: [["01000-000", "05999-999"], ["08000-000", "08499-999"]],
    },

    // Frete grátis para pedidos a partir deste valor. Ex.: "R$ 200,00"
    // (a opção mais barata aparece como "Grátis")
    gratisAcimaDe: "",

    // ----- Estimativa (só usada se o cálculo acima não estiver ligado) -----
    // Valor vazio ("") = aparece "a calcular no WhatsApp".
    porRegiao: {
      "Norte": "",
      "Nordeste": "",
      "Centro-Oeste": "",
      "Sudeste": "",
      "Sul": "",
    },
    // Valor para um estado específico, que vale mais que a região.
    // Ex.: "SP": "R$ 12,00",
    porEstado: {
    },
  },

};

/* =====================================================================
   ÍCONES DISPONÍVEIS (para os campos "icone"):
   "laco", "tiara", "faixa", "body", "sapato", "porta", "aliancas",
   "buque", "agulha", "tesoura", "caixa", "coracao", "estrela"
   ===================================================================== */
