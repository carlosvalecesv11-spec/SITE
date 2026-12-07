/* =====================================================================
   Painel de produtos: adiciona fotos, preços e produtos pelo celular.

   Como funciona: o painel lê o arquivo dados/site.js direto do GitHub,
   mostra os produtos e, ao salvar, envia as fotos para imagens/produtos
   e reescreve só a lista de produtos dentro de dados/site.js (o resto do
   arquivo, com os textos e comentários, fica igual). Tudo vai num único
   "commit", e o GitHub Pages atualiza o site sozinho.
   ===================================================================== */
(function () {
  'use strict';

  var CONFIG = {
    dono: 'carlosvalecesv11-spec',
    repositorio: 'SITE',
    ramo: 'main',
    arquivo: 'dados/site.js',
    pastaFotos: 'imagens/produtos',
    tamanhoMaximoFoto: 1400,   // em pixels (lado maior)
    qualidadeFoto: 0.85
  };

  // No GitHub Pages, descobre o dono e o repositório pelo endereço
  (function () {
    var m = location.hostname.match(/^([^.]+)\.github\.io$/i);
    if (!m) return;
    CONFIG.dono = m[1];
    var primeiro = location.pathname.split('/').filter(Boolean)[0];
    if (primeiro && !/\.html?$/i.test(primeiro)) CONFIG.repositorio = primeiro;
  })();

  var API = 'https://api.github.com/repos/' + CONFIG.dono + '/' + CONFIG.repositorio;
  var CHAVE_GUARDADA = 'atelie-painel-chave';

  var SEM_PERMISSAO = 'Sua chave consegue ver o site, mas não tem permissão para SALVAR.\n\n' +
    'Para arrumar (não precisa criar outra chave):\n' +
    '1. Abra github.com/settings/personal-access-tokens\n' +
    '2. Toque na chave "Painel do site" e depois em Edit\n' +
    '3. Em Repository access, escolha "Only select repositories" e marque SITE\n' +
    '4. Em Repository permissions, ache "Contents" e escolha "Read and write"\n' +
    '5. Toque em Update no fim da página\n\n' +
    'Depois volte aqui e toque em Entrar de novo.';

  var estado = {
    chave: '',
    texto: '',        // conteúdo atual de dados/site.js
    sha: '',          // versão do arquivo (para não sobrescrever mudanças de outra pessoa)
    site: null,       // o SITE lido do arquivo
    produtos: [],
    editando: -1,     // posição do produto aberto (-1 = novo)
    fotos: [],        // fotos do produto aberto: { caminho } ou foto nova { blob, ext, previa }
    previas: {}       // fotos enviadas agora: caminho -> prévia local
  };

  // ---------------------------------------------------------------
  // Ajudantes
  // ---------------------------------------------------------------
  function $(id) { return document.getElementById(id); }

  function escapar(texto) {
    return String(texto === undefined || texto === null ? '' : texto)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function apelido(texto) {
    return String(texto || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function fotosDe(produto) {
    var f = produto && produto.foto;
    return (Array.isArray(f) ? f : [f]).map(function (c) { return String(c || '').trim(); }).filter(Boolean);
  }

  function mostrarTela(id) {
    ['tela-entrar', 'tela-lista', 'tela-editar', 'tela-promocao', 'tela-carregando'].forEach(function (t) { $(t).hidden = t !== id; });
    $('acoes-topo').hidden = id === 'tela-entrar' || id === 'tela-carregando';
    window.scrollTo(0, 0);
  }

  // Aviso por cima da tela
  function aviso(texto, opcoes) {
    opcoes = opcoes || {};
    $('aviso').hidden = false;
    $('aviso-texto').textContent = texto;
    $('aviso-roda').hidden = !opcoes.carregando;
    $('aviso-ok').hidden = !!opcoes.carregando;
    return new Promise(function (resolver) {
      $('aviso-ok').onclick = function () { $('aviso').hidden = true; resolver(); };
    });
  }
  function fecharAviso() { $('aviso').hidden = true; }

  // Foto que existe no site; se ainda não publicou, busca direto do GitHub
  function imagemDe(caminho, alt) {
    if (estado.previas[caminho]) return '<img src="' + estado.previas[caminho] + '" alt="' + escapar(alt) + '">';
    var cru = 'https://raw.githubusercontent.com/' + CONFIG.dono + '/' + CONFIG.repositorio + '/' + CONFIG.ramo + '/' + caminho;
    return '<img src="' + escapar(caminho) + '" alt="' + escapar(alt) + '" loading="lazy" ' +
      'onerror="if(!this.dataset.tentou){this.dataset.tentou=1;this.src=\'' + escapar(cru) + '\'}">';
  }

  // ---------------------------------------------------------------
  // Conversa com o GitHub
  // ---------------------------------------------------------------
  function Erro(mensagem, status) { var e = new Error(mensagem); e.status = status; return e; }

  function api(caminho, metodo, corpo) {
    return fetch(API + caminho, {
      method: metodo || 'GET',
      cache: 'no-store',
      headers: {
        'Authorization': 'Bearer ' + estado.chave,
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json'
      },
      body: corpo ? JSON.stringify(corpo) : undefined
    }).catch(function () {
      throw Erro('Não consegui falar com o GitHub. Confira a internet e tente de novo.', 0);
    }).then(function (resposta) {
      if (resposta.ok) return resposta.status === 204 ? null : resposta.json();
      var s = resposta.status;
      if (s === 401) throw Erro('A chave de acesso não funcionou: pode ter vencido ou sido copiada pela metade. Confira a chave ou crie uma nova.', s);
      if (s === 403 || s === 404) throw Erro(SEM_PERMISSAO, s);
      if (s === 409 || s === 422) throw Erro('O site mudou enquanto você editava. Vou recarregar os produtos: confira e salve de novo.', s);
      throw Erro('O GitHub respondeu com um erro (' + s + '). Tente de novo daqui a pouco.', s);
    });
  }

  function base64ParaTexto(b64) {
    var binario = atob(String(b64).replace(/\s/g, ''));
    var bytes = new Uint8Array(binario.length);
    for (var i = 0; i < binario.length; i++) bytes[i] = binario.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
  }

  function lerArquivoSite() {
    return api('/contents/' + CONFIG.arquivo + '?ref=' + CONFIG.ramo).then(function (r) {
      return { texto: base64ParaTexto(r.content), sha: r.sha };
    });
  }

  // Executa o texto de dados/site.js e devolve o SITE
  function avaliar(texto) {
    try {
      var site = new Function(texto + '\n;return typeof SITE === "undefined" ? null : SITE;')();
      if (!site || !Array.isArray(site.produtos)) throw new Error('sem produtos');
      return site;
    } catch (e) {
      throw Erro('O arquivo dados/site.js está com algum erro de digitação, então o painel não conseguiu ler. ' +
        'Conserte pelo GitHub ou volte a versão anterior (veja o COMO-EDITAR.md).', 0);
    }
  }

  // ---------------------------------------------------------------
  // Reescrever só a lista de produtos dentro de dados/site.js
  // ---------------------------------------------------------------

  // Troca comentários e textos por espaços, para achar os colchetes certos
  function mascarar(texto) {
    var saida = texto.split('');
    var i = 0, n = texto.length;
    while (i < n) {
      var c = texto[i], d = texto[i + 1];
      if (c === '/' && d === '/') {
        while (i < n && texto[i] !== '\n') saida[i++] = ' ';
      } else if (c === '/' && d === '*') {
        saida[i++] = ' '; saida[i++] = ' ';
        while (i < n && !(texto[i] === '*' && texto[i + 1] === '/')) { if (texto[i] !== '\n') saida[i] = ' '; i++; }
        if (i < n) { saida[i++] = ' '; saida[i++] = ' '; }
      } else if (c === '"' || c === "'" || c === '`') {
        saida[i++] = ' ';
        while (i < n && texto[i] !== c) {
          if (texto[i] === '\\') { saida[i++] = ' '; }
          if (i < n && texto[i] !== '\n') saida[i] = ' ';
          i++;
        }
        if (i < n) saida[i++] = ' ';
      } else {
        i++;
      }
    }
    return saida.join('');
  }

  function acharListaDeProdutos(texto) {
    var mascara = mascarar(texto);
    var m = /\bprodutos\s*:\s*\[/.exec(mascara);
    if (!m) return null;
    var abre = m.index + m[0].length - 1;
    var nivel = 0;
    for (var i = abre; i < mascara.length; i++) {
      var c = mascara[i];
      if (c === '[' || c === '{') nivel++;
      else if (c === ']' || c === '}') { nivel--; if (nivel === 0) return { abre: abre, fecha: i }; }
    }
    return null;
  }

  // Sem a linha escolherCor (produto antigo): escolhe cor se tiver lista de cores
  function escolheCor(p) {
    if (p.escolherCor === undefined) return Array.isArray(p.cores) ? p.cores.length > 0 : !!String(p.cores || '').trim();
    return p.escolherCor === true || /^sim$/i.test(String(p.escolherCor || ''));
  }

  function textoDoProduto(p) {
    var linhas = ['    {'];
    var fotos = fotosDe(p);
    var foto = fotos.length > 1 ? '[' + fotos.map(function (f) { return JSON.stringify(f); }).join(', ') + ']'
      : JSON.stringify(fotos[0] || '');
    linhas.push('      nome: ' + JSON.stringify(String(p.nome || '')) + ',');
    linhas.push('      categoria: ' + JSON.stringify(String(p.categoria || '')) + ',');
    linhas.push('      descricao: ' + JSON.stringify(String(p.descricao || '')) + ',');
    linhas.push('      preco: ' + JSON.stringify(String(p.preco || '')) + ',');
    linhas.push('      foto: ' + foto + ',');
    var cores = Array.isArray(p.cores) ? p.cores : String(p.cores || '').split(',');
    cores = cores.map(function (c) { return String(c || '').trim(); }).filter(Boolean);
    linhas.push('      cores: [' + cores.map(function (c) { return JSON.stringify(c); }).join(', ') + '],');
    linhas.push('      escolherCor: ' + (escolheCor(p) ? 'true' : 'false') + ',');
    var quantas = parseInt(p.quantasCores, 10);
    if (quantas > 1) linhas.push('      quantasCores: ' + quantas + ',');
    var personalizavel = p.personalizavel === true || /^sim$/i.test(String(p.personalizavel || ''));
    var tamanhos = (Array.isArray(p.tamanhos) ? p.tamanhos : String(p.tamanhos || '').split(','))
      .map(function (t) { return String(t || '').trim(); }).filter(Boolean);
    var escolheTam = p.escolherTamanho === true || /^sim$/i.test(String(p.escolherTamanho || ''));
    if (tamanhos.length || escolheTam) {
      linhas.push('      tamanhos: [' + tamanhos.map(function (t) { return JSON.stringify(t); }).join(', ') + '],');
      linhas.push('      escolherTamanho: ' + (escolheTam ? 'true' : 'false') + ',');
    }
    linhas.push('      personalizavel: ' + (personalizavel ? 'true' : 'false') + ',');
    if (String(p.video || '').trim()) linhas.push('      video: ' + JSON.stringify(String(p.video).trim()) + ',');
    var peso = parseInt(p.peso, 10);
    if (peso > 0) linhas.push('      peso: ' + peso + ',');
    // Campos extras que alguém tenha colocado à mão são mantidos
    Object.keys(p).forEach(function (chave) {
      if (['nome', 'categoria', 'descricao', 'preco', 'foto', 'cores', 'quantasCores', 'personalizavel', 'peso', 'escolherCor', 'tamanhos', 'escolherTamanho', 'video'].indexOf(chave) !== -1) return;
      if (!/^[A-Za-z_$][\w$]*$/.test(chave)) return;
      linhas.push('      ' + chave + ': ' + JSON.stringify(p[chave]) + ',');
    });
    linhas.push('    },');
    return linhas.join('\n');
  }

  function montarTextoNovo(produtos) {
    var lugar = acharListaDeProdutos(estado.texto);
    if (!lugar) throw Erro('Não encontrei a lista de produtos dentro de dados/site.js. Confira se a linha "produtos: [" continua lá.', 0);

    var partes = [];
    var anterior = null;
    produtos.forEach(function (p) {
      var cat = String(p.categoria || '').trim();
      if (cat !== anterior) {
        partes.push((partes.length ? '\n' : '') + '    // ----- ' + (cat || 'Sem categoria') + ' -----');
        anterior = cat;
      }
      partes.push(textoDoProduto(p));
    });

    var novo = estado.texto.slice(0, lugar.abre + 1) + '\n\n' + partes.join('\n') + '\n\n  ' + estado.texto.slice(lugar.fecha);

    // Confere se o arquivo novo funciona antes de salvar
    var conferido = avaliar(novo);
    if (conferido.produtos.length !== produtos.length) throw Erro('Algo saiu errado ao montar a lista de produtos. Nada foi salvo.', 0);
    return novo;
  }

  // ---------------------------------------------------------------
  // Fotos: diminui o tamanho antes de enviar
  // ---------------------------------------------------------------
  function abrirImagem(arquivo) {
    if (window.createImageBitmap) {
      return createImageBitmap(arquivo, { imageOrientation: 'from-image' }).catch(function () { return abrirComImg(arquivo); });
    }
    return abrirComImg(arquivo);
  }
  function abrirComImg(arquivo) {
    return new Promise(function (resolver, rejeitar) {
      var img = new Image();
      img.onload = function () { resolver(img); };
      img.onerror = rejeitar;
      img.src = URL.createObjectURL(arquivo);
    });
  }

  function comprimir(arquivo) {
    return abrirImagem(arquivo).then(function (img) {
      var largura = img.width, altura = img.height;
      var escala = Math.min(1, CONFIG.tamanhoMaximoFoto / Math.max(largura, altura));
      var canvas = document.createElement('canvas');
      canvas.width = Math.round(largura * escala);
      canvas.height = Math.round(altura * escala);
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return new Promise(function (resolver, rejeitar) {
        canvas.toBlob(function (blob) { if (blob) resolver(blob); else rejeitar(new Error('sem imagem')); }, 'image/jpeg', CONFIG.qualidadeFoto);
      });
    });
  }

  var FOTO_HEIC = 'Essa foto está no formato HEIC, que o navegador não consegue abrir.\n\n' +
    'Para resolver, escolha um jeito:\n' +
    '• Tire um print da foto e envie o print\n' +
    '• Samsung: Câmera → Configurações (engrenagem) → Formatos → desligue "Fotos de alta eficiência"\n' +
    '• iPhone: Ajustes → Câmera → Formatos → Mais Compatível';
  var FOTO_NAO_ABRE = 'Não consegui abrir essa foto.\n\nTente tirar um print dela e enviar o print, ou escolha outra foto.';
  var FOTO_NAO_LEU = 'Não consegui ler essa foto. Toque em "+ Adicionar fotos" e escolha ela de novo.';

  // Descobre o formato pelos primeiros bytes do arquivo
  function formatoDe(bytes) {
    var b = new Uint8Array(bytes.slice(0, 16));
    function texto(ini, fim) { return String.fromCharCode.apply(null, b.subarray(ini, fim)); }
    if (b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return { ext: 'jpg', tipo: 'image/jpeg' };
    if (b[0] === 0x89 && texto(1, 4) === 'PNG') return { ext: 'png', tipo: 'image/png' };
    if (texto(0, 4) === 'RIFF' && texto(8, 12) === 'WEBP') return { ext: 'webp', tipo: 'image/webp' };
    if (texto(0, 4) === 'GIF8') return { ext: 'gif', tipo: 'image/gif' };
    if (texto(4, 8) === 'ftyp') return { ext: 'heic', tipo: 'image/heic' };
    return { ext: '', tipo: '' };
  }

  // Lê a foto NA HORA em que ela é escolhida (no Android, se o navegador
  // vai para segundo plano, a foto escolhida fica indisponível depois).
  // Diminui o tamanho; se não der, usa a foto original.
  function prepararFoto(arquivo) {
    var ler = arquivo.arrayBuffer ? arquivo.arrayBuffer() : new Response(arquivo).arrayBuffer();
    return ler.catch(function () { throw Erro(FOTO_NAO_LEU, 0); }).then(function (bytes) {
      var formato = formatoDe(bytes);
      var copia = new Blob([bytes], { type: formato.tipo || arquivo.type || 'image/jpeg' });
      return comprimir(copia).then(function (blob) {
        return { blob: blob, ext: 'jpg' };
      }, function () {
        if (formato.ext === 'heic') throw Erro(FOTO_HEIC, 0);
        if (formato.ext && bytes.byteLength <= 10 * 1024 * 1024) return { blob: copia, ext: formato.ext };
        throw Erro(FOTO_NAO_ABRE, 0);
      });
    });
  }

  function blobParaBase64(blob) {
    return new Promise(function (resolver, rejeitar) {
      var leitor = new FileReader();
      leitor.onload = function () { resolver(String(leitor.result).split(',')[1]); };
      leitor.onerror = rejeitar;
      leitor.readAsDataURL(blob);
    });
  }

  // ---------------------------------------------------------------
  // Publicar: fotos + dados/site.js num único commit
  // ---------------------------------------------------------------
  function publicar(fotosNovas, textoNovo, apagar, mensagem) {
    var arvore = [];
    var commitBase;

    return lerArquivoSite().then(function (atual) {
      if (atual.sha !== estado.sha) throw Erro('O arquivo dados/site.js mudou enquanto você editava. Vou recarregar os produtos: confira e salve de novo.', 409);
      return api('/git/ref/heads/' + CONFIG.ramo);
    }).then(function (ref) {
      commitBase = ref.object.sha;
      return api('/git/commits/' + commitBase);
    }).then(function (commit) {
      var corrente = Promise.resolve();
      fotosNovas.forEach(function (f, i) {
        corrente = corrente.then(function () {
          aviso('Enviando foto ' + (i + 1) + ' de ' + fotosNovas.length + '…', { carregando: true });
          return api('/git/blobs', 'POST', { content: f.base64, encoding: 'base64' });
        }).then(function (blob) {
          arvore.push({ path: f.caminho, mode: '100644', type: 'blob', sha: blob.sha });
        });
      });
      return corrente.then(function () {
        aviso('Salvando…', { carregando: true });
        return api('/git/blobs', 'POST', { content: textoNovo, encoding: 'utf-8' });
      }).then(function (blobTexto) {
        estado.shaNovo = blobTexto.sha;
        arvore.push({ path: CONFIG.arquivo, mode: '100644', type: 'blob', sha: blobTexto.sha });
        return verificarApagar(apagar);
      }).then(function (existentes) {
        existentes.forEach(function (caminho) { arvore.push({ path: caminho, mode: '100644', type: 'blob', sha: null }); });
        return api('/git/trees', 'POST', { base_tree: commit.tree.sha, tree: arvore });
      });
    }).then(function (tree) {
      return api('/git/commits', 'POST', { message: mensagem, tree: tree.sha, parents: [commitBase] });
    }).then(function (novo) {
      return api('/git/refs/heads/' + CONFIG.ramo, 'PATCH', { sha: novo.sha, force: false });
    }).then(function () {
      estado.texto = textoNovo;
      estado.sha = estado.shaNovo;
    });
  }

  // Só apaga fotos que existem de verdade na pasta
  function verificarApagar(caminhos) {
    var lista = [];
    var corrente = Promise.resolve();
    caminhos.forEach(function (caminho) {
      corrente = corrente.then(function () {
        return api('/contents/' + caminho.split('/').map(encodeURIComponent).join('/') + '?ref=' + CONFIG.ramo)
          .then(function () { lista.push(caminho); }, function () { /* não existe: ignora */ });
      });
    });
    return corrente.then(function () { return lista; });
  }

  // ---------------------------------------------------------------
  // Carregar e entrar
  // ---------------------------------------------------------------
  function carregar() {
    mostrarTela('tela-carregando');
    return lerArquivoSite().then(function (r) {
      estado.texto = r.texto;
      estado.sha = r.sha;
      estado.site = avaliar(r.texto);
      estado.produtos = JSON.parse(JSON.stringify(estado.site.produtos.filter(Boolean)));
      desenharLista();
      mostrarTela('tela-lista');
    });
  }

  // Confere se a chave pode salvar (cria um "rascunho" vazio no GitHub, que não muda nada no site)
  function conferirPermissao() {
    return api('/git/blobs', 'POST', { content: 'teste de permissão do painel', encoding: 'utf-8' });
  }

  function entrar(chave) {
    estado.chave = chave;
    return carregar().then(function () {
      localStorage.setItem(CHAVE_GUARDADA, chave);
      return conferirPermissao();
    }).catch(function (e) {
      mostrarTela('tela-entrar');
      // Chave errada ou vencida: esquece. Sem permissão: guarda, para tentar de novo depois de arrumar.
      if (e.status === 401) localStorage.removeItem(CHAVE_GUARDADA);
      else if (e.status === 403 || e.status === 404) $('campo-chave').value = chave;
      aviso(e.message);
    });
  }

  $('form-entrar').addEventListener('submit', function (e) {
    e.preventDefault();
    var chave = $('campo-chave').value.trim();
    if (chave) entrar(chave);
  });

  $('botao-sair').addEventListener('click', function () {
    if (!confirm('Sair do painel? Para entrar de novo, vai precisar colar a chave de acesso.')) return;
    localStorage.removeItem(CHAVE_GUARDADA);
    estado.chave = '';
    $('campo-chave').value = '';
    mostrarTela('tela-entrar');
  });

  // ---------------------------------------------------------------
  // Lista de produtos
  // ---------------------------------------------------------------
  function categorias() {
    var nomes = [];
    var lista = (estado.site && estado.site.categorias && estado.site.categorias.lista) || [];
    lista.forEach(function (c) { if (c && c.nome && nomes.indexOf(c.nome) === -1) nomes.push(c.nome); });
    estado.produtos.forEach(function (p) { if (p.categoria && nomes.indexOf(p.categoria) === -1) nomes.push(p.categoria); });
    return nomes;
  }

  function desenharLista() {
    var grupos = {};
    var ordem = [];
    estado.produtos.forEach(function (p, i) {
      var cat = String(p.categoria || 'Sem categoria');
      if (!grupos[cat]) { grupos[cat] = []; ordem.push(cat); }
      grupos[cat].push(i);
    });

    $('promocao-resumo').textContent = resumoPromocao();
    var semPreco = (estado.site.secaoProdutos && estado.site.secaoProdutos.semPreco) || 'Consulte valores';
    $('lista-produtos').innerHTML = ordem.map(function (cat) {
      return '<div class="grupo"><h2 class="grupo__titulo">' + escapar(cat) + '</h2>' +
        grupos[cat].map(function (i) {
          var p = estado.produtos[i];
          var fotos = fotosDe(p);
          return '<button type="button" class="item" data-produto="' + i + '">' +
            '<span class="item__foto">' + (fotos.length ? imagemDe(fotos[0], '') : '<span class="reserva"></span>') + '</span>' +
            '<span class="item__texto"><span class="item__nome">' + escapar(p.nome) + '</span>' +
            '<span class="item__detalhe">' + escapar(String(p.preco || '').trim() || semPreco) + ' · ' +
            (fotos.length ? fotos.length + (fotos.length > 1 ? ' fotos' : ' foto') : '<span class="item__sem-foto">sem foto</span>') +
            '</span></span><span class="item__seta" aria-hidden="true">›</span></button>';
        }).join('') + '</div>';
    }).join('');
  }

  $('lista-produtos').addEventListener('click', function (e) {
    var item = e.target.closest('[data-produto]');
    if (item) abrirProduto(Number(item.getAttribute('data-produto')));
  });
  $('botao-novo').addEventListener('click', function () { abrirProduto(-1); });

  // ---------------------------------------------------------------
  // Editar produto
  // ---------------------------------------------------------------
  function abrirProduto(indice) {
    estado.editando = indice;
    var p = indice >= 0 ? estado.produtos[indice] : { nome: '', categoria: '', descricao: '', preco: '', foto: '' };
    estado.fotos = fotosDe(p).map(function (c) { return { caminho: c }; });

    $('titulo-editar').innerHTML = indice >= 0 ? 'Editar <em>produto</em>' : 'Novo <em>produto</em>';
    $('campo-nome').value = p.nome || '';
    $('campo-preco').value = p.preco || '';
    $('campo-descricao').value = p.descricao || '';
    $('campo-cores').value = (Array.isArray(p.cores) ? p.cores : String(p.cores || '').split(','))
      .map(function (c) { return String(c || '').trim(); }).filter(Boolean).join(', ');
    $('campo-quantas').value = parseInt(p.quantasCores, 10) > 1 ? parseInt(p.quantasCores, 10) : 1;
    $('campo-escolher-cor').checked = escolheCor(p);
    $('caixa-cores').hidden = !$('campo-escolher-cor').checked;
    $('campo-tamanhos').value = (Array.isArray(p.tamanhos) ? p.tamanhos : String(p.tamanhos || '').split(','))
      .map(function (t) { return String(t || '').trim(); }).filter(Boolean).join(', ');
    $('campo-escolher-tamanho').checked = p.escolherTamanho === true || /^sim$/i.test(String(p.escolherTamanho || ''));
    $('caixa-tamanhos').hidden = !$('campo-escolher-tamanho').checked;
    $('campo-video').value = p.video || '';
    $('campo-personalizavel').checked = p.personalizavel === true || /^sim$/i.test(String(p.personalizavel || ''));

    var lista = categorias();
    $('campo-categoria').innerHTML = lista.map(function (c) {
      return '<option value="' + escapar(c) + '">' + escapar(c) + '</option>';
    }).join('') + '<option value="__nova__">+ Nova categoria…</option>';
    $('campo-categoria').value = p.categoria && lista.indexOf(p.categoria) !== -1 ? p.categoria : (lista[0] || '__nova__');
    $('campo-categoria-nova').value = '';
    $('campo-categoria-nova-caixa').hidden = $('campo-categoria').value !== '__nova__';

    $('botao-apagar').hidden = indice < 0;
    desenharFotos();
    mostrarTela('tela-editar');
  }

  function desenharFotos() {
    $('fotos').innerHTML = estado.fotos.map(function (f, i) {
      if (f.carregando) return '<li class="foto foto--carregando"><span class="aviso__roda"></span></li>';
      var img = f.previa ? '<img src="' + f.previa + '" alt="">' : imagemDe(f.caminho, '');
      return '<li class="foto' + (i === 0 ? ' foto--capa' : '') + '">' + img +
        '<button type="button" class="foto__botao foto__botao--capa" data-capa="' + i + '" aria-label="Usar como foto principal">★</button>' +
        '<button type="button" class="foto__botao foto__botao--tirar" data-tirar="' + i + '" aria-label="Tirar esta foto">✕</button>' +
        (f.blob ? '<span class="foto__selo">nova</span>' : '') + '</li>';
    }).join('');
  }

  $('fotos').addEventListener('click', function (e) {
    var capa = e.target.closest('[data-capa]');
    var tirar = e.target.closest('[data-tirar]');
    if (capa) {
      var i = Number(capa.getAttribute('data-capa'));
      estado.fotos.unshift(estado.fotos.splice(i, 1)[0]);
      desenharFotos();
    } else if (tirar) {
      estado.fotos.splice(Number(tirar.getAttribute('data-tirar')), 1);
      desenharFotos();
    }
  });

  $('campo-fotos').addEventListener('change', function () {
    var arquivos = Array.prototype.slice.call(this.files);
    this.value = '';
    arquivos.forEach(function (arquivo) {
      var f = { carregando: true };
      estado.fotos.push(f);
      f.pronta = prepararFoto(arquivo).then(function (r) {
        f.blob = r.blob;
        f.ext = r.ext;
        f.previa = URL.createObjectURL(r.blob);
        f.carregando = false;
        desenharFotos();
      }, function (erro) {
        var i = estado.fotos.indexOf(f);
        if (i !== -1) estado.fotos.splice(i, 1);
        desenharFotos();
        aviso(erro.message);
      });
    });
    desenharFotos();
  });

  $('campo-escolher-cor').addEventListener('change', function () {
    $('caixa-cores').hidden = !this.checked;
  });
  $('campo-escolher-tamanho').addEventListener('change', function () {
    $('caixa-tamanhos').hidden = !this.checked;
  });

  $('campo-categoria').addEventListener('change', function () {
    $('campo-categoria-nova-caixa').hidden = this.value !== '__nova__';
    if (this.value === '__nova__') $('campo-categoria-nova').focus();
  });

  // "35" vira "R$ 35,00"
  // (também arruma "149. 90", "49.9" e "R$1.250,00")
  $('campo-preco').addEventListener('blur', function () {
    var v = this.value.trim().replace(/^R\$/i, '').replace(/\s+/g, '');
    var m = v.match(/^(\d{1,3}(?:\.\d{3})+|\d{1,6})(?:[.,](\d{1,2}))?$/);
    if (m) this.value = 'R$ ' + m[1] + ',' + ((m[2] || '') + '00').slice(0, 2);
  });

  function voltarParaLista() { desenharLista(); mostrarTela('tela-lista'); }
  $('botao-voltar').addEventListener('click', voltarParaLista);
  $('botao-cancelar').addEventListener('click', voltarParaLista);

  function carimbo() {
    var d = new Date();
    function dois(n) { return ('0' + n).slice(-2); }
    return d.getFullYear() + dois(d.getMonth() + 1) + dois(d.getDate()) + '-' + dois(d.getHours()) + dois(d.getMinutes()) + dois(d.getSeconds());
  }

  // Fotos que saíram e não são usadas em nenhum outro lugar do arquivo
  function fotosParaApagar(antes, depois, textoNovo) {
    return antes.filter(function (c) {
      return depois.indexOf(c) === -1 && c.indexOf(CONFIG.pastaFotos + '/') === 0 && textoNovo.indexOf(c) === -1;
    });
  }

  function salvar(produtosNovos, fotosNovas, fotosAntes, fotosDepois, mensagem) {
    var textoNovo;
    try { textoNovo = montarTextoNovo(produtosNovos); } catch (e) { return aviso(e.message); }
    var apagar = fotosParaApagar(fotosAntes, fotosDepois, textoNovo);

    return publicar(fotosNovas, textoNovo, apagar, mensagem).then(function () {
      estado.produtos = produtosNovos;
      fotosNovas.forEach(function (f) { estado.previas[f.caminho] = f.previa; });
      voltarParaLista();
      return aviso('Pronto! Salvo com sucesso.\nEm 1 a 3 minutos aparece no site.');
    }).catch(function (e) {
      if (e.status === 409 || e.status === 422) {
        return aviso(e.message).then(function () { return carregar(); }).catch(function (e2) { aviso(e2.message); });
      }
      return aviso(e.message);
    });
  }

  $('form-produto').addEventListener('submit', function (e) {
    e.preventDefault();
    var nome = $('campo-nome').value.trim();
    var categoria = $('campo-categoria').value === '__nova__' ? $('campo-categoria-nova').value.trim() : $('campo-categoria').value;
    if (!nome) { aviso('Escreva o nome do produto.'); return; }
    if (!categoria) { aviso('Escolha a categoria (ou escreva o nome da nova categoria).'); return; }

    var original = estado.editando >= 0 ? estado.produtos[estado.editando] : {};
    var produto = JSON.parse(JSON.stringify(original));
    produto.nome = nome;
    produto.categoria = categoria;
    produto.descricao = $('campo-descricao').value.replace(/\s*\n\s*/g, ' ').trim();
    produto.preco = $('campo-preco').value.trim();
    produto.cores = $('campo-cores').value.split(',').map(function (c) { return c.trim(); }).filter(Boolean);
    var quantas = parseInt($('campo-quantas').value, 10);
    if (quantas > 1) produto.quantasCores = quantas; else delete produto.quantasCores;
    produto.personalizavel = $('campo-personalizavel').checked;
    produto.escolherCor = $('campo-escolher-cor').checked;
    produto.tamanhos = $('campo-tamanhos').value.split(',').map(function (t) { return t.trim(); }).filter(Boolean);
    produto.escolherTamanho = $('campo-escolher-tamanho').checked;
    var video = $('campo-video').value.trim();
    if (video && !/^https?:\/\//i.test(video)) video = 'https://' + video;
    if (video) produto.video = video; else delete produto.video;

    aviso('Preparando as fotos…', { carregando: true });
    var base = apelido(nome) || 'produto';
    var marca = carimbo();
    var fotosNovas = [];
    // espera as fotos que ainda estão sendo preparadas
    var corrente = Promise.all(estado.fotos.map(function (f) { return f.pronta; }));
    corrente = corrente.then(function () {
      var tarefas = Promise.resolve();
      estado.fotos.forEach(function (f, i) {
        if (!f.blob) return;
        tarefas = tarefas.then(function () {
          f.caminho = CONFIG.pastaFotos + '/' + base + '-' + marca + '-' + (i + 1) + '.' + f.ext;
          return blobParaBase64(f.blob).then(function (b64) {
            fotosNovas.push({ caminho: f.caminho, base64: b64, previa: f.previa });
          });
        });
      });
      return tarefas;
    });

    corrente.then(function () {
      var caminhos = estado.fotos.map(function (f) { return f.caminho; });
      produto.foto = caminhos.length > 1 ? caminhos : (caminhos[0] || '');

      var lista = estado.produtos.slice();
      if (estado.editando >= 0) {
        lista[estado.editando] = produto;
      } else {
        // produto novo entra logo depois do último da mesma categoria
        var ultimo = -1;
        lista.forEach(function (p, i) { if (apelido(p.categoria) === apelido(categoria)) ultimo = i; });
        lista.splice(ultimo >= 0 ? ultimo + 1 : lista.length, 0, produto);
      }
      var mensagem = (estado.editando >= 0 ? 'Painel: atualiza ' : 'Painel: novo produto ') + nome;
      return salvar(lista, fotosNovas, fotosDe(original), caminhos, mensagem);
    }).catch(function (erro) { aviso(erro.message); });
  });

  $('botao-apagar').addEventListener('click', function () {
    var p = estado.produtos[estado.editando];
    if (!p || !confirm('Apagar "' + p.nome + '" do site? As fotos dele também saem.')) return;
    aviso('Apagando…', { carregando: true });
    var lista = estado.produtos.slice();
    lista.splice(estado.editando, 1);
    salvar(lista, [], fotosDe(p), [], 'Painel: apaga ' + p.nome);
  });

  // ---------------------------------------------------------------
  // Faixa de promoção
  // ---------------------------------------------------------------
  function promocaoAtual() {
    var p = (estado.site && estado.site.promocao) || {};
    return {
      ligada: p.ligada === true || /^sim$/i.test(String(p.ligada || '')),
      texto: String(p.texto || '').trim(),
      ate: /^\d{4}-\d{2}-\d{2}$/.test(String(p.ate || '').trim()) ? String(p.ate).trim() : ''
    };
  }

  function resumoPromocao() {
    var p = promocaoAtual();
    if (!p.ligada || !p.texto) return 'Desligada';
    if (p.ate) {
      var d = p.ate.split('-');
      if (new Date() > new Date(+d[0], +d[1] - 1, +d[2], 23, 59, 59)) return 'Terminou em ' + d[2] + '/' + d[1];
      return 'Ligada até ' + d[2] + '/' + d[1] + ': ' + p.texto;
    }
    return 'Ligada: ' + p.texto;
  }

  // Troca o bloco "promocao: { ... }" dentro de dados/site.js
  function textoComPromocao(p) {
    var bloco = 'promocao: {\n' +
      '    ligada: ' + (p.ligada ? 'true' : 'false') + ',\n' +
      '    texto: ' + JSON.stringify(p.texto) + ',\n' +
      '    ate: ' + JSON.stringify(p.ate) + ',\n' +
      '  }';
    var texto = estado.texto;
    var mascara = mascarar(texto);
    var m = /\bpromocao\s*:\s*\{/.exec(mascara);
    var novo;
    if (m) {
      var abre = m.index + m[0].length - 1, nivel = 0, fecha = -1;
      for (var i = abre; i < mascara.length; i++) {
        if (mascara[i] === '{' || mascara[i] === '[') nivel++;
        else if (mascara[i] === '}' || mascara[i] === ']') { nivel--; if (nivel === 0) { fecha = i; break; } }
      }
      if (fecha < 0) throw Erro('Não consegui ler a parte "promocao" de dados/site.js. Nada foi salvo.', 0);
      novo = texto.slice(0, m.index) + bloco + texto.slice(fecha + 1);
    } else {
      var f = /\n(\s*)faixaTopo\s*:/.exec(mascara);
      if (!f) throw Erro('Não encontrei onde colocar a promoção em dados/site.js. Nada foi salvo.', 0);
      novo = texto.slice(0, f.index) + '\n\n  ' + bloco + ',\n' + texto.slice(f.index);
    }
    var conferido = avaliar(novo);
    if (!conferido.promocao || conferido.promocao.texto !== p.texto || conferido.produtos.length !== estado.produtos.length) {
      throw Erro('Algo saiu errado ao montar a promoção. Nada foi salvo.', 0);
    }
    return novo;
  }

  $('botao-promocao').addEventListener('click', function () {
    var p = promocaoAtual();
    $('campo-promo-ligada').checked = p.ligada;
    $('campo-promo-texto').value = p.texto;
    $('campo-promo-ate').value = p.ate;
    mostrarTela('tela-promocao');
  });
  $('promocao-voltar').addEventListener('click', voltarParaLista);
  $('promocao-cancelar').addEventListener('click', voltarParaLista);

  $('form-promocao').addEventListener('submit', function (e) {
    e.preventDefault();
    var p = {
      ligada: $('campo-promo-ligada').checked,
      texto: $('campo-promo-texto').value.replace(/\s+/g, ' ').replace(/"/g, '\u201D').trim(),
      ate: $('campo-promo-ate').value || ''
    };
    if (p.ligada && !p.texto) { aviso('Escreva o texto da faixa (ou desmarque "Mostrar a faixa no site").'); return; }
    var novo;
    try { novo = textoComPromocao(p); } catch (erro) { aviso(erro.message); return; }
    aviso('Salvando…', { carregando: true });
    publicar([], novo, [], 'Painel: faixa de promoção ' + (p.ligada ? 'ligada' : 'desligada')).then(function () {
      estado.site = avaliar(novo);
      voltarParaLista();
      return aviso('Pronto! Salvo com sucesso.\nEm 1 a 3 minutos aparece no site.');
    }).catch(function (erro) {
      if (erro.status === 409 || erro.status === 422) {
        return aviso(erro.message).then(function () { return carregar(); }).catch(function (e2) { aviso(e2.message); });
      }
      return aviso(erro.message);
    });
  });

  // ---------------------------------------------------------------
  // Começo
  // ---------------------------------------------------------------
  var guardada = localStorage.getItem(CHAVE_GUARDADA);
  if (guardada) {
    entrar(guardada).then(function () { fecharAvisoSeVazio(); });
  } else {
    mostrarTela('tela-entrar');
  }
  function fecharAvisoSeVazio() { if (!$('aviso-texto').textContent) fecharAviso(); }
})();
