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
    sacola: '<path d="M5.2 8h13.6l-1 11.4a1.6 1.6 0 0 1-1.6 1.5H7.8a1.6 1.6 0 0 1-1.6-1.5z"/><path d="M8.8 10.6V7.2a3.2 3.2 0 0 1 6.4 0v3.4"/>',
    mais: '<path d="M12 5.5v13M5.5 12h13"/>',
    menos: '<path d="M5.5 12h13"/>',
    lixeira: '<path d="M4.8 6.8h14.4M9.6 6.8V4.9c0-.5.4-.9.9-.9h3c.5 0 .9.4.9.9v1.9"/><path d="m6.6 6.8.9 12.4c.1.8.7 1.4 1.5 1.4h6c.8 0 1.4-.6 1.5-1.4l.9-12.4"/>',
    local: '<path d="M12 21s-6.4-5.8-6.4-11a6.4 6.4 0 0 1 12.8 0c0 5.2-6.4 11-6.4 11z"/><circle cx="12" cy="10" r="2.3"/>',
    seta: '<path d="m9 5 7 7-7 7"/>',
    play: '<circle cx="12" cy="12" r="8.6"/><path d="M10.2 8.8v6.4l5-3.2z"/>',
    cartao: '<rect x="3.2" y="6" width="17.6" height="12.4" rx="2"/><path d="M3.2 9.8h17.6M6.6 14.6h3.6"/>',
    presente: '<rect x="4" y="9.4" width="16" height="4" rx=".8"/><path d="M5.4 13.4v6.2c0 .5.4.9.9.9h11.4c.5 0 .9-.4.9-.9v-6.2M12 9.4v11.1"/><path d="M12 9.4c-1.2-2.8-4.6-4.2-5.4-2.6-.7 1.4 1.4 2.6 5.4 2.6zM12 9.4c1.2-2.8 4.6-4.2 5.4-2.6.7 1.4-1.4 2.6-5.4 2.6z"/>',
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

  var textoBotao = pegar('secaoProdutos.botao', 'Adicionar à sacola');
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
        '<button type="button" class="botao botao--rosa botao--pequeno botao--icone produto__botao" data-adicionar="' + indice + '"' +
          ' aria-label="' + escapar(textoBotao + ': ' + nome) + '">' + icone('sacola') + '<span>' + escapar(textoBotao) + '</span></button>' +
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

  // Faixa de promoção (ligada pelo painel). Some sozinha depois do dia "ate".
  parte('promoção', function () {
    var texto = String(pegar('promocao.texto', '') || '').trim();
    if (!sim(pegar('promocao.ligada', false)) || !texto) return;
    var ate = String(pegar('promocao.ate', '') || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (ate && new Date() > new Date(+ate[1], +ate[2] - 1, +ate[3], 23, 59, 59)) return;
    var faixa = document.createElement('a');
    faixa.className = 'faixa-promo';
    faixa.href = 'catalogo.html';
    faixa.innerHTML = icone('presente') + '<span>' + formatar(texto) + '</span>';
    var topo = $('.faixa-topo');
    if (topo) topo.parentNode.insertBefore(faixa, topo); else document.body.insertBefore(faixa, document.body.firstChild);
  });

  // Formas de pagamento no rodapé
  parte('rodapé: pagamento', function () {
    var pagamento = formasDePagamento();
    var envio = $('.rodape__envio');
    if (!pagamento || !envio) return;
    var p = document.createElement('p');
    p.className = 'rodape__pagamento';
    p.textContent = 'Pagamento: ' + pagamento;
    envio.insertAdjacentElement('afterend', p);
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
        $('#hero-visual').classList.add('hero__visual--foto');
        arco.innerHTML = imagem(foto, pegar('topo.fotoDescricao', 'Ateliê Criativa'), 'laco', 'hero__foto', true);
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
      var pagamento = formasDePagamento();
      if (pagamento) {
        var linha = document.createElement('p');
        linha.className = 'pagamento-linha';
        linha.innerHTML = icone('cartao') + '<span><strong>Formas de pagamento:</strong> ' + escapar(pagamento) + '</span>';
        $('#passos').insertAdjacentElement('afterend', linha);
      }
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
  // Cores: transforma o nome da cor numa bolinha colorida
  // ---------------------------------------------------------------
  var CORES = {
    'rosa': '#F2AEBB', 'rosa bebe': '#F8CFD8', 'rosa claro': '#F8D7DD', 'rosa chiclete': '#F06FA4', 'pink': '#E7548A',
    'rosa antigo': '#C98B92', 'goiaba': '#F07E86', 'salmao': '#F4A28C', 'coral': '#F7876B', 'pessego': '#FFC8A8',
    'branco': '#FFFFFF', 'off white': '#FAF6F1', 'off-white': '#FAF6F1', 'perola': '#F4EFE6', 'marfim': '#FFFBEF',
    'creme': '#F3E9D2', 'bege': '#E8D5B7', 'nude': '#E3BC9A', 'champanhe': '#EBD8BC', 'caramelo': '#C68B59',
    'marrom': '#8B5E3C', 'chocolate': '#5D3A22', 'terracota': '#C8664B', 'mostarda': '#D8A31A', 'amarelo': '#F6D55C',
    'amarelo bebe': '#FBEAA0', 'laranja': '#F39C4A', 'vermelho': '#D64545', 'vinho': '#7B1E3A', 'bordo': '#6E1F2E',
    'lilas': '#C8A2C8', 'lavanda': '#D7C4E8', 'roxo': '#7E57C2', 'azul': '#5B8DEF', 'azul bebe': '#BFD9F2',
    'azul claro': '#A9CCE3', 'azul celeste': '#87CEEB', 'azul royal': '#2E5BD8', 'azul marinho': '#1F2E5A',
    'turquesa': '#3FB6D9', 'tiffany': '#81D8D0', 'verde': '#6FAF7A', 'verde agua': '#9ED9CC', 'verde menta': '#A8E6CF',
    'verde bebe': '#CFEBD6', 'verde oliva': '#7D8B4E', 'verde musgo': '#55633A', 'verde bandeira': '#1E8C45',
    'dourado': '#C9A24B', 'ouro': '#C9A24B', 'prata': '#C0C0C0', 'rose gold': '#D9A29B', 'cinza': '#9E9E9E',
    'cinza claro': '#D6D6D6', 'grafite': '#4A4A4A', 'preto': '#222222', 'colorido': 'conic-gradient(#F2AEBB, #F6D55C, #9ED9CC, #5B8DEF, #C8A2C8, #F2AEBB)'
  };

  // "Goiabinha #F07E86" → { nome: "Goiabinha", fundo: "#F07E86" }
  function lerCor(texto) {
    var t = String(texto || '').trim();
    var codigo = t.match(/#([0-9a-f]{3}|[0-9a-f]{6})\b/i);
    var nome = t.replace(/#([0-9a-f]{3}|[0-9a-f]{6})\b/i, '').trim() || t;
    var chave = normalizar(nome);
    var fundo = codigo ? codigo[0] : (CORES[chave] || CORES[chave.split(' ')[0]] || '');
    return { nome: nome, fundo: fundo };
  }

  function coresDe(p) {
    var c = p && p.cores;
    var lista = Array.isArray(c) ? c : String(c || '').split(',');
    return lista.map(function (x) { return String(x || '').trim(); }).filter(Boolean).map(lerCor);
  }

  // Marcado no painel: "A cliente escolhe a cor" / "Personalização com nome"
  function sim(v) { return v === true || /^sim$/i.test(String(v || '')); }
  function escolheCor(p) {
    if (!p) return false;
    if (p.escolherCor === undefined) return coresDe(p).length > 0; // produto antigo: vale a lista de cores
    return sim(p.escolherCor);
  }
  function temPersonalizacao(p) { return !!p && sim(p.personalizavel); }

  // Tamanhos (ex.: sapatinho): marcado no painel "A cliente escolhe o tamanho"
  function tamanhosDe(p) {
    var t = p && p.tamanhos;
    var lista = Array.isArray(t) ? t : String(t || '').split(',');
    return lista.map(function (x) { return String(x || '').trim(); }).filter(Boolean);
  }
  function escolheTamanho(p) { return !!p && sim(p.escolherTamanho); }
  function temOpcoes(p) { return escolheCor(p) || escolheTamanho(p) || temPersonalizacao(p); }

  // Vídeo do produto (link do TikTok ou do Instagram)
  function videoDe(p) {
    var link = String((p && p.video) || '').trim();
    if (!/^https:\/\//i.test(link)) return null;
    var m = link.match(/tiktok\.com\/.*\/video\/(\d+)/i);
    if (m) return { link: link, rede: 'TikTok', embutir: 'https://www.tiktok.com/player/v1/' + m[1] + '?description=0&music_info=0&rel=0' };
    m = link.match(/instagram\.com\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]+)/i);
    if (m) return { link: link, rede: 'Instagram', embutir: 'https://www.instagram.com/' + (m[1] === 'p' ? 'p' : 'reel') + '/' + m[2] + '/embed/' };
    return { link: link, rede: /tiktok/i.test(link) ? 'TikTok' : /instagram/i.test(link) ? 'Instagram' : '', embutir: '' };
  }

  // "Pix, Cartão de crédito e Cartão de débito" -> "Pix, cartão de crédito ou cartão de débito"
  function formasDePagamento() {
    var formas = lista('pagamento.formas').map(function (f) { return String(f || '').trim(); }).filter(Boolean)
      .map(function (f, i) { return i ? f.charAt(0).toLowerCase() + f.slice(1) : f; });
    if (!formas.length) return '';
    var texto = formas.length > 1 ? formas.slice(0, -1).join(', ') + ' ou ' + formas[formas.length - 1] : formas[0];
    var parcelas = String(pegar('pagamento.parcelamento', '') || '').trim();
    return texto + (parcelas ? ' (' + parcelas + ')' : '');
  }

  function quantasCoresDe(p) {
    var n = parseInt(p && p.quantasCores, 10);
    return n > 1 ? n : 1;
  }

  // ---------------------------------------------------------------
  // Preços: "R$ 1.250,00" → 1250
  // ---------------------------------------------------------------
  function lerPreco(texto) {
    var t = String(texto || '');
    var m = t.replace(/\s/g, '').match(/(\d{1,3}(?:\.\d{3})+|\d+)(?:[,.](\d{1,2}))?/);
    if (!m) return null;
    return { valor: parseFloat(m[1].replace(/\./g, '') + '.' + ((m[2] || '0') + '0').slice(0, 2)), aPartir: /partir/i.test(t) };
  }

  function dinheiro(valor) {
    return 'R$ ' + valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function produtoPeloNome(nome) {
    var alvo = normalizar(nome);
    for (var i = 0; i < produtos.length; i++) if (normalizar(produtos[i].nome) === alvo) return produtos[i];
    return null;
  }

  // ---------------------------------------------------------------
  // Sacola (fica guardada no celular da cliente)
  // ---------------------------------------------------------------
  var Sacola = (function () {
    var CHAVE = 'atelie-sacola';
    var CHAVE_ENTREGA = 'atelie-entrega';

    function ler(chave, padrao) {
      try { var v = JSON.parse(localStorage.getItem(chave)); return v || padrao; } catch (e) { return padrao; }
    }
    function gravar(chave, valor) { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) { /* modo anônimo */ } }

    var ouvintes = [];
    function avisar() { ouvintes.forEach(function (f) { f(); }); }
    window.addEventListener('storage', function (e) { if (e.key === CHAVE || e.key === CHAVE_ENTREGA) avisar(); });

    return {
      itens: function () {
        return ler(CHAVE, []).filter(function (i) { return i && i.nome && i.qtd > 0; });
      },
      adicionar: function (item) {
        var itens = this.itens();
        var igual = itens.filter(function (i) {
          return i.nome === item.nome && (i.cores || []).join('|') === (item.cores || []).join('|') &&
            (i.tamanho || '') === (item.tamanho || '') && (i.obs || '') === (item.obs || '');
        })[0];
        if (igual) igual.qtd = Math.min(99, igual.qtd + item.qtd); else itens.push(item);
        gravar(CHAVE, itens);
        avisar();
      },
      mudarQtd: function (posicao, qtd) {
        var itens = this.itens();
        if (!itens[posicao]) return;
        if (qtd <= 0) itens.splice(posicao, 1); else itens[posicao].qtd = Math.min(99, qtd);
        gravar(CHAVE, itens);
        avisar();
      },
      esvaziar: function () { gravar(CHAVE, []); avisar(); },
      quantidade: function () { return this.itens().reduce(function (s, i) { return s + i.qtd; }, 0); },
      entrega: function () { return ler(CHAVE_ENTREGA, {}); },
      guardarEntrega: function (dados) { gravar(CHAVE_ENTREGA, dados); },
      aoMudar: function (f) { ouvintes.push(f); }
    };
  })();

  // ---------------------------------------------------------------
  // Frete estimado pelo estado (tabela em dados/site.js, parte 6)
  // ---------------------------------------------------------------
  var REGIOES = {
    'Norte': ['AC', 'AP', 'AM', 'PA', 'RO', 'RR', 'TO'],
    'Nordeste': ['AL', 'BA', 'CE', 'MA', 'PB', 'PE', 'PI', 'RN', 'SE'],
    'Centro-Oeste': ['DF', 'GO', 'MT', 'MS'],
    'Sudeste': ['ES', 'MG', 'RJ', 'SP'],
    'Sul': ['PR', 'RS', 'SC']
  };

  function regiaoDe(uf) {
    for (var r in REGIOES) if (REGIOES[r].indexOf(uf) !== -1) return r;
    return '';
  }

  // Devolve { valor: número | null, gratis: bool }
  function freteEstimado(uf, subtotal, subtotalCompleto) {
    if (!uf) return { valor: null };
    var limite = lerPreco(pegar('frete.gratisAcimaDe'));
    if (limite && subtotalCompleto && subtotal >= limite.valor) return { valor: 0, gratis: true };
    var porEstado = pegar('frete.porEstado', {});
    var porRegiao = pegar('frete.porRegiao', {});
    var preco = lerPreco(porEstado[uf] || porRegiao[regiaoDe(uf)]);
    return { valor: preco ? preco.valor : null };
  }

  // Frete calculado de verdade (Melhor Envio, pela Cloudflare)
  var CALCULO_FRETE = String(pegar('frete.enderecoCalculo', '') || '').trim();
  var calculoFrete = { chave: '', estado: '' }; // carregando | erro

  function soDigitos(t) { return String(t || '').replace(/\D/g, ''); }

  function nomeDoFrete(o) { return o.servico + (o.empresa && o.empresa !== o.servico ? ' (' + o.empresa + ')' : ''); }
  function idDoFrete(o) { return o.empresa + '|' + o.servico; }
  function prazoDoFrete(o) { return o.prazo ? o.prazo : o.dias ? 'até ' + o.dias + (o.dias > 1 ? ' dias úteis' : ' dia útil') : ''; }
  function valorDoFrete(o, gratis) { return gratis ? 'Grátis' : o.valor === null ? 'A combinar' : dinheiro(o.valor); }

  // Peso e medidas de cada item (do produto ou o pacote padrão)
  function itensParaFrete(linhas) {
    var padrao = pegar('frete.pacotePadrao', {});
    return linhas.map(function (l) {
      var p = l.produto || {};
      return {
        peso: Number(p.peso) || Number(padrao.peso) || 300,
        altura: Number(p.altura) || Number(padrao.altura) || 6,
        largura: Number(p.largura) || Number(padrao.largura) || 15,
        comprimento: Number(p.comprimento) || Number(padrao.comprimento) || 20,
        valor: pegar('frete.declararValor', false) === true && l.preco ? l.preco.valor : 0,
        quantidade: l.item.qtd
      };
    });
  }

  // Entrega local (ex.: Uber em São Paulo capital), parte 6 do dados/site.js
  function entregaLocal(entrega) {
    var cfg = pegar('frete.entregaLocal', null);
    if (!cfg || !cfg.nome) return null;
    var naCidade = entrega.cidade
      ? normalizar(entrega.cidade) === normalizar(cfg.cidade) && String(entrega.uf || '').toUpperCase() === String(cfg.uf || '').toUpperCase()
      : (cfg.faixasCep || []).some(function (f) {
          var cep = Number(soDigitos(entrega.cep));
          return cep >= Number(soDigitos(f[0])) && cep <= Number(soDigitos(f[1]));
        });
    if (!naCidade) return null;
    var preco = lerPreco(cfg.valor);
    return { servico: String(cfg.nome), empresa: '', dias: null, prazo: String(cfg.prazo || ''), valor: preco ? preco.valor : null, local: true };
  }

  function chaveDoFrete(cep, linhas) {
    return soDigitos(cep) + ':' + linhas.map(function (l) { return l.item.nome + 'x' + l.item.qtd; }).join(',');
  }

  function resumo() {
    var itens = Sacola.itens();
    var subtotal = 0, completo = true, aPartir = false;
    var linhas = itens.map(function (item) {
      var p = produtoPeloNome(item.nome);
      var preco = lerPreco(p ? p.preco : item.preco);
      if (preco) { subtotal += preco.valor * item.qtd; if (preco.aPartir) aPartir = true; } else completo = false;
      return { item: item, produto: p, preco: preco };
    });
    var entrega = Sacola.entrega();
    var frete;
    if (CALCULO_FRETE) {
      var chave = chaveDoFrete(entrega.cep, linhas);
      var margem = Math.max(0, Number(pegar('frete.margem', 0)) || 0);
      var empresas = lista('frete.empresas').map(normalizar);
      var servicos = lista('frete.servicos').map(normalizar);
      var opcoes = entrega.cotacao && entrega.cotacao.chave === chave ? entrega.cotacao.opcoes || [] : null;
      if (opcoes === null && calculoFrete.chave === chave && calculoFrete.estado === 'erro') opcoes = [];
      if (opcoes) {
        opcoes = opcoes.filter(function (o) {
          return (!empresas.length || empresas.indexOf(normalizar(o.empresa)) !== -1) &&
            (!servicos.length || servicos.indexOf(normalizar(o.servico)) !== -1);
        }).map(function (o) {
          return { servico: o.servico, empresa: o.empresa, dias: o.dias, valor: Math.round(o.valor * (100 + margem)) / 100 };
        });
        // Entrega local (ex.: Uber em São Paulo capital) aparece primeiro
        var local = entregaLocal(entrega);
        if (local) opcoes.unshift(local);
      }
      var limite = lerPreco(pegar('frete.gratisAcimaDe'));
      var gratis = !!(limite && completo && !aPartir && subtotal >= limite.valor);
      // O frete grátis vale para a opção mais barata (com valor)
      var maisBarata = null;
      (opcoes || []).forEach(function (o) { if (o.valor !== null && (!maisBarata || o.valor < maisBarata.valor)) maisBarata = o; });
      frete = { valor: null, calculado: true, chave: chave, opcoes: opcoes, gratisEm: gratis ? maisBarata : null };
      if (opcoes && opcoes.length) {
        var escolhida = opcoes.filter(function (o) { return idDoFrete(o) === entrega.escolha; })[0] || opcoes[0];
        frete.opcao = escolhida;
        frete.gratis = !!(gratis && escolhida === maisBarata);
        frete.valor = frete.gratis ? 0 : escolhida.valor;
      }
    } else {
      frete = freteEstimado(entrega.uf, subtotal, completo && !aPartir);
    }
    return { linhas: linhas, subtotal: subtotal, completo: completo, aPartir: aPartir, entrega: entrega, frete: frete };
  }

  // Mensagem do pedido que vai pronta para o WhatsApp
  function mensagemDoPedido(codigo) {
    var r = resumo();
    var partes = [pegar('mensagensWhatsapp.pedidoInicio', 'Olá, Ateliê Criativa! Quero fazer este pedido pelo site:'), '', '*Pedido ' + codigo + '*', ''];
    r.linhas.forEach(function (l, i) {
      var it = l.item;
      partes.push('*' + (i + 1) + '. ' + it.nome + '*');
      partes.push('Quantidade: ' + it.qtd);
      if (it.cores && it.cores.length) partes.push((it.cores.length > 1 ? 'Cores: ' : 'Cor: ') + it.cores.join(', '));
      if (it.tamanho) partes.push('Tamanho: ' + it.tamanho);
      if (it.obs) partes.push('Personalização: ' + it.obs);
      partes.push('Valor: ' + (l.preco ? (l.preco.aPartir ? 'a partir de ' : '') + dinheiro(l.preco.valor) + (it.qtd > 1 ? ' cada' : '') : 'a consultar'));
      partes.push('');
    });
    if (r.subtotal > 0) partes.push('*Subtotal:* ' + (r.aPartir ? 'a partir de ' : '') + dinheiro(r.subtotal) + (r.completo ? '' : ' + itens a consultar'));
    if (r.entrega.cep) partes.push('*Entrega:* CEP ' + r.entrega.cep + (r.entrega.cidade ? ', ' + r.entrega.cidade + '/' + r.entrega.uf : ''));
    if (r.frete.opcao) {
      partes.push('*Frete:* ' + nomeDoFrete(r.frete.opcao) + ' - ' + valorDoFrete(r.frete.opcao, r.frete.gratis).toLowerCase() +
        (prazoDoFrete(r.frete.opcao) ? ' - ' + prazoDoFrete(r.frete.opcao) : ''));
    } else {
      partes.push('*Frete:* ' + (r.frete.gratis ? 'grátis' : r.frete.valor !== null ? dinheiro(r.frete.valor) + ' (estimado)' : 'a calcular'));
    }
    if (r.subtotal > 0 && r.completo && r.frete.valor !== null) {
      partes.push('*Total' + (r.frete.calculado && !r.aPartir ? ':* ' : ' estimado:* ') + (r.aPartir ? 'a partir de ' : '') + dinheiro(r.subtotal + r.frete.valor));
    }
    if (r.entrega.nome) partes.push('*Nome:* ' + r.entrega.nome);
    partes.push('', pegar('mensagensWhatsapp.pedidoFim', 'Pode confirmar o pedido, as cores e o prazo?'));
    return partes.join('\n');
  }

  // ---------------------------------------------------------------
  // Avisinho "Adicionado à sacola"
  // ---------------------------------------------------------------
  var abrirSacola = function () {};
  function avisinho(texto) {
    var el = $('.avisinho');
    if (!el) {
      el = document.createElement('div');
      el.className = 'avisinho';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.innerHTML = '<span>' + icone('check') + escapar(texto) + '</span><button type="button">Ver sacola</button>';
    $('button', el).onclick = function () { el.classList.remove('avisinho--ativo'); abrirSacola(); };
    el.classList.add('avisinho--ativo');
    clearTimeout(el.tempo);
    el.tempo = setTimeout(function () { el.classList.remove('avisinho--ativo'); }, 3500);
  }

  // ---------------------------------------------------------------
  // Ficha do produto (abre ao tocar na foto ou no nome)
  // ---------------------------------------------------------------
  var abrirFicha = function () {};

  parte('ficha do produto', function () {
    var ficha = document.createElement('dialog');
    ficha.className = 'ficha';
    ficha.setAttribute('aria-label', 'Detalhes do produto');
    document.body.appendChild(ficha);

    abrirFicha = function (indice, pedirCor) {
      var p = produtos[indice];
      if (!p) return;
      var nome = String(p.nome).trim();
      var cat = categoriaDe(p);
      var nomeIcone = cat ? cat.icone : 'laco';
      var fotos = fotosDe(p);
      var preco = String(p.preco || '').trim();
      var temCor = escolheCor(p);
      var cores = temCor ? coresDe(p) : [];
      var quantas = cores.length ? Math.min(quantasCoresDe(p), cores.length) : quantasCoresDe(p);
      var personalizavel = temPersonalizacao(p);
      var tamanhos = escolheTamanho(p) ? tamanhosDe(p) : [];
      var tamanho = '';
      var video = videoDe(p);
      var escolhidas = [];
      var qtd = 1;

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
            (video ? '<div class="ficha__video" data-video>' +
                '<button type="button" class="ficha__video-botao" data-ver-video>' + icone('play') +
                '<span>Assistir ao vídeo' + (video.rede ? '<small>' + escapar(video.rede) + '</small>' : '') + '</span></button></div>' : '') +

            '<div class="opcoes">' +
              (cores.length
                ? '<div class="opcoes__grupo"><p class="opcoes__rotulo">' + (quantas > 1 ? 'Escolha ' + quantas + ' cores' : 'Escolha a cor') +
                    ' <span class="opcoes__contagem" aria-live="polite"></span></p>' +
                  '<div class="cores" role="group" aria-label="Cores">' + cores.map(function (c, n) {
                    return '<button type="button" class="cor" data-cor="' + n + '" aria-pressed="false">' +
                      '<span class="cor__bolinha' + (c.fundo ? '' : ' cor__bolinha--sem') + '"' + (c.fundo ? ' style="background:' + escapar(c.fundo) + '"' : '') + '></span>' +
                      escapar(c.nome) + '</button>';
                  }).join('') + '</div>' +
                  '<p class="opcoes__erro" hidden></p></div>'
                // Sem lista de cores: a cliente escreve a cor que quer
                : !temCor ? '<p class="opcoes__erro" hidden></p>'
                : '<label class="opcoes__grupo"><span class="opcoes__rotulo">' + (quantas > 1 ? 'Quais ' + quantas + ' cores você quer?' : 'Qual cor você quer?') + '</span>' +
                    '<input type="text" class="opcoes__campo" data-cor-escrita maxlength="120" placeholder="' + (quantas > 1 ? 'Ex.: rosa, branco, lilás…' : 'Ex.: rosa bebê') + '">' +
                    '<span class="opcoes__erro" hidden></span></label>') +
              (tamanhos.length
                ? '<div class="opcoes__grupo"><p class="opcoes__rotulo">Escolha o tamanho</p>' +
                  '<div class="tamanhos" role="group" aria-label="Tamanhos">' + tamanhos.map(function (t) {
                    return '<button type="button" class="tamanho" data-tamanho="' + escapar(t) + '" aria-pressed="false">' + escapar(t) + '</button>';
                  }).join('') + '</div>' +
                  '<p class="opcoes__erro" data-erro-tamanho hidden></p></div>'
                : '') +
              '<div class="opcoes__grupo opcoes__linha"><p class="opcoes__rotulo">Quantidade</p>' +
                '<div class="contador"><button type="button" data-qtd="-1" aria-label="Diminuir">' + icone('menos') + '</button>' +
                '<span class="contador__numero" aria-live="polite">1</span>' +
                '<button type="button" data-qtd="1" aria-label="Aumentar">' + icone('mais') + '</button></div></div>' +
              (personalizavel
                ? '<label class="opcoes__grupo"><span class="opcoes__rotulo">' + escapar(pegar('sacola.personalizacao', 'Personalização (opcional)')) + '</span>' +
                    '<input type="text" class="opcoes__campo" data-personalizacao maxlength="120" placeholder="' + escapar(pegar('sacola.dicaPersonalizacao', '')) + '"></label>'
                : '') +
            '</div>' +

            '<button type="button" class="botao botao--rosa botao--icone ficha__botao" data-colocar>' +
              icone('sacola') + '<span>' + escapar(textoBotao) + '</span></button>' +
            '<a class="ficha__duvida" href="#" data-whatsapp="produto" data-produto="' + escapar(nome) + '">' +
              icone('whatsapp') + 'Tirar dúvida no WhatsApp</a>' +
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

      // Cores
      var erroCor = $('.opcoes__erro', ficha);
      var contagem = $('.opcoes__contagem', ficha);
      function desenharCores() {
        $$('.cor', ficha).forEach(function (b) {
          b.setAttribute('aria-pressed', escolhidas.indexOf(Number(b.getAttribute('data-cor'))) !== -1 ? 'true' : 'false');
        });
        if (contagem) contagem.textContent = quantas > 1 ? '(' + escolhidas.length + ' de ' + quantas + ')' : '';
        if (erroCor && escolhidas.length >= quantas) erroCor.hidden = true;
      }
      $$('.cor', ficha).forEach(function (b) {
        b.addEventListener('click', function () {
          var n = Number(b.getAttribute('data-cor'));
          var pos = escolhidas.indexOf(n);
          if (pos !== -1) escolhidas.splice(pos, 1);
          else if (quantas === 1) escolhidas = [n];
          else if (escolhidas.length < quantas) escolhidas.push(n);
          else { erroCor.textContent = 'Você já escolheu ' + quantas + ' cores. Toque numa cor marcada para trocar.'; erroCor.hidden = false; }
          desenharCores();
        });
      });
      desenharCores();

      var campoCor = $('[data-cor-escrita]', ficha);
      if (campoCor) campoCor.addEventListener('input', function () { if (campoCor.value.trim()) erroCor.hidden = true; });

      // Tamanho
      var erroTamanho = $('[data-erro-tamanho]', ficha);
      $$('.tamanho', ficha).forEach(function (b) {
        b.addEventListener('click', function () {
          tamanho = b.getAttribute('data-tamanho');
          $$('.tamanho', ficha).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          erroTamanho.hidden = true;
        });
      });

      // Vídeo: só carrega quando a cliente toca (o site continua leve)
      var botaoVideo = $('[data-ver-video]', ficha);
      if (botaoVideo) botaoVideo.addEventListener('click', function () {
        if (!video.embutir) { window.open(video.link, '_blank', 'noopener'); return; }
        var caixa = $('[data-video]', ficha);
        caixa.classList.add('ficha__video--aberto', 'ficha__video--' + video.rede.toLowerCase());
        caixa.innerHTML = '<iframe src="' + escapar(video.embutir) + '" title="Vídeo: ' + escapar(nome) + '" ' +
          'allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>' +
          '<a class="ficha__video-link" href="' + escapar(video.link) + '" target="_blank" rel="noopener">Abrir no ' + escapar(video.rede) + '</a>';
      });

      // Quantidade
      $$('[data-qtd]', ficha).forEach(function (b) {
        b.addEventListener('click', function () {
          qtd = Math.max(1, Math.min(99, qtd + Number(b.getAttribute('data-qtd'))));
          $('.contador__numero', ficha).textContent = qtd;
        });
      });

      // Adicionar à sacola
      $('[data-colocar]', ficha).addEventListener('click', function () {
        var corEscrita = $('[data-cor-escrita]', ficha);
        if (corEscrita && !corEscrita.value.trim()) {
          erroCor.textContent = 'Escreva a cor que você quer para continuar.';
          erroCor.hidden = false;
          corEscrita.focus();
          return;
        }
        if (cores.length && escolhidas.length < quantas) {
          erroCor.textContent = quantas > 1 ? 'Escolha ' + quantas + ' cores para continuar.' : 'Escolha a cor para continuar.';
          erroCor.hidden = false;
          erroCor.closest('.opcoes__grupo').scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        if (tamanhos.length && !tamanho) {
          erroTamanho.textContent = 'Escolha o tamanho para continuar.';
          erroTamanho.hidden = false;
          erroTamanho.closest('.opcoes__grupo').scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        Sacola.adicionar({
          nome: nome,
          preco: preco,
          cores: corEscrita ? [corEscrita.value.trim().slice(0, 120)] : escolhidas.map(function (n) { return cores[n].nome; }),
          qtd: qtd,
          tamanho: tamanho,
          obs: personalizavel ? $('[data-personalizacao]', ficha).value.trim().slice(0, 120) : ''
        });
        ficha.close();
        avisinho(nome + ' na sacola');
      });

      $('.ficha__fechar', ficha).addEventListener('click', function () { ficha.close(); });

      document.documentElement.classList.add('ficha-aberta');
      if (ficha.showModal) ficha.showModal(); else ficha.setAttribute('open', '');

      if (pedirCor && temOpcoes(p)) {
        setTimeout(function () { $('.opcoes', ficha).scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 250);
      }
    };

    ficha.addEventListener('close', function () { document.documentElement.classList.remove('ficha-aberta'); });
    // Tocar fora da caixa fecha
    ficha.addEventListener('click', function (e) { if (e.target === ficha) ficha.close(); });

    document.addEventListener('click', function (e) {
      var alvo = e.target.closest('[data-abrir]');
      if (alvo) { abrirFicha(Number(alvo.getAttribute('data-abrir'))); return; }

      // Botão "Adicionar à sacola" do card: se tiver cor ou nome para escolher, abre a ficha;
      // se não, vai direto para a sacola
      var botao = e.target.closest('[data-adicionar]');
      if (!botao) return;
      var indice = Number(botao.getAttribute('data-adicionar'));
      var p = produtos[indice];
      if (!p) return;
      if (temOpcoes(p)) { abrirFicha(indice, true); return; }
      Sacola.adicionar({ nome: String(p.nome).trim(), preco: String(p.preco || '').trim(), cores: [], qtd: 1, obs: '' });
      avisinho(String(p.nome).trim() + ' na sacola');
    });
  });

  // ---------------------------------------------------------------
  // Sacola: botão no menu, janela com os itens, CEP e envio pelo WhatsApp
  // ---------------------------------------------------------------
  parte('sacola', function () {
    // Botão da sacola no menu (com o número de itens)
    var linha = $('.cabecalho__linha');
    var botaoMenu = document.createElement('button');
    botaoMenu.type = 'button';
    botaoMenu.className = 'sacola-botao';
    botaoMenu.setAttribute('aria-label', 'Abrir sacola');
    botaoMenu.innerHTML = icone('sacola') + '<span class="sacola-botao__qtd" hidden></span>';
    linha.insertBefore(botaoMenu, $('#menu-abrir'));

    var janela = document.createElement('dialog');
    janela.className = 'sacola';
    janela.setAttribute('aria-label', pegar('sacola.titulo', 'Sua sacola'));
    document.body.appendChild(janela);

    var tela = document.createElement('div');
    tela.className = 'redirecionando';
    tela.hidden = true;
    document.body.appendChild(tela);

    var ultimaQtd = Sacola.quantidade();
    function atualizarBotao() {
      var n = Sacola.quantidade();
      if (n > ultimaQtd) {
        botaoMenu.classList.remove('sacola-botao--pula');
        void botaoMenu.offsetWidth;
        botaoMenu.classList.add('sacola-botao--pula');
      }
      ultimaQtd = n;
      var bolinha = $('.sacola-botao__qtd', botaoMenu);
      bolinha.textContent = n > 99 ? '99+' : n;
      bolinha.hidden = n === 0;
      botaoMenu.setAttribute('aria-label', n ? 'Abrir sacola, ' + n + (n > 1 ? ' itens' : ' item') : 'Abrir sacola');
    }

    function desenhar() {
      var r = resumo();
      var entrega = r.entrega;
      var vazia = !r.linhas.length;

      var linhasHtml = r.linhas.map(function (l, i) {
        var p = l.produto;
        var foto = p ? fotosDe(p)[0] : '';
        var cat = p ? categoriaDe(p) : null;
        var it = l.item;
        return '<li class="sacola__item">' +
          '<div class="sacola__foto">' + (foto ? imagem(foto, '', cat ? cat.icone : 'laco') : reserva(cat ? cat.icone : 'laco')) + '</div>' +
          '<div class="sacola__dados">' +
            '<p class="sacola__nome">' + escapar(it.nome) + '</p>' +
            (it.cores && it.cores.length ? '<p class="sacola__detalhe">' + (it.cores.length > 1 ? 'Cores: ' : 'Cor: ') + escapar(it.cores.join(', ')) + '</p>' : '') +
            (it.tamanho ? '<p class="sacola__detalhe">Tamanho: ' + escapar(it.tamanho) + '</p>' : '') +
            (it.obs ? '<p class="sacola__detalhe">Personalização: ' + escapar(it.obs) + '</p>' : '') +
            '<p class="sacola__preco">' + (l.preco ? (l.preco.aPartir ? 'a partir de ' : '') + dinheiro(l.preco.valor * it.qtd) : escapar(semPreco)) + '</p>' +
            '<div class="sacola__acoes">' +
              '<div class="contador contador--pequeno">' +
                '<button type="button" data-mudar="' + i + '" data-passo="-1" aria-label="Diminuir">' + icone(it.qtd > 1 ? 'menos' : 'lixeira') + '</button>' +
                '<span class="contador__numero">' + it.qtd + '</span>' +
                '<button type="button" data-mudar="' + i + '" data-passo="1" aria-label="Aumentar">' + icone('mais') + '</button></div>' +
              '<button type="button" class="sacola__tirar" data-tirar="' + i + '">Remover</button>' +
            '</div>' +
          '</div></li>';
      }).join('');

      var cepCompleto = soDigitos(entrega.cep).length === 8;
      var carregando = r.frete.calculado && cepCompleto && !r.frete.opcoes && calculoFrete.chave === r.frete.chave && calculoFrete.estado !== 'erro';
      var erroFrete = r.frete.calculado && cepCompleto && !r.frete.opcao && calculoFrete.chave === r.frete.chave && calculoFrete.estado === 'erro';
      var freteTexto;
      if (r.frete.calculado) {
        freteTexto = !cepCompleto ? 'Informe o CEP'
          : r.frete.opcao ? valorDoFrete(r.frete.opcao, r.frete.gratis)
          : erroFrete ? 'A combinar no WhatsApp'
          : 'Calculando…';
      } else {
        // Sem tabela de estimativa: o frete é calculado pelo WhatsApp
        var temTabela = [pegar('frete.porRegiao', {}), pegar('frete.porEstado', {})].some(function (t) {
          return Object.keys(t || {}).some(function (k) { return String(t[k] || '').trim(); });
        });
        freteTexto = !temTabela ? escapar(pegar('sacola.freteNoWhatsapp', 'Calculado pelo WhatsApp'))
          : !entrega.uf ? 'Informe o CEP'
          : r.frete.gratis ? 'Grátis'
          : r.frete.valor !== null ? dinheiro(r.frete.valor) + ' <small>(estimado)</small>'
          : 'A calcular no WhatsApp';
      }
      var mostraTotal = r.subtotal > 0 && r.completo && r.frete.valor !== null;
      var rotuloTotal = r.frete.calculado && !r.aPartir ? 'Total' : 'Total estimado';

      // Opções de frete para a cliente escolher
      var opcoesFrete = '';
      if (r.frete.calculado && cepCompleto) {
        if (r.frete.opcoes && r.frete.opcoes.length) {
          opcoesFrete = '<fieldset class="frete"><legend class="opcoes__rotulo">' + icone('caixa') + 'Escolha o frete</legend>' +
            r.frete.opcoes.map(function (o, n) {
              var marcada = o === r.frete.opcao;
              var gratisAqui = o === r.frete.gratisEm;
              return '<label class="frete__opcao' + (marcada ? ' frete__opcao--marcada' : '') + '">' +
                '<input type="radio" name="frete" value="' + escapar(idDoFrete(o)) + '"' + (marcada ? ' checked' : '') + '>' +
                '<span class="frete__texto"><span class="frete__nome">' + escapar(o.servico) +
                  (o.empresa && o.empresa !== o.servico ? ' <small>' + escapar(o.empresa) + '</small>' : '') + '</span>' +
                  (prazoDoFrete(o) ? '<span class="frete__prazo">' + escapar(prazoDoFrete(o)) + '</span>' : '') + '</span>' +
                '<span class="frete__valor">' + valorDoFrete(o, gratisAqui) + '</span>' +
              '</label>';
            }).join('') +
            '<p class="frete__aviso">' + escapar(pegar('sacola.avisoPrazo', 'O prazo do frete conta a partir do envio.')) + '</p>' +
          '</fieldset>';
        } else if (carregando) {
          opcoesFrete = '<p class="frete__carregando"><span class="frete__roda" aria-hidden="true"></span>Calculando o frete…</p>';
        } else if (erroFrete) {
          opcoesFrete = '<p class="frete__erro">' + escapar(calculoFrete.mensagem || 'Não consegui calcular o frete agora. Ele será combinado no WhatsApp.') + '</p>';
        }
      }

      janela.innerHTML =
        '<div class="sacola__caixa">' +
          '<div class="sacola__topo"><h2 class="sacola__titulo">' + escapar(pegar('sacola.titulo', 'Sua sacola')) + '</h2>' +
            '<button type="button" class="ficha__fechar" data-fechar aria-label="Fechar">' + icone('fechar') + '</button></div>' +
          (vazia
            ? '<div class="sacola__vazia">' + icone('sacola') + '<p>' + escapar(pegar('sacola.vazia', 'Sua sacola está vazia.')) + '</p>' +
                '<a class="botao botao--rosa" href="catalogo.html">Ver catálogo</a></div>'
            : '<ul class="sacola__lista">' + linhasHtml + '</ul>' +
              '<div class="sacola__entrega">' +
                '<label class="opcoes__grupo"><span class="opcoes__rotulo">' + icone('local') + escapar(pegar('sacola.rotuloCep', 'CEP para entrega')) + '</span>' +
                  '<input type="text" class="opcoes__campo" id="sacola-cep" inputmode="numeric" autocomplete="postal-code" maxlength="9" placeholder="00000-000" value="' + escapar(entrega.cep || '') + '"></label>' +
                '<p class="sacola__cidade" id="sacola-cidade">' + (entrega.cidade ? escapar(entrega.cidade + '/' + entrega.uf) : '') + '</p>' +
                '<div id="sacola-frete" aria-live="polite">' + opcoesFrete + '</div>' +
                '<label class="opcoes__grupo"><span class="opcoes__rotulo">Seu nome (opcional)</span>' +
                  '<input type="text" class="opcoes__campo" id="sacola-nome" autocomplete="name" maxlength="60" value="' + escapar(entrega.nome || '') + '"></label>' +
              '</div>' +
              '<dl class="sacola__resumo">' +
                '<div><dt>Subtotal</dt><dd>' + (r.subtotal > 0 ? (r.aPartir ? 'a partir de ' : '') + dinheiro(r.subtotal) + (r.completo ? '' : ' <small>+ itens a consultar</small>') : 'A consultar') + '</dd></div>' +
                '<div><dt>Frete</dt><dd>' + freteTexto + '</dd></div>' +
                (mostraTotal ? '<div class="sacola__total"><dt>' + rotuloTotal + '</dt><dd>' + (r.aPartir ? 'a partir de ' : '') + dinheiro(r.subtotal + r.frete.valor) + '</dd></div>' : '') +
              '</dl>' +
              '<p class="sacola__aviso">' + escapar(pegar('sacola.aviso', '')) + '</p>' +
              (formasDePagamento() ? '<p class="sacola__pagamento">' + icone('cartao') + '<span><strong>Pagamento:</strong> ' + escapar(formasDePagamento()) + '</span></p>' : '') +
              '<button type="button" class="botao botao--rosa botao--icone sacola__finalizar" data-finalizar>' +
                icone('whatsapp') + '<span>' + escapar(pegar('sacola.botaoFinalizar', 'Fazer encomenda')) + '</span></button>' +
              '<button type="button" class="sacola__esvaziar" data-esvaziar>Esvaziar sacola</button>') +
        '</div>';
      ativarReservas(janela);
      ligarCampos();
      if (!vazia) cotarFrete(r);
    }

    // Pergunta o frete ao cálculo da Cloudflare (Melhor Envio)
    function cotarFrete(r) {
      if (!r.frete.calculado) return;
      var cep = soDigitos(r.entrega.cep);
      if (cep.length !== 8 || r.frete.opcoes) return;
      if (calculoFrete.chave === r.frete.chave) return; // já calculando (ou já deu erro) para esta sacola
      var chave = r.frete.chave;
      calculoFrete = { chave: chave, estado: 'carregando' };
      if (janela.open) {
        var foco = document.activeElement && document.activeElement.id;
        desenhar();
        if (foco && $('#' + foco)) $('#' + foco).focus();
      }
      fetch(CALCULO_FRETE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ de: pegar('frete.cepDeSaida', ''), para: cep, itens: itensParaFrete(r.linhas) })
      }).then(function (resposta) {
        return resposta.json().then(function (dados) { return { ok: resposta.ok, dados: dados }; });
      }).then(function (res) {
        if (calculoFrete.chave !== chave) return;
        var opcoes = res.ok && res.dados && Array.isArray(res.dados.opcoes) ? res.dados.opcoes : [];
        if (!opcoes.length) {
          calculoFrete = { chave: chave, estado: 'erro', mensagem: res.ok
            ? 'Não encontrei opções de frete para esse CEP. O frete será combinado no WhatsApp.'
            : 'Não consegui calcular o frete agora' + (res.dados && res.dados.erro ? ' (' + res.dados.erro + ')' : '') + '. Ele será combinado no WhatsApp.' };
          if (janela.open) desenhar();
          return;
        }
        calculoFrete = { chave: chave, estado: 'pronto' };
        var entrega = Sacola.entrega();
        entrega.cotacao = { chave: chave, opcoes: opcoes };
        Sacola.guardarEntrega(entrega);
        if (janela.open) desenhar();
      }).catch(function () {
        if (calculoFrete.chave !== chave) return;
        calculoFrete = { chave: chave, estado: 'erro', mensagem: 'Não consegui calcular o frete agora. Ele será combinado no WhatsApp.' };
        if (janela.open) desenhar();
      });
    }

    // CEP: busca a cidade no ViaCEP (gratuito)
    function ligarCampos() {
      var cep = $('#sacola-cep');
      var nome = $('#sacola-nome');
      if (!cep) return;
      cep.addEventListener('input', function () {
        var d = cep.value.replace(/\D/g, '').slice(0, 8);
        cep.value = d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
        var entrega = Sacola.entrega();
        if (d.length === 8 && d !== String(entrega.cep || '').replace(/\D/g, '')) buscarCep(d);
        if (d.length < 8 && entrega.cep && soDigitos(entrega.cep) !== d) { Sacola.guardarEntrega({ nome: entrega.nome, cep: cep.value }); }
      });
      nome.addEventListener('change', function () {
        var entrega = Sacola.entrega();
        entrega.nome = nome.value.trim();
        Sacola.guardarEntrega(entrega);
      });
    }

    function buscarCep(digitos) {
      var cidade = $('#sacola-cidade');
      cidade.textContent = 'Buscando o CEP…';
      fetch('https://viacep.com.br/ws/' + digitos + '/json/').then(function (r) { return r.json(); }).then(function (dados) {
        var nomeAtual = ($('#sacola-nome') || {}).value || Sacola.entrega().nome || '';
        if (!dados || dados.erro) {
          Sacola.guardarEntrega({ nome: nomeAtual, cep: digitos.slice(0, 5) + '-' + digitos.slice(5) });
          desenhar();
          $('#sacola-cidade').textContent = 'Não encontrei esse CEP. Confira os números.';
          return;
        }
        Sacola.guardarEntrega({ nome: nomeAtual, cep: digitos.slice(0, 5) + '-' + digitos.slice(5), cidade: dados.localidade, uf: dados.uf });
        desenhar();
      }).catch(function () {
        Sacola.guardarEntrega({ nome: ($('#sacola-nome') || {}).value || '', cep: digitos.slice(0, 5) + '-' + digitos.slice(5) });
        cidade.textContent = 'Não consegui buscar o CEP agora, mas ele vai junto no pedido.';
      });
    }

    function finalizar() {
      var nomeCampo = $('#sacola-nome');
      if (nomeCampo) { var e = Sacola.entrega(); e.nome = nomeCampo.value.trim(); Sacola.guardarEntrega(e); }
      var cepCampo = $('#sacola-cep');
      if (cepCampo && cepCampo.value && !Sacola.entrega().cep) { var e2 = Sacola.entrega(); e2.cep = cepCampo.value; Sacola.guardarEntrega(e2); }

      if (CALCULO_FRETE) {
        var r = resumo();
        var avisoCep = $('#sacola-cidade');
        if (soDigitos(r.entrega.cep).length !== 8) {
          avisoCep.textContent = 'Digite o seu CEP para ver o frete.';
          avisoCep.classList.add('sacola__cidade--erro');
          cepCampo.focus();
          cepCampo.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        if (!r.frete.opcao && calculoFrete.chave === r.frete.chave && calculoFrete.estado === 'carregando') {
          $('#sacola-frete').scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
      }

      var codigo = 'AC-' + String(Date.now()).slice(-6, -2) + Math.floor(Math.random() * 90 + 10);
      var link = linkWhatsapp(mensagemDoPedido(codigo));

      janela.close();
      tela.innerHTML =
        '<div class="redirecionando__caixa">' +
          '<img src="imagens/logo/monograma-ac-pequeno.png" alt="" width="600" height="442">' +
          '<div class="redirecionando__roda" aria-hidden="true"></div>' +
          '<p class="redirecionando__titulo">' + escapar(pegar('sacola.redirecionando', 'Estamos te levando para o WhatsApp…')) + '</p>' +
          '<p class="redirecionando__texto">' + escapar(pegar('sacola.redirecionandoDetalhe', '')) + '</p>' +
          '<p class="redirecionando__codigo">Pedido ' + escapar(codigo) + '</p>' +
          '<a class="botao botao--rosa botao--icone" href="' + escapar(link) + '">' + icone('whatsapp') + '<span>Abrir o WhatsApp</span></a>' +
          '<button type="button" class="sacola__esvaziar" data-voltar>Voltar para o site</button>' +
        '</div>';
      tela.hidden = false;
      document.documentElement.classList.add('ficha-aberta');
      $('[data-voltar]', tela).onclick = function () { clearTimeout(tela.tempo); tela.hidden = true; document.documentElement.classList.remove('ficha-aberta'); };
      clearTimeout(tela.tempo);
      tela.tempo = setTimeout(function () { window.location.href = link; }, 1800);
    }

    janela.addEventListener('click', function (e) {
      if (e.target === janela || e.target.closest('[data-fechar]')) { janela.close(); return; }
      var mudar = e.target.closest('[data-mudar]');
      if (mudar) {
        var i = Number(mudar.getAttribute('data-mudar'));
        var item = Sacola.itens()[i];
        if (item) Sacola.mudarQtd(i, item.qtd + Number(mudar.getAttribute('data-passo')));
        return;
      }
      var tirar = e.target.closest('[data-tirar]');
      if (tirar) { Sacola.mudarQtd(Number(tirar.getAttribute('data-tirar')), 0); return; }
      if (e.target.closest('[data-esvaziar]')) { if (confirm('Tirar todos os itens da sacola?')) Sacola.esvaziar(); return; }
      if (e.target.closest('[data-finalizar]')) finalizar();
    });
    janela.addEventListener('close', function () { document.documentElement.classList.remove('ficha-aberta'); });
    janela.addEventListener('change', function (e) {
      if (e.target.name !== 'frete') return;
      var entrega = Sacola.entrega();
      entrega.escolha = e.target.value;
      Sacola.guardarEntrega(entrega);
      desenhar();
      var marcado = $('input[name="frete"]:checked', janela);
      if (marcado) marcado.focus();
    });

    abrirSacola = function () {
      var aviso = $('.avisinho');
      if (aviso) aviso.classList.remove('avisinho--ativo');
      desenhar();
      document.documentElement.classList.add('ficha-aberta');
      if (janela.showModal) janela.showModal(); else janela.setAttribute('open', '');
    };
    botaoMenu.addEventListener('click', abrirSacola);

    Sacola.aoMudar(function () {
      atualizarBotao();
      if (janela.open) {
        var foco = document.activeElement && document.activeElement.id;
        desenhar();
        if (foco && $('#' + foco)) $('#' + foco).focus();
      }
    });
    atualizarBotao();

    // Quem volta do WhatsApp pelo botão "voltar" do celular vê o site, não a tela de espera
    window.addEventListener('pageshow', function () { tela.hidden = true; document.documentElement.classList.remove('ficha-aberta'); });

    // Link direto para a sacola: catalogo.html#sacola
    if (location.hash === '#sacola') abrirSacola();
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
