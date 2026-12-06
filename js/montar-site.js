/* =====================================================================
   Monta as páginas (index.html e catalogo.html) a partir do conteúdo
   em dados/site.js.
   Não é preciso editar este arquivo para trocar textos, fotos ou preços.
   ===================================================================== */
(function () {
  'use strict';

  // ---------------------------------------------------------------
  // Ícones de traço fino (SVG)
  // ---------------------------------------------------------------
  var ICONES = {
    laco: '<path d="M12 11.6C9.4 8.3 5.2 6.6 3.9 8.4c-1.3 1.9.2 5.4 3 5.7l5.1-2.5z"/><path d="M12 11.6c2.6-3.3 6.8-5 8.1-3.2 1.3 1.9-.2 5.4-3 5.7L12 11.6z"/><circle cx="12" cy="11.8" r="1.5"/><path d="M10.9 13.1 8.6 19.5M13.1 13.1l2.3 6.4"/>',
    agulha: '<path d="M19.8 4.2c-.5-.5-1.4-.4-1.9.1L6.4 16.8l-1.6 2.4 2.4-1.6L19.7 6.1c.5-.5.6-1.4.1-1.9z"/><path d="m17.4 5.6 1 1"/><path d="M18 6c-2.6.6-2.4 3.4-4.6 4.6M11 13.2c-2.4 1.6-4.6.4-7 1.8"/>',
    tesoura: '<circle cx="6.5" cy="17.5" r="2.6"/><circle cx="17.5" cy="17.5" r="2.6"/><path d="M8.4 15.7 17.6 4M15.6 15.7 6.4 4"/>',
    caixa: '<path d="M3.5 7.6 12 3.2l8.5 4.4v8.8L12 20.8l-8.5-4.4z"/><path d="M3.5 7.6 12 12l8.5-4.4M12 12v8.8"/><path d="m7.8 5.4 8.4 4.4"/>',
    coracao: '<path d="M12 19.6s-7.4-4.5-7.4-9.8A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.4 2.4c0 5.3-7.4 9.8-7.4 9.8z"/>',
    porta: '<path d="M6 20.5V4.6C6 3.7 6.7 3 7.6 3h8.8c.9 0 1.6.7 1.6 1.6v15.9"/><path d="M3.8 20.5h16.4"/><path d="M12 14.6s-3.1-1.9-3.1-4a1.6 1.6 0 0 1 3.1-.6 1.6 1.6 0 0 1 3.1.6c0 2.1-3.1 4-3.1 4z"/><path d="M15.4 17.2v.4"/>',
    aliancas: '<circle cx="9" cy="14.4" r="5"/><circle cx="15" cy="14.4" r="5"/><path d="m13.6 6.6 1.4-2.4 1.4 2.4-1.4 1.6z"/>',
    buque: '<circle cx="12" cy="6" r="2.3"/><circle cx="7.4" cy="8.6" r="2.3"/><circle cx="16.6" cy="8.6" r="2.3"/><path d="M12 8.3v6.3M8.6 10.6l2.6 4M15.4 10.6l-2.6 4"/><path d="M8.6 14.6h6.8l-1.7 6.4h-3.4z"/>',
    tiara: '<path d="M3.8 17.8C5.6 12.6 8.6 9.6 12 9.6s6.4 3 8.2 8.2"/><path d="M7.8 12 6.6 8.4M12 9.6V5.6M16.2 12l1.2-3.6"/><circle cx="6.3" cy="7.3" r="1"/><circle cx="12" cy="4.4" r="1.1"/><circle cx="17.7" cy="7.3" r="1"/>',
    faixa: '<path d="M3.6 17.4c0-5.2 3.8-9 8.4-9s8.4 3.8 8.4 9"/><path d="M6 17.6c.2-3.8 2.8-6.7 6-6.7s5.8 2.9 6 6.7"/><path d="M12 8.6c-1-2.3-3.6-3.4-4.4-2.3-.8 1.2.6 2.9 2.6 3"/><path d="M12 8.6c1-2.3 3.6-3.4 4.4-2.3.8 1.2-.6 2.9-2.6 3"/><circle cx="12" cy="8.8" r="1"/>',
    sapato: '<path d="M3.2 16V8.8l3.9 1.6c1.4.6 2.4 1.9 3.9 2.4l5.9 1.5c2 .5 3.9 1.4 3.9 3v.9H4.1a.9.9 0 0 1-.9-.9z"/><path d="M3.2 16h17.6"/>',
    body: '<path d="M8.2 3.6c.9 1.4 2.2 2 3.8 2s2.9-.6 3.8-2l3.9 2.3-1.9 3.4-1.8-.9v8.4c0 1.9-1.6 3.4-4 3.4s-4-1.5-4-3.4V8.4l-1.8.9-1.9-3.4z"/><path d="M10 20.1h4"/>',
    estrela: '<path d="m12 3.6 2.5 5.3 5.7.7-4.2 3.9 1.1 5.7L12 16.4l-5.1 2.8L8 13.5 3.8 9.6l5.7-.7z"/>',
    check: '<path d="m5 12.5 4.3 4.3L19 7.2"/>',
    seta: '<path d="m9 5 7 7-7 7"/>',
    fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
    fotos: '<rect x="3.5" y="6.5" width="13" height="13" rx="2"/><path d="M7.5 4.5h11a2 2 0 0 1 2 2v11"/>',
    whatsapp: '<path d="M4.2 19.8 5.4 15.6A8.2 8.2 0 1 1 8.6 18.7z"/><path d="M9.1 8.6c.2-.5.5-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.7l-.5.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .4-.2.7-.6.9-.6.3-1.4.4-2.2.1-2.4-.9-4.2-2.7-5.1-5.1-.3-.8-.2-1.6.1-2.2z"/>',
    instagram: '<rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4.8"/><circle cx="12" cy="12" r="3.9"/><circle cx="17.1" cy="6.9" r=".6"/>',
    tiktok: '<path d="M13.6 3.4v11.3a3.6 3.6 0 1 1-3.6-3.6"/><path d="M13.6 3.4c.5 2.6 2.4 4.5 5 4.7"/>',
    borboleta: '<path d="M12 7.5v10"/><path d="M12 9.2C10.5 5.4 6.3 3 4.4 4.5 2.6 6 4 10.7 8 11.4c-3 .9-3.5 4.3-1.9 5.4 1.8 1.2 4.6-1.2 5.9-4.6"/><path d="M12 9.2c1.5-3.8 5.7-6.2 7.6-4.7 1.8 1.5.4 6.2-3.6 6.9 3 .9 3.5 4.3 1.9 5.4-1.8 1.2-4.6-1.2-5.9-4.6"/><path d="M12 7.5c-.4-1.6-1.3-2.7-2.3-3.1M12 7.5c.4-1.6 1.3-2.7 2.3-3.1"/>'
  };

  function icone(nome, classe) {
    var desenho = ICONES[nome] || ICONES.laco;
    return '<svg class="icone ' + (classe || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      desenho + '</svg>';
  }

  // ---------------------------------------------------------------
  // Se dados/site.js tiver um erro de digitação, mostra um aviso
  // ---------------------------------------------------------------
  if (typeof SITE === 'undefined' || !SITE) {
    var erro = window.erroNoSiteJs;
    var aviso = document.createElement('div');
    aviso.className = 'aviso-erro';
    aviso.setAttribute('role', 'alert');
    aviso.innerHTML =
      '<p><strong>Ops! O site não conseguiu ler o arquivo <code>dados/site.js</code>.</strong></p>' +
      (erro ? '<p>O problema está perto da <strong>linha ' + erro.linha + '</strong> desse arquivo.</p>' : '') +
      '<p>Confira se não faltou ou sobrou uma aspa <code>"</code>, uma vírgula <code>,</code> ou uma chave <code>{ }</code>, ' +
      'e se as aspas não viraram aspas curvas (“ ”). Se preferir, volte a versão anterior pelo histórico (veja o COMO-EDITAR.md).</p>';
    document.body.insertBefore(aviso, document.body.firstChild);
    document.body.classList.add('com-erro');
    return;
  }

  // ---------------------------------------------------------------
  // Ajudantes
  // ---------------------------------------------------------------
  function $(seletor, raiz) { return (raiz || document).querySelector(seletor); }
  function $$(seletor, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(seletor)); }

  var NO_CATALOGO = document.body.getAttribute('data-pagina') === 'catalogo';

  // Pega um valor do SITE pelo caminho, ex.: pegar('topo.titulo')
  function pegar(caminho, padrao) {
    var valor = caminho.split('.').reduce(function (obj, chave) {
      return obj && obj[chave] !== undefined && obj[chave] !== null ? obj[chave] : undefined;
    }, SITE);
    return valor === undefined ? (padrao === undefined ? '' : padrao) : valor;
  }

  function lista(caminho) {
    var valor = pegar(caminho, []);
    return Array.isArray(valor) ? valor.filter(function (item) { return item; }) : [];
  }

  function escapar(texto) {
    return String(texto === undefined || texto === null ? '' : texto)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Escapa o texto e transforma *palavra* em itálico rosa
  function formatar(texto) {
    return escapar(texto).replace(/\*([^*]+)\*/g, '<em>$1</em>');
  }

  // Compara textos sem ligar para acentos, maiúsculas e espaços
  function normalizar(texto) {
    return String(texto || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  // "Faixas de bebê" vira "faixas-de-bebe" (usado no endereço das abas)
  function apelido(texto) {
    return normalizar(texto).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function caminhoFoto(foto) {
    return String(foto || '').trim().replace(/^\/+/, '');
  }

  // "foto" pode ser uma foto ("a.jpg") ou várias (["a.jpg", "b.jpg"])
  function fotosDe(item) {
    var f = item && item.foto;
    var todas = Array.isArray(f) ? f : [f];
    return todas.map(caminhoFoto).filter(function (c) { return c; });
  }

  // Bloco rosa-claro usado enquanto não há foto
  function reserva(nomeIcone) {
    return '<div class="reserva">' + icone(nomeIcone, 'reserva__icone') + '</div>';
  }

  // Imagem que vira bloco rosa-claro se o arquivo não for encontrado
  function imagem(foto, alt, nomeIcone, classe, carregarJa) {
    return '<img class="' + (classe || '') + '" src="' + escapar(caminhoFoto(foto)) + '" alt="' + escapar(alt) + '"' +
      (carregarJa ? '' : ' loading="lazy"') + ' decoding="async" data-reserva="' + escapar(nomeIcone || 'laco') + '">';
  }

  function ativarReservas(raiz) {
    $$('img[data-reserva]', raiz).forEach(function (img) {
      function trocar() {
        var bloco = document.createElement('div');
        bloco.innerHTML = reserva(img.getAttribute('data-reserva'));
        img.replaceWith(bloco.firstChild);
      }
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) { trocar(); return; }
      img.addEventListener('error', trocar, { once: true });
    });
  }

  function linkAba(nomeCategoria) { return 'catalogo.html#' + apelido(nomeCategoria); }

  // ---------------------------------------------------------------
  // WhatsApp
  // ---------------------------------------------------------------
  var numeroWhatsapp = String(pegar('contato.whatsapp')).replace(/\D/g, '');

  function linkWhatsapp(mensagem) {
    return 'https://wa.me/' + numeroWhatsapp + (mensagem ? '?text=' + encodeURIComponent(mensagem) : '');
  }

  function mensagemProduto(nomeProduto) {
    var modelo = pegar('mensagensWhatsapp.produto',
      'Olá, Ateliê Criativa! Vi o site e tenho interesse em: [PRODUTO]. Pode me passar mais informações?');
    return modelo.indexOf('[PRODUTO]') !== -1 ? modelo.split('[PRODUTO]').join(nomeProduto) : modelo + ' ' + nomeProduto;
  }

  function prepararLinksWhatsapp(raiz) {
    $$('[data-whatsapp]', raiz).forEach(function (link) {
      var tipo = link.getAttribute('data-whatsapp');
      var mensagem = tipo === 'produto'
        ? mensagemProduto(link.getAttribute('data-produto') || '')
        : pegar('mensagensWhatsapp.' + tipo, pegar('mensagensWhatsapp.geral'));
      link.href = linkWhatsapp(mensagem);
      link.target = '_blank';
      link.rel = 'noopener';
    });
  }

  // Cada parte é montada separada: se uma falhar, as outras seguem
  function parte(nome, funcao) {
    try { funcao(); } catch (e) { if (window.console) console.warn('Não foi possível montar: ' + nome, e); }
  }

  // ---------------------------------------------------------------
  // Dados: categorias e produtos
  // ---------------------------------------------------------------
  var categorias = lista('categorias.lista')
    .filter(function (c) { return String(c.nome || '').trim(); })
    .map(function (c) {
      return { nome: String(c.nome).trim(), texto: c.texto || '', icone: c.icone || 'laco', apelido: apelido(c.nome) };
    });

  var produtos = lista('produtos').filter(function (p) { return String(p.nome || '').trim(); });

  // Categoria usada num produto que não está na lista: vira uma aba nova
  produtos.forEach(function (p) {
    var nome = String(p.categoria || '').trim();
    if (!nome) return;
    var existe = categorias.some(function (c) { return c.apelido === apelido(nome); });
    if (!existe) categorias.push({ nome: nome, texto: '', icone: 'laco', apelido: apelido(nome) });
  });

  function categoriaDe(p) {
    var alvo = apelido(p.categoria);
    for (var i = 0; i < categorias.length; i++) if (categorias[i].apelido === alvo) return categorias[i];
    return null;
  }

  function produtosDa(cat) {
    return produtos.filter(function (p) { return apelido(p.categoria) === cat.apelido; });
  }

  var categoriasComProduto = categorias.filter(function (c) { return produtosDa(c).length > 0; });

  var textoBotao = pegar('secaoProdutos.botao', 'Encomendar');
  var semPreco = pegar('secaoProdutos.semPreco', 'Consulte valores');

  // Card de produto (usado na faixa da página principal e no catálogo)
  function cardProduto(p) {
    var indice = produtos.indexOf(p);
    var nome = String(p.nome).trim();
    var cat = categoriaDe(p);
    var nomeIcone = cat ? cat.icone : 'laco';
    var fotos = fotosDe(p);
    var preco = String(p.preco || '').trim();

    return '<article class="produto" data-categoria="' + escapar(apelido(p.categoria)) + '">' +
      '<button type="button" class="produto__foto" data-abrir="' + indice + '" aria-label="Ver fotos e detalhes: ' + escapar(nome) + '">' +
        (fotos.length ? imagem(fotos[0], nome, nomeIcone) : reserva(nomeIcone)) +
        (fotos.length > 1 ? '<span class="produto__contador">' + icone('fotos') + fotos.length + '</span>' : '') +
      '</button>' +
      '<div class="produto__info">' +
        (p.categoria ? '<p class="produto__categoria">' + escapar(p.categoria) + '</p>' : '') +
        '<h3 class="produto__nome"><button type="button" data-abrir="' + indice + '">' + escapar(nome) + '</button></h3>' +
        (p.descricao ? '<p class="produto__descricao">' + escapar(p.descricao) + '</p>' : '') +
        '<p class="produto__preco' + (preco ? '' : ' produto__preco--consulte') + '">' + escapar(preco || semPreco) + '</p>' +
        '<a class="botao botao--rosa botao--pequeno produto__botao" href="#" data-whatsapp="produto" data-produto="' +
          escapar(nome) + '" aria-label="' + escapar(textoBotao + ': ' + nome) + '">' + escapar(textoBotao) + '</a>' +
      '</div></article>';
  }

  // ---------------------------------------------------------------
  // Carrossel (faixa que passa para o lado)
  // ---------------------------------------------------------------
  function ativarCarrossel(caixa) {
    var trilho = caixa && $('.carrossel__trilho', caixa);
    if (!trilho || caixa.getAttribute('data-ativo')) return;
    caixa.setAttribute('data-ativo', '1');

    caixa.insertAdjacentHTML('beforeend',
      '<button type="button" class="carrossel__seta carrossel__seta--voltar" aria-label="Ver anteriores">' + icone('seta') + '</button>' +
      '<button type="button" class="carrossel__seta carrossel__seta--avancar" aria-label="Ver próximos">' + icone('seta') + '</button>' +
      '<div class="carrossel__barra" aria-hidden="true"><span></span></div>');

    var voltar = $('.carrossel__seta--voltar', caixa);
    var avancar = $('.carrossel__seta--avancar', caixa);
    var barra = $('.carrossel__barra', caixa);
    var preenchido = $('.carrossel__barra span', caixa);

    function passo() { return Math.max(trilho.clientWidth * 0.85, 200); }
    voltar.addEventListener('click', function () { trilho.scrollBy({ left: -passo(), behavior: 'smooth' }); });
    avancar.addEventListener('click', function () { trilho.scrollBy({ left: passo(), behavior: 'smooth' }); });

    function atualizar() {
      var maximo = trilho.scrollWidth - trilho.clientWidth;
      var temMais = maximo > 4;
      caixa.classList.toggle('carrossel--rola', temMais);
      voltar.disabled = trilho.scrollLeft <= 4;
      avancar.disabled = trilho.scrollLeft >= maximo - 4;
      var visivel = trilho.clientWidth / Math.max(trilho.scrollWidth, 1);
      var andou = temMais ? trilho.scrollLeft / maximo : 0;
      preenchido.style.width = (visivel * 100) + '%';
      preenchido.style.marginLeft = (andou * (1 - visivel) * 100) + '%';
      barra.hidden = !temMais;
    }
    trilho.addEventListener('scroll', function () { window.requestAnimationFrame(atualizar); }, { passive: true });
    window.addEventListener('resize', atualizar);
    caixa.atualizarCarrossel = atualizar;
    atualizar();
  }

  // ---------------------------------------------------------------
  // Partes comuns às duas páginas
  // ---------------------------------------------------------------

  // Textos simples (elementos com data-texto="caminho")
  parte('textos', function () {
    $$('[data-texto]').forEach(function (el) {
      var texto = pegar(el.getAttribute('data-texto'));
      if (texto === '') { el.hidden = true; return; }
      el.innerHTML = formatar(texto);
    });
    var slogan = pegar('slogan');
    if (slogan && !NO_CATALOGO) document.title = 'Ateliê Criativa | ' + slogan;
  });

  // Abas do catálogo dentro do menu (3 tracinhos)
  parte('menu: categorias', function () {
    var el = $('#menu-categorias');
    if (!el) return;
    el.innerHTML = categoriasComProduto.map(function (c) {
      return '<a href="' + linkAba(c.nome) + '">' + escapar(c.nome) + '</a>';
    }).join('');
  });

  // Depoimentos: o link do menu só aparece se houver depoimento
  var depoimentos = lista('depoimentos').filter(function (d) {
    return String(d.texto || '').trim() || fotosDe(d).length;
  });
  parte('menu: depoimentos', function () {
    $$('[data-se-depoimentos]').forEach(function (link) { link.hidden = !depoimentos.length; });
  });

  // Redes sociais
  function usuario(caminho) { return String(pegar(caminho)).trim().replace(/^@/, ''); }
  var insta = usuario('contato.instagram');
  var tiktok = usuario('contato.tiktok');
  var linkInsta = 'https://instagram.com/' + encodeURIComponent(insta);
  var linkTiktok = 'https://www.tiktok.com/@' + encodeURIComponent(tiktok);

  parte('redes', function () {
    $$('[data-rede]').forEach(function (botao) {
      var rede = botao.getAttribute('data-rede');
      var nome = rede === 'instagram' ? insta : tiktok;
      if (!nome) { botao.hidden = true; return; }
      botao.href = rede === 'instagram' ? linkInsta : linkTiktok;
      botao.innerHTML = icone(rede) + '<span>' + (rede === 'instagram' ? 'Instagram' : 'TikTok') +
        ' <strong>@' + escapar(nome) + '</strong></span>';
    });

    var rodape = $('#rodape-redes');
    if (rodape) {
      rodape.innerHTML =
        (insta ? '<a href="' + linkInsta + '" target="_blank" rel="noopener" aria-label="Instagram @' + escapar(insta) + '">' + icone('instagram') + '</a>' : '') +
        (tiktok ? '<a href="' + linkTiktok + '" target="_blank" rel="noopener" aria-label="TikTok @' + escapar(tiktok) + '">' + icone('tiktok') + '</a>' : '') +
        (insta || tiktok ? '<span>@' + escapar(insta || tiktok) + '</span>' : '');
    }
  });

  parte('rodapé', function () {
    var el = $('#rodape-copy');
    if (el) el.textContent = '© ' + new Date().getFullYear() + ' Ateliê Criativa. ' + pegar('rodape.direitos');
  });

  // ---------------------------------------------------------------
  // Página principal
  // ---------------------------------------------------------------
  if (!NO_CATALOGO) {

    parte('selos', function () {
      $('#selos').innerHTML = lista('topo.selos').map(function (selo) {
        return '<li class="selo"><span class="circulo-icone">' + icone(selo.icone) + '</span>' +
          '<span class="selo__texto">' + escapar(selo.texto) + '</span></li>';
      }).join('');
    });

    parte('topo', function () {
      var foto = caminhoFoto(pegar('topo.foto'));
      var arco = $('#hero-visual .hero__arco');
      if (foto) {
        arco.classList.add('hero__arco--foto');
        arco.innerHTML = imagem(foto, 'Peças do Ateliê Criativa', 'laco', 'hero__foto', true);
        ativarReservas(arco);
      } else {
        arco.innerHTML = '<img class="hero__monograma" src="imagens/logo/monograma-ac.png" alt="Monograma AC do Ateliê Criativa" width="2212" height="1632">';
      }
      $('#hero-visual').insertAdjacentHTML('beforeend', icone('borboleta', 'hero__borboleta'));
    });

    // Círculos das categorias: cada um abre a aba no catálogo
    parte('categorias', function () {
      $('#lista-categorias').innerHTML = categoriasComProduto.map(function (cat) {
        return '<li><a class="categoria" href="' + linkAba(cat.nome) + '">' +
          '<span class="circulo-icone circulo-icone--grande">' + icone(cat.icone) + '</span>' +
          '<span class="categoria__nome">' + escapar(cat.nome) + '</span>' +
          (cat.texto ? '<span class="categoria__texto">' + escapar(cat.texto) + '</span>' : '') + '</a></li>';
      }).join('');
    });

    // Faixa de produtos + botões de filtro
    parte('produtos', function () {
      var trilho = $('#carrossel-produtos');
      trilho.innerHTML = produtos.map(function (p) { return '<li class="carrossel__item">' + cardProduto(p) + '</li>'; }).join('');
      ativarReservas(trilho);
      var caixa = trilho.closest('[data-carrossel]');
      ativarCarrossel(caixa);

      var filtros = $('#filtros');
      if (categoriasComProduto.length < 2) { filtros.hidden = true; return; }
      filtros.innerHTML = '<button type="button" class="filtro" data-filtro="" aria-pressed="true">' + escapar(pegar('catalogo.abaTodos', 'Todos')) + '</button>' +
        categoriasComProduto.map(function (c) {
          return '<button type="button" class="filtro" data-filtro="' + escapar(c.apelido) + '" aria-pressed="false">' + escapar(c.nome) + '</button>';
        }).join('');

      filtros.addEventListener('click', function (e) {
        var botao = e.target.closest('[data-filtro]');
        if (!botao) return;
        var alvo = botao.getAttribute('data-filtro');
        $$('.carrossel__item', trilho).forEach(function (item) {
          item.hidden = alvo !== '' && $('.produto', item).getAttribute('data-categoria') !== alvo;
        });
        $$('.filtro', filtros).forEach(function (b) { b.setAttribute('aria-pressed', b === botao ? 'true' : 'false'); });
        trilho.scrollLeft = 0;
        caixa.atualizarCarrossel();
      });
    });

    parte('noivas', function () {
      var el = $('#noivas-itens');
      el.innerHTML = lista('noivas.itens').map(function (item) {
        var foto = fotosDe(item)[0];
        return '<li class="noivas__item">' +
          '<div class="noivas__visual">' + (foto ? imagem(foto, item.nome, item.icone) : reserva(item.icone)) + '</div>' +
          '<span class="noivas__nome">' + escapar(item.nome) + '</span></li>';
      }).join('');
      ativarReservas(el);
    });

    parte('sobre', function () {
      var foto = caminhoFoto(pegar('sobre.foto'));
      var el = $('#sobre-foto');
      el.innerHTML = foto ? imagem(foto, 'Ateliê Criativa', 'agulha') : reserva('agulha');
      ativarReservas(el);
      $('#diferenciais').innerHTML = lista('sobre.diferenciais').map(function (item) {
        return '<li><span class="diferenciais__check">' + icone('check') + '</span>' + escapar(item) + '</li>';
      }).join('');
    });

    parte('passos', function () {
      $('#passos').innerHTML = lista('comoEncomendar.passos').map(function (passo, i) {
        return '<li class="passo"><span class="passo__numero">' + ('0' + (i + 1)).slice(-2) + '</span>' +
          '<h3 class="passo__titulo">' + escapar(passo.titulo) + '</h3>' +
          '<p>' + escapar(passo.texto) + '</p></li>';
      }).join('');
    });

    // Depoimentos (a seção só aparece se tiver pelo menos 1)
    parte('depoimentos', function () {
      var secao = $('#depoimentos');
      if (!depoimentos.length) { secao.hidden = true; return; }
      var trilho = $('#lista-depoimentos');
      trilho.innerHTML = depoimentos.map(function (d) {
        var foto = fotosDe(d)[0];
        var texto = String(d.texto || '').trim();
        return '<li class="carrossel__item"><div class="depoimento">' +
          (foto ? '<div class="depoimento__foto">' + imagem(foto, 'Depoimento' + (d.nome ? ' de ' + d.nome : ''), 'coracao') + '</div>' : '') +
          (texto ? '<blockquote class="depoimento__texto"><p>' + escapar(texto) + '</p></blockquote>' : '') +
          (d.nome ? '<p class="depoimento__nome">' + escapar(d.nome) + '</p>' : '') +
          '</div></li>';
      }).join('');
      ativarReservas(trilho);
      secao.hidden = false;
      ativarCarrossel(trilho.closest('[data-carrossel]'));
    });
  }

  // ---------------------------------------------------------------
  // Página do catálogo: abas que passam para o lado
  // ---------------------------------------------------------------
  if (NO_CATALOGO) {
    parte('catálogo', function () {
      var listaAbas = $('#abas-lista');
      var paineis = $('#catalogo-paineis');

      var abas = [{ nome: pegar('catalogo.abaTodos', 'Todos'), apelido: 'todos', itens: produtos }]
        .concat(categoriasComProduto.map(function (c) { return { nome: c.nome, apelido: c.apelido, itens: produtosDa(c) }; }));

      listaAbas.innerHTML = abas.map(function (aba, i) {
        return '<button type="button" role="tab" class="aba" id="aba-' + aba.apelido + '" aria-controls="painel-' + aba.apelido +
          '" aria-selected="' + (i === 0) + '" data-aba="' + i + '">' + escapar(aba.nome) +
          ' <span class="aba__qtd">' + aba.itens.length + '</span></button>';
      }).join('');

      paineis.innerHTML = abas.map(function (aba) {
        return '<div class="catalogo__painel" role="tabpanel" id="painel-' + aba.apelido + '" aria-labelledby="aba-' + aba.apelido + '">' +
          '<div class="container"><div class="catalogo__grade">' +
          aba.itens.map(cardProduto).join('') +
          '</div></div></div>';
      }).join('');
      ativarReservas(paineis);

      var atual = -1;
      var botoesAbas = $$('.aba', listaAbas);
      var listaPaineis = $$('.catalogo__painel', paineis);

      function ajustarAltura() {
        if (listaPaineis[atual]) paineis.style.height = listaPaineis[atual].offsetHeight + 'px';
      }

      function marcar(i) {
        if (i === atual || !abas[i]) return;
        atual = i;
        botoesAbas.forEach(function (b, n) {
          b.setAttribute('aria-selected', n === i ? 'true' : 'false');
          b.tabIndex = n === i ? 0 : -1;
        });
        listaPaineis.forEach(function (p, n) { p.inert = n !== i; });
        // deixa a aba escolhida visível na barra de abas
        var botao = botoesAbas[i];
        listaAbas.scrollTo({ left: botao.offsetLeft - (listaAbas.clientWidth - botao.offsetWidth) / 2, behavior: 'smooth' });
        ajustarAltura();
        var endereco = i === 0 ? location.pathname + location.search : '#' + abas[i].apelido;
        if (history.replaceState) history.replaceState(null, '', endereco);
      }

      function irPara(i, suave) {
        if (!abas[i]) return;
        paineis.scrollTo({ left: i * paineis.clientWidth, behavior: suave ? 'smooth' : 'auto' });
        marcar(i);
        // se a pessoa já rolou para baixo, volta para o começo da lista
        var topoAbas = $('#abas').getBoundingClientRect().top + window.scrollY - $('#cabecalho').offsetHeight;
        if (window.scrollY > topoAbas + 4) window.scrollTo({ top: topoAbas, behavior: suave ? 'smooth' : 'auto' });
      }

      function indicePeloEndereco() {
        var alvo = apelido(decodeURIComponent(location.hash.slice(1)));
        for (var i = 0; i < abas.length; i++) if (abas[i].apelido === alvo) return i;
        return 0;
      }

      listaAbas.addEventListener('click', function (e) {
        var botao = e.target.closest('[data-aba]');
        if (botao) irPara(Number(botao.getAttribute('data-aba')), true);
      });

      // Setas do teclado nas abas
      listaAbas.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        var novo = Math.min(abas.length - 1, Math.max(0, atual + (e.key === 'ArrowRight' ? 1 : -1)));
        irPara(novo, true);
        botoesAbas[novo].focus();
      });

      // Arrastar para o lado troca a aba
      var espera;
      paineis.addEventListener('scroll', function () {
        clearTimeout(espera);
        espera = setTimeout(function () {
          marcar(Math.round(paineis.scrollLeft / paineis.clientWidth));
        }, 60);
      }, { passive: true });

      window.addEventListener('resize', function () {
        paineis.scrollLeft = atual * paineis.clientWidth;
        ajustarAltura();
      });
      window.addEventListener('load', ajustarAltura);

      // Links do menu (catalogo.html#tiaras) com a página já aberta
      window.addEventListener('hashchange', function () { irPara(indicePeloEndereco(), true); });

      var inicial = indicePeloEndereco();
      marcar(inicial);
      paineis.scrollLeft = inicial * paineis.clientWidth;
    });
  }

  // ---------------------------------------------------------------
  // Ficha do produto (abre ao tocar na foto ou no nome)
  // ---------------------------------------------------------------
  parte('ficha do produto', function () {
    var ficha = document.createElement('dialog');
    ficha.className = 'ficha';
    ficha.setAttribute('aria-label', 'Detalhes do produto');
    document.body.appendChild(ficha);

    function abrir(indice) {
      var p = produtos[indice];
      if (!p) return;
      var nome = String(p.nome).trim();
      var cat = categoriaDe(p);
      var nomeIcone = cat ? cat.icone : 'laco';
      var fotos = fotosDe(p);
      var preco = String(p.preco || '').trim();

      ficha.innerHTML =
        '<div class="ficha__caixa">' +
          '<button type="button" class="ficha__fechar" aria-label="Fechar">' + icone('fechar') + '</button>' +
          '<div class="ficha__galeria">' +
            '<ul class="ficha__fotos">' +
              (fotos.length
                ? fotos.map(function (f, n) { return '<li>' + imagem(f, nome + (fotos.length > 1 ? ', foto ' + (n + 1) : ''), nomeIcone, '', n === 0) + '</li>'; }).join('')
                : '<li>' + reserva(nomeIcone) + '</li>') +
            '</ul>' +
            (fotos.length > 1
              ? '<button type="button" class="ficha__seta ficha__seta--voltar" aria-label="Foto anterior">' + icone('seta') + '</button>' +
                '<button type="button" class="ficha__seta ficha__seta--avancar" aria-label="Próxima foto">' + icone('seta') + '</button>' +
                '<div class="ficha__pontos">' + fotos.map(function (f, n) { return '<span' + (n === 0 ? ' class="ativo"' : '') + '></span>'; }).join('') + '</div>'
              : '') +
          '</div>' +
          '<div class="ficha__info">' +
            (p.categoria ? '<p class="produto__categoria">' + escapar(p.categoria) + '</p>' : '') +
            '<h2 class="ficha__nome">' + escapar(nome) + '</h2>' +
            '<p class="produto__preco' + (preco ? '' : ' produto__preco--consulte') + '">' + escapar(preco || semPreco) + '</p>' +
            (p.descricao ? '<p class="ficha__descricao">' + escapar(p.descricao) + '</p>' : '') +
            '<a class="botao botao--rosa botao--icone ficha__botao" href="#" data-whatsapp="produto" data-produto="' + escapar(nome) + '">' +
              icone('whatsapp') + '<span>' + escapar(textoBotao) + '</span></a>' +
            (cat && !NO_CATALOGO ? '<a class="ficha__mais" href="' + linkAba(cat.nome) + '">Ver mais em ' + escapar(cat.nome) + icone('seta') + '</a>' : '') +
          '</div>' +
        '</div>';

      ativarReservas(ficha);
      prepararLinksWhatsapp(ficha);

      // Fotos passando para o lado
      var trilho = $('.ficha__fotos', ficha);
      var pontos = $$('.ficha__pontos span', ficha);
      if (pontos.length) {
        trilho.addEventListener('scroll', function () {
          var n = Math.round(trilho.scrollLeft / trilho.clientWidth);
          pontos.forEach(function (ponto, i) { ponto.classList.toggle('ativo', i === n); });
        }, { passive: true });
        $('.ficha__seta--voltar', ficha).addEventListener('click', function () { trilho.scrollBy({ left: -trilho.clientWidth, behavior: 'smooth' }); });
        $('.ficha__seta--avancar', ficha).addEventListener('click', function () { trilho.scrollBy({ left: trilho.clientWidth, behavior: 'smooth' }); });
      }
      $('.ficha__fechar', ficha).addEventListener('click', function () { ficha.close(); });

      document.documentElement.classList.add('ficha-aberta');
      if (ficha.showModal) ficha.showModal(); else ficha.setAttribute('open', '');
    }

    ficha.addEventListener('close', function () { document.documentElement.classList.remove('ficha-aberta'); });
    // Tocar fora da caixa fecha
    ficha.addEventListener('click', function (e) { if (e.target === ficha) ficha.close(); });

    document.addEventListener('click', function (e) {
      var alvo = e.target.closest('[data-abrir]');
      if (alvo) abrir(Number(alvo.getAttribute('data-abrir')));
    });
  });

  // ---------------------------------------------------------------
  // Botões do WhatsApp
  // ---------------------------------------------------------------
  parte('botões do WhatsApp', function () {
    $$('[data-botao-chamada]').forEach(function (b) {
      b.innerHTML = icone('whatsapp') + '<span>' + escapar(pegar('chamadaFinal.botao', 'Chamar no WhatsApp')) + '</span>';
    });
    var flutuante = $('.whatsapp-flutuante');
    if (flutuante) flutuante.innerHTML = icone('whatsapp');
    prepararLinksWhatsapp();
  });

  // ---------------------------------------------------------------
  // Menu do celular (3 tracinhos) e sombra do menu ao rolar
  // ---------------------------------------------------------------
  parte('menu', function () {
    var botao = $('#menu-abrir');
    var cabecalho = $('#cabecalho');

    function abrir(sim) {
      document.body.classList.toggle('menu-aberto', sim);
      botao.setAttribute('aria-expanded', sim ? 'true' : 'false');
      botao.setAttribute('aria-label', sim ? 'Fechar menu' : 'Abrir menu');
    }

    botao.addEventListener('click', function () { abrir(!document.body.classList.contains('menu-aberto')); });
    $('#menu').addEventListener('click', function (e) { if (e.target.closest('a')) abrir(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') abrir(false); });

    function sombra() { cabecalho.classList.toggle('cabecalho--rolado', window.scrollY > 8); }
    window.addEventListener('scroll', sombra, { passive: true });
    sombra();
  });

  // Na página principal: se abriu com #endereço (ex.: #noivas), rola até lá depois de montar
  if (!NO_CATALOGO && location.hash) {
    var destino = document.getElementById(location.hash.slice(1));
    if (destino && !destino.hidden) destino.scrollIntoView();
  }
})();
