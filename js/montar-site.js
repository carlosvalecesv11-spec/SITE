/* =====================================================================
   Monta a página a partir do conteúdo em dados/site.js.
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
    sapato: '<path d="M3.2 16V8.8l3.9 1.6c1.4.6 2.4 1.9 3.9 2.4l5.9 1.5c2 .5 3.9 1.4 3.9 3v.9H4.1a.9.9 0 0 1-.9-.9z"/><path d="M3.2 16h17.6"/>',
    body: '<path d="M8.2 3.6c.9 1.4 2.2 2 3.8 2s2.9-.6 3.8-2l3.9 2.3-1.9 3.4-1.8-.9v8.4c0 1.9-1.6 3.4-4 3.4s-4-1.5-4-3.4V8.4l-1.8.9-1.9-3.4z"/><path d="M10 20.1h4"/>',
    estrela: '<path d="m12 3.6 2.5 5.3 5.7.7-4.2 3.9 1.1 5.7L12 16.4l-5.1 2.8L8 13.5 3.8 9.6l5.7-.7z"/>',
    check: '<path d="m5 12.5 4.3 4.3L19 7.2"/>',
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
  function $(seletor) { return document.querySelector(seletor); }
  function $$(seletor) { return Array.prototype.slice.call(document.querySelectorAll(seletor)); }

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

  function caminhoFoto(foto) {
    return String(foto || '').trim().replace(/^\/+/, '');
  }

  // Bloco rosa-claro usado enquanto não há foto
  function reserva(nomeIcone, texto) {
    return '<div class="reserva">' + icone(nomeIcone, 'reserva__icone') +
      (texto ? '<span class="reserva__texto">' + escapar(texto) + '</span>' : '') + '</div>';
  }

  // Imagem que vira bloco rosa-claro se o arquivo não for encontrado
  function imagem(foto, alt, nomeIcone, classe) {
    return '<img class="' + (classe || '') + '" src="' + escapar(caminhoFoto(foto)) + '" alt="' + escapar(alt) +
      '" loading="lazy" decoding="async" data-reserva="' + escapar(nomeIcone || 'laco') + '">';
  }

  function ativarReservas(raiz) {
    (raiz || document).querySelectorAll('img[data-reserva]').forEach(function (img) {
      function trocar() {
        var bloco = document.createElement('div');
        bloco.innerHTML = reserva(img.getAttribute('data-reserva'));
        img.replaceWith(bloco.firstChild);
      }
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) { trocar(); return; }
      img.addEventListener('error', trocar, { once: true });
    });
  }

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
    (raiz || document).querySelectorAll('[data-whatsapp]').forEach(function (link) {
      var tipo = link.getAttribute('data-whatsapp');
      var mensagem = tipo === 'produto'
        ? mensagemProduto(link.getAttribute('data-produto') || '')
        : pegar('mensagensWhatsapp.' + tipo, pegar('mensagensWhatsapp.geral'));
      link.href = linkWhatsapp(mensagem);
      link.target = '_blank';
      link.rel = 'noopener';
    });
  }

  // ---------------------------------------------------------------
  // Partes da página (cada uma isolada: se uma falhar, as outras seguem)
  // ---------------------------------------------------------------
  function parte(nome, funcao) {
    try { funcao(); } catch (e) { if (window.console) console.warn('Não foi possível montar: ' + nome, e); }
  }

  // Textos simples (elementos com data-texto="caminho")
  parte('textos', function () {
    $$('[data-texto]').forEach(function (el) {
      var texto = pegar(el.getAttribute('data-texto'));
      if (texto === '') { el.hidden = true; return; }
      el.innerHTML = formatar(texto);
    });
    var slogan = pegar('slogan');
    if (slogan) document.title = 'Ateliê Criativa | ' + slogan;
  });

  // Selos do topo
  parte('selos', function () {
    $('#selos').innerHTML = lista('topo.selos').map(function (selo) {
      return '<li class="selo"><span class="circulo-icone">' + icone(selo.icone) + '</span>' +
        '<span class="selo__texto">' + escapar(selo.texto) + '</span></li>';
    }).join('');
  });

  // Imagem do topo
  parte('topo', function () {
    var foto = caminhoFoto(pegar('topo.foto'));
    var arco = $('#hero-visual .hero__arco');
    if (foto) {
      arco.classList.add('hero__arco--foto');
      arco.innerHTML = imagem(foto, 'Peças do Ateliê Criativa', 'laco', 'hero__foto');
    } else {
      arco.innerHTML = '<img class="hero__monograma" src="imagens/logo/monograma-ac.png" alt="Monograma AC do Ateliê Criativa" width="2212" height="1632">';
    }
    $('#hero-visual').insertAdjacentHTML('beforeend', icone('borboleta', 'hero__borboleta'));
  });

  // Categorias
  var categorias = lista('categorias.lista');

  function iconeDaCategoria(nomeCategoria) {
    var alvo = normalizar(nomeCategoria);
    for (var i = 0; i < categorias.length; i++) {
      if (normalizar(categorias[i].nome) === alvo) return categorias[i].icone;
    }
    return 'laco';
  }

  parte('categorias', function () {
    $('#lista-categorias').innerHTML = categorias.map(function (cat) {
      return '<li><a class="categoria" href="#produtos" data-filtro="' + escapar(cat.nome) + '">' +
        '<span class="circulo-icone circulo-icone--grande">' + icone(cat.icone) + '</span>' +
        '<span class="categoria__nome">' + escapar(cat.nome) + '</span>' +
        '<span class="categoria__texto">' + escapar(cat.texto) + '</span></a></li>';
    }).join('');
  });

  // Produtos
  var produtos = lista('produtos');

  parte('produtos', function () {
    var textoBotao = pegar('secaoProdutos.botao', 'Encomendar');
    var semPreco = pegar('secaoProdutos.semPreco', 'Consulte valores');

    var html = produtos.map(function (p) {
      var nome = String(p.nome || '').trim();
      if (!nome) return '';
      var nomeIcone = iconeDaCategoria(p.categoria);
      var foto = caminhoFoto(p.foto);
      var preco = String(p.preco || '').trim();

      return '<li class="produto" data-categoria="' + escapar(normalizar(p.categoria)) + '">' +
        '<div class="produto__foto">' + (foto ? imagem(foto, nome, nomeIcone) : reserva(nomeIcone)) + '</div>' +
        '<div class="produto__info">' +
          (p.categoria ? '<p class="produto__categoria">' + escapar(p.categoria) + '</p>' : '') +
          '<h3 class="produto__nome">' + escapar(nome) + '</h3>' +
          (p.descricao ? '<p class="produto__descricao">' + escapar(p.descricao) + '</p>' : '') +
          '<p class="produto__preco' + (preco ? '' : ' produto__preco--consulte') + '">' + escapar(preco || semPreco) + '</p>' +
          '<a class="botao botao--rosa botao--pequeno produto__botao" href="#" data-whatsapp="produto" data-produto="' +
            escapar(nome) + '" aria-label="' + escapar(textoBotao + ': ' + nome) + '">' + escapar(textoBotao) + '</a>' +
        '</div></li>';
    }).join('');

    var listaEl = $('#lista-produtos');
    listaEl.innerHTML = html;
    ativarReservas(listaEl);

    // Botões de filtro: só das categorias que têm produto
    var usadas = {};
    produtos.forEach(function (p) { usadas[normalizar(p.categoria)] = true; });
    var filtros = categorias.filter(function (c) { return usadas[normalizar(c.nome)]; });
    if (filtros.length < 2) { $('#filtros').hidden = true; return; }

    $('#filtros').innerHTML = '<button type="button" class="filtro" data-filtro="" aria-pressed="true">Todos</button>' +
      filtros.map(function (c) {
        return '<button type="button" class="filtro" data-filtro="' + escapar(c.nome) + '" aria-pressed="false">' + escapar(c.nome) + '</button>';
      }).join('');
  });

  function filtrar(categoria) {
    var alvo = normalizar(categoria);
    $$('#lista-produtos .produto').forEach(function (card) {
      card.hidden = alvo !== '' && card.getAttribute('data-categoria') !== alvo;
    });
    $$('#filtros .filtro').forEach(function (botao) {
      botao.setAttribute('aria-pressed', normalizar(botao.getAttribute('data-filtro')) === alvo ? 'true' : 'false');
    });
  }

  parte('filtros', function () {
    document.addEventListener('click', function (e) {
      var alvo = e.target.closest('[data-filtro]');
      if (!alvo) return;
      filtrar(alvo.getAttribute('data-filtro'));
    });
  });

  // Noivas
  parte('noivas', function () {
    var el = $('#noivas-itens');
    el.innerHTML = lista('noivas.itens').map(function (item) {
      var foto = caminhoFoto(item.foto);
      return '<li class="noivas__item">' +
        '<div class="noivas__visual">' + (foto ? imagem(foto, item.nome, item.icone) : reserva(item.icone)) + '</div>' +
        '<span class="noivas__nome">' + escapar(item.nome) + '</span></li>';
    }).join('');
    ativarReservas(el);
  });

  // Sobre
  parte('sobre', function () {
    var foto = caminhoFoto(pegar('sobre.foto'));
    var el = $('#sobre-foto');
    el.innerHTML = foto ? imagem(foto, 'Ateliê Criativa', 'agulha') : reserva('agulha');
    ativarReservas(el);

    $('#diferenciais').innerHTML = lista('sobre.diferenciais').map(function (item) {
      return '<li><span class="diferenciais__check">' + icone('check') + '</span>' + escapar(item) + '</li>';
    }).join('');
  });

  // Como encomendar
  parte('passos', function () {
    $('#passos').innerHTML = lista('comoEncomendar.passos').map(function (passo, i) {
      return '<li class="passo"><span class="passo__numero">' + ('0' + (i + 1)).slice(-2) + '</span>' +
        '<h3 class="passo__titulo">' + escapar(passo.titulo) + '</h3>' +
        '<p>' + escapar(passo.texto) + '</p></li>';
    }).join('');
  });

  // Depoimentos (a seção só aparece se tiver pelo menos 1)
  parte('depoimentos', function () {
    var deps = lista('depoimentos').filter(function (d) {
      return String(d.texto || '').trim() || caminhoFoto(d.foto);
    });
    var secao = $('#depoimentos');
    var linkMenu = $('[data-se-depoimentos]');

    if (!deps.length) {
      secao.hidden = true;
      if (linkMenu) linkMenu.hidden = true;
      return;
    }

    var el = $('#lista-depoimentos');
    el.innerHTML = deps.map(function (d) {
      var foto = caminhoFoto(d.foto);
      var texto = String(d.texto || '').trim();
      return '<li class="depoimento">' +
        (foto ? '<div class="depoimento__foto">' + imagem(foto, 'Depoimento' + (d.nome ? ' de ' + d.nome : ''), 'coracao') + '</div>' : '') +
        (texto ? '<blockquote class="depoimento__texto"><p>' + escapar(texto) + '</p></blockquote>' : '') +
        (d.nome ? '<p class="depoimento__nome">' + escapar(d.nome) + '</p>' : '') +
        '</li>';
    }).join('');
    ativarReservas(el);
    secao.hidden = false;
    if (linkMenu) linkMenu.hidden = false;
  });

  // Redes sociais
  function usuario(caminho) {
    return String(pegar(caminho)).trim().replace(/^@/, '');
  }

  parte('redes', function () {
    var insta = usuario('contato.instagram');
    var tiktok = usuario('contato.tiktok');
    var linkInsta = 'https://instagram.com/' + encodeURIComponent(insta);
    var linkTiktok = 'https://www.tiktok.com/@' + encodeURIComponent(tiktok);

    var botaoInsta = $('#link-instagram');
    var botaoTiktok = $('#link-tiktok');
    if (insta) {
      botaoInsta.href = linkInsta;
      botaoInsta.innerHTML = icone('instagram') + '<span>Instagram <strong>@' + escapar(insta) + '</strong></span>';
    } else { botaoInsta.hidden = true; }
    if (tiktok) {
      botaoTiktok.href = linkTiktok;
      botaoTiktok.innerHTML = icone('tiktok') + '<span>TikTok <strong>@' + escapar(tiktok) + '</strong></span>';
    } else { botaoTiktok.hidden = true; }

    $('#rodape-redes').innerHTML =
      (insta ? '<a href="' + linkInsta + '" target="_blank" rel="noopener" aria-label="Instagram @' + escapar(insta) + '">' + icone('instagram') + '</a>' : '') +
      (tiktok ? '<a href="' + linkTiktok + '" target="_blank" rel="noopener" aria-label="TikTok @' + escapar(tiktok) + '">' + icone('tiktok') + '</a>' : '') +
      (insta || tiktok ? '<span>@' + escapar(insta || tiktok) + '</span>' : '');
  });

  // Botões com ícone do WhatsApp
  parte('botões do WhatsApp', function () {
    $('#botao-chamada').innerHTML = icone('whatsapp') + '<span>' + escapar(pegar('chamadaFinal.botao', 'Chamar no WhatsApp')) + '</span>';
    $('.whatsapp-flutuante').innerHTML = icone('whatsapp');
    prepararLinksWhatsapp();
  });

  // Rodapé
  parte('rodapé', function () {
    $('#rodape-copy').textContent = '© ' + new Date().getFullYear() + ' Ateliê Criativa. ' + pegar('rodape.direitos');
  });

  // ---------------------------------------------------------------
  // Menu do celular e sombra do menu ao rolar
  // ---------------------------------------------------------------
  parte('menu', function () {
    var botao = $('#menu-abrir');
    var cabecalho = $('#cabecalho');

    function abrir(sim) {
      document.body.classList.toggle('menu-aberto', sim);
      botao.setAttribute('aria-expanded', sim ? 'true' : 'false');
      botao.setAttribute('aria-label', sim ? 'Fechar menu' : 'Abrir menu');
    }

    botao.addEventListener('click', function () {
      abrir(!document.body.classList.contains('menu-aberto'));
    });
    $$('#menu a').forEach(function (link) {
      link.addEventListener('click', function () { abrir(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') abrir(false);
    });

    function sombra() { cabecalho.classList.toggle('cabecalho--rolado', window.scrollY > 8); }
    window.addEventListener('scroll', sombra, { passive: true });
    sombra();
  });

  // Se a página abriu com #endereço (ex.: #produtos), rola até lá depois de montar
  if (location.hash) {
    var destino = document.getElementById(location.hash.slice(1));
    if (destino && !destino.hidden) destino.scrollIntoView();
  }
})();
