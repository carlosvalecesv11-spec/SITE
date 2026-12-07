# Como editar o site pelo celular

Tudo o que aparece no site (produtos, fotos, preços, abas do catálogo, textos, WhatsApp, redes e depoimentos) fica num arquivo só: **`dados/site.js`**.
Você não precisa mexer em mais nada.

O site tem duas páginas, e as duas leem esse mesmo arquivo:

- **Página principal** (`index.html`): o topo, as categorias e os produtos numa faixa que passa para o lado.
- **Catálogo** (`catalogo.html`): todos os produtos separados em **abas** (Laços, Tiaras...). Tocando numa peça, abre a ficha dela com as fotos.

---

## ⭐ Jeito mais fácil: o painel (fotos, preços e produtos)

Para **colocar fotos, mudar preço, criar ou apagar produtos**, use o painel. Não precisa abrir nenhum arquivo.

**Endereço do painel:** https://carlosvalecesv11-spec.github.io/SITE/painel.html
(Salve nos favoritos do celular. Ele não aparece no site: só quem tem o endereço e a chave consegue usar.)

### Primeira vez: criar a chave de acesso

O painel precisa de uma "chave" do GitHub para conseguir salvar no site. Você cria uma vez só:

1. No navegador do celular, entre no GitHub e abra: **github.com/settings/personal-access-tokens/new**
2. Em **Token name**, escreva: `Painel do site`.
3. Em **Expiration**, escolha a maior validade que aparecer.
4. Em **Repository access**, toque em **Only select repositories** e escolha **SITE**.
5. Em **Permissions**, abra **Repository permissions**, procure **Contents** e escolha **Read and write**.
6. Toque em **Generate token** (no fim da página) e **copie** a chave que aparece (começa com `github_pat_`). Ela só aparece uma vez!
7. Abra o painel, cole a chave e toque em **Entrar**. O celular lembra dela nas próximas vezes.

> A chave funciona como uma senha: **não mande para ninguém**, nem por WhatsApp.
> Se ela vencer ou você trocar de celular, é só criar outra do mesmo jeito.

### Usando o painel

- **Colocar fotos:** toque no produto → **+ Adicionar fotos** → escolha da galeria ou tire na hora. Pode escolher várias.
  - A foto com a borda rosa é a principal (a do card). Toque na **★** de outra foto para trocar.
  - Toque no **✕** para tirar uma foto.
  - O painel diminui o tamanho das fotos sozinho, então o site continua rápido.
- **Preço:** digite só o número (ex.: `35`) que ele vira `R$ 35,00`. Pode escrever também `A partir de R$ 35,00`. Vazio mostra "Consulte valores".
- **O que a cliente escolhe:** cada produto tem duas caixinhas. **Sem nada marcado, o produto vai direto para a sacola** (o resto vocês combinam no WhatsApp).
  - **A cliente escolhe a cor:** marque só nos produtos em que ela escolhe a cor no site. Aí aparecem mais dois campos:
    - **Cores disponíveis:** as cores separadas por vírgula (ex.: `Rosa bebê, Branco, Azul bebê, Lilás`). No site, cada cor vira uma bolinha colorida para a cliente tocar. Vazio = a cliente escreve a cor que quer.
    - **Quantas cores a cliente escolhe:** `1` para uma cor só, ou `5` num kit em que ela escolhe 5 cores.
    - Se uma cor tiver um nome diferente (ex.: `Goiabinha`) e a bolinha sair listrada, escreva o código da cor junto: `Goiabinha #F07E86`. O código aparece só na bolinha, não no pedido.
  - **A cliente escolhe o tamanho:** marque nos produtos com tamanho (ex.: o sapatinho). Em **Tamanhos disponíveis**, escreva os tamanhos separados por vírgula (ex.: `15, 16, 17, 18`). No site, cada tamanho vira um quadradinho para ela tocar, e o tamanho vai junto no pedido do WhatsApp.
  - **Personalização com nome:** marque só nos produtos em que a cliente pode escrever nome, tema ou data no site. Desmarcado = o campo não aparece.
- **Vídeo:** poste o vídeo do produto no TikTok ou no Instagram, toque em **Compartilhar → Copiar link** e cole no campo **Vídeo** do produto. Na ficha do produto aparece o botão **Assistir ao vídeo**. Link do Instagram toca dentro do site. Do TikTok, o link curto do aplicativo (vm.tiktok.com) abre o vídeo no TikTok. Para tocar dentro do site, abra o vídeo no navegador e copie o endereço completo (com `/video/` no meio).
- **Faixa de promoção:** na lista de produtos, toque em **Faixa de promoção** (lá em cima). Marque **Mostrar a faixa no site**, escreva o texto (ex.: `Dia das Mães: 10% de desconto até domingo`) e, se quiser, o **último dia**: depois dele a faixa some sozinha. Para tirar antes, desmarque e salve.
- **Produto novo:** toque em **+ Novo produto**. Em categoria, escolha uma aba ou **+ Nova categoria…** para criar uma aba nova.
- **Apagar produto:** abra o produto e toque em **Apagar este produto** (lá embaixo).
- Depois de tocar em **Salvar e publicar**, espere a mensagem **"Pronto!"**. O site atualiza em 1 a 3 minutos.

O painel cuida dos **produtos** e da **faixa de promoção**. Para trocar textos, WhatsApp ou depoimentos, use o jeito abaixo, editando o arquivo.

---

## Editando o arquivo (textos, WhatsApp, depoimentos)

> **Use o navegador do celular** (Chrome ou Safari) entrando em **github.com** com a sua conta.
> O aplicativo do GitHub não deixa editar arquivos.

---

## 1. Enviar uma foto nova

1. Abra o repositório **SITE** no GitHub.
2. Toque na pasta **`imagens`** e depois em **`produtos`**.
3. Toque no botão **`...`** (ou em **Add file**) e escolha **Upload files**.
4. Toque em **choose your files** e escolha a foto da galeria.
5. Espere a foto carregar e toque no botão verde **Commit changes**.
6. **Anote o nome da foto** exatamente como ele aparece na lista da pasta (ex.: `IMG_1234.jpg` ou `laco-rosa.jpg`).

Dicas sobre fotos:

- O nome tem que ser copiado **igualzinho**: letras maiúsculas e minúsculas fazem diferença. `IMG_1234.JPG` é diferente de `img_1234.jpg`.
- Use fotos **JPG** ou **PNG**. Fotos que terminam em **`.heic`** (formato do iPhone) não aparecem no site. Se acontecer, no iPhone vá em *Ajustes → Câmera → Formatos → Mais Compatível*.
- Fotos **quadradas** ficam mais bonitas nos cards.
- Fotos muito pesadas deixam o site lento. O ideal é até uns 500 KB. Se a foto for muito grande, você pode diminuir no site **squoosh.app** antes de enviar.
- Se puder, prefira nomes simples, sem espaço nem acento: `laco-rosa.jpg`, `buque-noiva.jpg`.

Fotos da seção "Sobre" vão na pasta `imagens/sobre`, e prints de depoimentos na pasta `imagens/depoimentos`.

---

## 2. Abrir o arquivo para editar

1. No repositório, toque na pasta **`dados`**.
2. Toque no arquivo **`site.js`**.
3. Toque no **lápis ✏️** (no canto de cima, à direita). Se não aparecer, toque no **`...`** e escolha **Edit file**.
4. Agora você pode tocar no texto e editar.

O arquivo é dividido em partes, com títulos explicando cada uma:

1. Contato e redes sociais
2. Categorias (as abas do catálogo)
3. Produtos
4. Depoimentos
5. Textos do site

As linhas que começam com `//` são explicações. Pode ler à vontade; o site ignora essas linhas.

---

## 3. Colocar foto e preço num produto

Cada produto é um bloco assim:

```js
    {
      nome: "Laços",
      categoria: "Laços",
      descricao: "Laços delicados em vários tamanhos, cores e tecidos, para combinar com qualquer look.",
      preco: "",
      foto: "",
    },
```

Para colocar **preço** e **foto**, escreva **entre as aspas**:

```js
    {
      nome: "Laços",
      categoria: "Laços",
      descricao: "Laços delicados em vários tamanhos, cores e tecidos, para combinar com qualquer look.",
      preco: "R$ 35,00",
      foto: "imagens/produtos/laco-rosa.jpg",
    },
```

- **`preco`**: vazio (`""`) mostra **"Consulte valores"**. Preenchido mostra o preço. Pode escrever também `"A partir de R$ 35,00"`.
- **`foto`**: vazio (`""`) mostra o bloco rosa-claro. Para mostrar a foto, escreva `imagens/produtos/` + o nome da foto que você anotou no passo 1.
- Se a foto não aparecer, quase sempre é o nome escrito diferente (maiúscula, minúscula ou `.jpg` / `.jpeg` / `.png`). Confira na pasta.

### Várias fotos no mesmo produto

Na ficha do produto, as fotos passam para o lado. Para colocar mais de uma, escreva as fotos **entre colchetes `[ ]`**, separadas por vírgula:

```js
      foto: ["imagens/produtos/tiara-1.jpg", "imagens/produtos/tiara-2.jpg", "imagens/produtos/tiara-3.jpg"],
```

A primeira foto da lista é a que aparece no card. O card mostra um numerozinho com a quantidade de fotos.

### Cores que a cliente escolhe

Cada produto tem a linha `escolherCor`:

- `escolherCor: false` = o site não pergunta a cor (vocês combinam no WhatsApp).
- `escolherCor: true` = aparece a escolha de cor. As cores ficam na linha `cores`, entre os colchetes, cada uma entre aspas, separadas por vírgula:

```js
      cores: ["Rosa bebê", "Branco", "Azul bebê", "Lilás"],
      escolherCor: true,
```

- Com `escolherCor: true` e `cores: []` (vazio), a cliente escreve a cor que quer num campo de texto.
- Para a cliente escolher **mais de uma cor** (ex.: kit com 5 faixas), coloque também `quantasCores: 5,` no produto.
- Cor com nome diferente, que fica com a bolinha listrada? Escreva o código da cor junto: `"Goiabinha #F07E86"`.
- `personalizavel: true` = aparece o campo **Personalização** (nome, tema, data). `false` = não aparece.
- Com `escolherCor: false` e `personalizavel: false`, o botão **Adicionar à sacola** coloca o produto direto na sacola.

---

## 4. Adicionar e remover produtos

**Adicionar:**

1. Escolha um produto parecido na lista.
2. Copie o bloco inteiro: do `{` até o `},` (com a vírgula).
3. Cole logo **abaixo** de outro produto (depois do `},` dele).
4. Troque o nome, a descrição, o preço e a foto.

A `categoria` diz **em qual aba** o produto aparece. Use o nome de uma das categorias da parte 2, escrito igual:
`"Laços"`, `"Tiaras"`, `"Faixas de bebê"`, `"Peças bordadas"`, `"Maternidade"`, `"Noivas"` ou `"Sob encomenda"`.

O botão **Encomendar** já usa o nome do produto na mensagem do WhatsApp, sozinho.

**Remover:** apague o bloco inteiro do produto, do `{` até o `},`.

**Mudar a ordem:** recorte o bloco inteiro e cole em outro lugar da lista. A ordem do arquivo é a ordem do site.

### Abas do catálogo (categorias)

As abas ficam na parte **2. CATEGORIAS**. Cada linha é uma aba (e um círculo na página principal):

```js
      { nome: "Tiaras", texto: "Para o dia a dia ou ocasiões especiais", icone: "tiara" },
```

- **Criar uma aba nova:** copie uma linha, cole embaixo e mude o `nome`, o `texto` e o `icone` (a lista de ícones está no fim do arquivo). Depois, use esse mesmo nome na `categoria` dos produtos.
- **Atalho:** se você escrever num produto uma `categoria` que ainda não existe, o site cria a aba sozinho.
- A aba só aparece se tiver **pelo menos 1 produto**.
- A ordem das linhas é a ordem das abas.

---

## 5. Trocar o número do WhatsApp

Logo no começo do arquivo, na parte **1. CONTATO E REDES SOCIAIS**:

```js
    whatsapp: "5598970257225",
```

Troque pelo número real, **só com números**: 55 (Brasil) + DDD + número.

Exemplo: **(11) 98765-4321** fica assim:

```js
    whatsapp: "5511987654321",
```

Todos os botões do site (topo, produtos, noivas, contato e o botão verde flutuante) passam a usar o número novo.

Nessa mesma parte você troca o **Instagram** e o **TikTok** (escreva só o nome de usuário, sem o @).

---

## 6. Adicionar um depoimento

Na parte **4. DEPOIMENTOS**, a lista começa vazia:

```js
  depoimentos: [

  ],
```

Cole o depoimento **entre os colchetes** `[` e `]`:

```js
  depoimentos: [
    {
      nome: "Juliana, mãe da Alice",
      texto: "Amei o laço, chegou lindo e super bem embalado!",
      foto: "",
    },
  ],
```

- Para ter mais de um, cole outro bloco logo abaixo do primeiro.
- Se quiser mostrar o **print da conversa**, envie o print para `imagens/depoimentos` e escreva em `foto`: `"imagens/depoimentos/nome-do-print.jpg"`. Pode deixar o `texto` vazio nesse caso.
- A seção **Depoimentos** (e o link dela no menu) só aparece quando tiver pelo menos 1 depoimento. Com mais de um, eles passam para o lado.
- Use só depoimentos reais, com autorização da cliente.

---

## Sacola e pedido pelo WhatsApp (como funciona)

1. A cliente toca em **Adicionar à sacola**. Se o produto não tem nada marcado no painel, ele vai direto para a sacola. Se tem **A cliente escolhe a cor** ou **Personalização com nome**, abre a ficha para ela escolher.
2. No ícone da sacola (lá em cima, ao lado dos 3 tracinhos) ela vê os itens, os preços, digita o CEP e vê o total.
3. Ao tocar em **Fazer encomenda**, aparece a tela **"Estamos te levando para o WhatsApp…"** e o WhatsApp abre com o pedido todo escrito: número do pedido (ex.: `AC-123456`), produtos, cores, quantidades, personalização, valores, CEP, cidade e nome.
4. É só você conferir e confirmar as cores, o prazo e o frete com ela.

Os textos da sacola ficam na parte **5. TEXTOS**, em `sacola`. As frases do começo e do fim da mensagem ficam na parte **1**, em `pedidoInicio` e `pedidoFim`.

### Como está hoje: frete pelo WhatsApp

Na sacola aparece **"Calculado pelo WhatsApp"**. A cliente digita o CEP, ele vai junto na mensagem do pedido, e vocês calculam o frete e respondem com o valor.

Os textos ficam na parte **5**, em `sacola` (`aviso`, `freteNoWhatsapp`, `rotuloCep`).

### (Opcional) Frete calculado no site

O programinha na Cloudflare continua pronto. Para ligar de novo, cole em `enderecoCalculo` o endereço `https://frete-atelie.carlosvalecesv11-d6d.workers.dev`. O resto desta parte explica como ele funciona.

#### Frete calculado (Correios, Jadlog e outras), com preço e prazo de verdade

Quando estiver ligado, a cliente digita o CEP na sacola e aparecem as opções de frete (PAC, SEDEX, Jadlog...) com preço e prazo, saindo do CEP de vocês. Ela escolhe uma, o valor entra no total e vai junto na mensagem do WhatsApp.

O cálculo é feito pelo **Melhor Envio**. Um programinha na **Cloudflare** guarda a chave do Melhor Envio, porque a chave não pode ficar dentro do site (qualquer pessoa conseguiria ver). As duas contas são grátis. Faça uma vez só:

**Parte A: chave do Melhor Envio**

1. Crie a conta em **melhorenvio.com.br** (serve CPF ou CNPJ) e entre nela.
2. No menu, abra **Integrações** (ou **Configurações**) e procure **Permissões de acesso / Tokens**.
3. Toque em **Novo token**. Dê o nome *Site*, marque a permissão de **cálculo de fretes** (`shipping-calculate`) e gere.
4. Copie a chave (é bem comprida). **Não mande essa chave para ninguém, nem aqui na conversa.** Ela vai só na Cloudflare, no passo B6.

**Parte B: programinha na Cloudflare**

1. Crie a conta em **dash.cloudflare.com** e entre.
2. No menu, abra **Workers & Pages** (às vezes fica dentro de **Compute**) e toque em **Create** e depois em **Start with Hello World!** (ou **Create Worker**).
3. Em nome, escreva `frete-atelie` e toque em **Deploy**.
4. Toque em **Edit code**. Apague tudo o que estiver lá e cole o código do arquivo **`calculo-frete/calculo-frete.js`** deste site (no GitHub, abra o arquivo e toque no ícone de copiar, **Copy raw file**). Toque em **Deploy**.
5. Volte para a página do `frete-atelie` e abra **Settings** e depois **Variables and Secrets**.
6. Toque em **Add**: em **Type** escolha **Secret**, em nome escreva `MELHOR_ENVIO_CHAVE` e em valor cole a chave do Melhor Envio. Salve (**Deploy**).
7. Toque em **Add** de novo: **Type** = **Text**, nome `EMAIL_CONTATO`, valor = o e-mail da conta do Melhor Envio. Salve.
8. Copie o endereço do programinha, que aparece na página dele e termina com **`.workers.dev`** (ex.: `https://frete-atelie.seunome.workers.dev`).

**Parte C: ligar no site**

1. Abra o `dados/site.js`, parte **6. FRETE**, e cole o endereço entre as aspas de `enderecoCalculo`:

```js
    enderecoCalculo: "https://frete-atelie.seunome.workers.dev",
```

2. Confira o **`cepDeSaida`** (o CEP de onde os pedidos saem).
3. Salve. Em 1 a 3 minutos, a sacola já mostra as opções de frete.

Se preferir, mande só o **endereço** (o que termina em `.workers.dev`) para quem cuida do site ligar. O endereço pode mandar; **a chave, não**.

**Peso e tamanho dos pacotes**

- O frete depende do peso. Em **`pacotePadrao`** fica o peso (em gramas) e as medidas (em cm) de uma peça já embalada. Ele vale para todos os produtos.
- Para um produto mais pesado ou maior, coloque o peso nele, no arquivo: `peso: 500,`. Se precisar, também `altura: 10, largura: 20, comprimento: 30,`.

**Só Correios:** em `empresas` está `["Correios"]`, então aparecem só PAC e SEDEX. Para mostrar outras transportadoras também, deixe `empresas: []`.

**Margem (balcão dos Correios):** o Melhor Envio calcula o preço da etiqueta dele, que é mais barato que o balcão da agência. Como vocês pagam no balcão, o site soma uma margem: `margem: 30,` = +30% no frete. Nos primeiros envios, compare o valor do site com o que pagaram no balcão e ajuste o número.

**Entrega por Uber em São Paulo capital:** quando o CEP da cliente é da cidade de São Paulo, aparece primeiro a opção **Entrega por Uber**, com o valor "A combinar". Em `entregaLocal`:
- `valor: "R$ 25,00"` mostra um valor fixo (vazio = "A combinar" no WhatsApp);
- `prazo` é o texto que aparece embaixo;
- `nome: ""` tira essa opção do site.

**Frete grátis:** em `gratisAcimaDe` (ex.: `"R$ 200,00"`). Quando o pedido passa desse valor, a opção mais barata aparece como **Grátis**.

**Se o cálculo falhar** (internet, chave vencida...), a sacola avisa e o pedido vai com "Frete: a calcular", para vocês combinarem no WhatsApp.

### Frete estimado (enquanto o cálculo não estiver ligado)

Com o `enderecoCalculo` vazio, o site mostra uma **estimativa** com os valores que você colocar em `porRegiao` e `porEstado`:

```js
    porRegiao: {
      "Norte": "R$ 35,00",
      "Nordeste": "R$ 20,00",
      "Centro-Oeste": "R$ 30,00",
      "Sudeste": "R$ 30,00",
      "Sul": "R$ 35,00",
    },

    porEstado: {
      "SP": "R$ 12,00",
    },
```

- Valor vazio (`""`) = na sacola aparece **"A calcular no WhatsApp"**.
- `porEstado` vale mais que a região.
- Os valores acima são só exemplo: coloque os seus.

---

## 7. Salvar e ver no site

1. Depois de editar, toque no botão verde **Commit changes** (lá em cima).
2. Na janelinha que abrir, pode escrever o que mudou (ex.: "Preço dos laços") e toque de novo em **Commit changes**.
3. Pronto! O site atualiza sozinho em **1 a 5 minutos**.
4. Se não aparecer, espere mais um pouco e recarregue a página do site (puxe a tela para baixo).

---

## 8. Cuidados e o que fazer se o site quebrar

**Cuidados ao editar:**

- Mude só o que está **entre as aspas**. Não apague as aspas `"`, as vírgulas `,`, os dois-pontos `:`, as chaves `{ }` nem os colchetes `[ ]`.
- Use as **aspas retas** do teclado: `"`. Se o celular trocar por aspas curvas `“ ”`, o site quebra. No iPhone você pode desligar em *Ajustes → Geral → Teclado → Pontuação Inteligente*.
- **Dentro** de um texto, não use aspas retas `"`. Se precisar, use aspas simples `'assim'` ou curvas `“assim”`.
- Cada texto fica **numa linha só**: não aperte Enter no meio de um texto.
- Palavras entre `*asteriscos*` aparecem em **itálico rosa** (ex.: `"Nossas *Criações*"`).

**Se o site quebrar** (ficar em branco ou mostrar uma caixa vermelha de erro):

1. A caixa vermelha mostra **o número da linha** onde está o problema. Abra o `dados/site.js` para editar: os números das linhas aparecem à esquerda. Confira essa linha e a de cima: geralmente falta uma vírgula ou uma aspa, ou uma aspa virou curva.
2. Corrija e salve de novo (**Commit changes**).

**Se não achar o erro, volte a versão anterior:**

1. Abra o arquivo `dados/site.js` (sem editar).
2. Toque no **`...`** ou no ícone de relógio **History** (histórico).
3. Aparece a lista de alterações, da mais nova para a mais antiga. Toque na alteração **anterior** à que quebrou o site.
4. Toque no `...` do arquivo e em **View file** para ver como ele estava.
5. Toque em **Raw**, selecione todo o texto e copie.
6. Volte ao `dados/site.js` atual, toque no lápis, apague tudo, cole o texto copiado e toque em **Commit changes**.

Nada se perde: o GitHub guarda todas as versões do arquivo para sempre.

---

## Onde fica cada coisa

| Quero mudar... | Onde, em `dados/site.js` |
|---|---|
| Número do WhatsApp, Instagram, TikTok | Parte 1: `contato` |
| Mensagens que já vêm escritas no WhatsApp | Parte 1: `mensagensWhatsapp` |
| Abas do catálogo e círculos das categorias | Parte 2: `categorias` |
| Produtos, fotos e preços | Parte 3: `produtos` |
| Depoimentos | Parte 4: `depoimentos` |
| Faixa rosa do topo | Parte 5: `faixaTopo` |
| Título e texto do topo, foto do topo (hoje: a foto da dona) | Parte 5: `topo` |
| Títulos da página do catálogo | Parte 5: `catalogo` |
| Texto e foto da seção Sobre | Parte 5: `sobre` |
| Seção das noivas | Parte 5: `noivas` |
| Slogan do rodapé | Parte 5: `slogan` |
| Cores de cada produto | Parte 3: `escolherCor`, `cores` e `quantasCores` (ou pelo painel) |
| Textos da sacola e da tela "te levando para o WhatsApp" | Parte 5: `sacola` |
| Frases do pedido que chega no WhatsApp | Parte 1: `pedidoInicio` e `pedidoFim` |
| Frete: CEP de saída, cálculo, peso do pacote, frete grátis | Parte 6: `frete` |
| Tamanhos de um produto (ex.: sapatinho) | Parte 3: `escolherTamanho` e `tamanhos` (ou pelo painel) |
| Vídeo de um produto | Parte 3: `video` (ou pelo painel) |
| Faixa de promoção | Parte 5: `promocao` (ou pelo painel) |
| Formas de pagamento e parcelamento | Parte 5: `pagamento` |

---

## Aparecer no Google

O site já tem os arquivos que o Google usa para ler as páginas (`robots.txt` e `sitemap.xml`). O painel fica de fora: o Google não mostra ele.

**Se for comprar o endereço próprio (parte abaixo), faça isso antes**, para cadastrar no Google já o endereço definitivo.

### 1. Cadastrar o site no Google (Google Search Console)

1. Entre em **search.google.com/search-console** com a conta Google do ateliê.
2. Toque em **Adicionar propriedade**.
   - **Com endereço próprio:** escolha **Domínio** e escreva `ateliecriativa.com.br`. O Google mostra um código que começa com `google-site-verification=`. No Registro.br, abra o endereço → **DNS** → **Editar zona** → **Nova entrada**: tipo **TXT**, nome vazio, e cole o código. Salve, volte no Google e toque em **Verificar** (pode levar algumas horas).
   - **Sem endereço próprio:** escolha **Prefixo do URL** e cole `https://carlosvalecesv11-spec.github.io/SITE/`. Escolha o jeito **Tag HTML**, copie a linha que ele mostra e mande para quem cuida do site colocar. Depois toque em **Verificar**.
3. Já verificado, abra **Sitemaps** no menu, escreva `sitemap.xml` e toque em **Enviar**.
4. Em alguns dias o site começa a aparecer nas buscas. Pesquisar `site:` + o endereço mostra o que o Google já leu.

### 2. Perfil do ateliê no Google (Google Perfil da Empresa)

É aquele quadro com nome, fotos, horário e avaliações que aparece quando alguém pesquisa o nome do ateliê, e também no Google Maps.

1. Entre em **google.com/business** e toque em **Gerenciar agora**.
2. Nome: **Ateliê Criativa**. Categoria: procure algo como **Loja de artesanato** ou **Bordado**.
3. Quando perguntar se tem um local para clientes visitarem: se não atende no endereço, responda **Não** e marque as regiões onde entrega (ex.: São Paulo). O endereço de casa fica escondido.
4. Coloque o WhatsApp e o site.
5. O Google pede para confirmar que o negócio existe (às vezes por vídeo mostrando o ateliê e as peças). Siga o que ele pedir.
6. Depois, coloque fotos das peças e peça para as clientes deixarem avaliação lá.

Importante: o Google só aceita negócios que têm contato em pessoa com o cliente (atendimento, retirada ou entrega feita por vocês). Negócio só online pode ser recusado. Como vocês entregam em São Paulo, responda conforme o que fazem de verdade.

---

## Endereço próprio (ex.: ateliecriativa.com.br)

Custa cerca de **R$ 40 por ano** no Registro.br (o site oficial dos endereços `.com.br`). O site continua no mesmo lugar, de graça; só muda o endereço que a cliente digita.

1. Entre em **registro.br**, pesquise `ateliecriativa.com.br` (ou outro nome, se esse já tiver dono) e compre com o CPF ou CNPJ. Pague o boleto ou Pix.
2. Ainda no Registro.br, abra o endereço comprado → **DNS** → **Editar zona** (se pedir, toque em **Utilizar DNS do Registro.br**). Crie estas entradas:

| Tipo | Nome | Valor |
|---|---|---|
| A | (vazio) | `185.199.108.153` |
| A | (vazio) | `185.199.109.153` |
| A | (vazio) | `185.199.110.153` |
| A | (vazio) | `185.199.111.153` |
| CNAME | `www` | `carlosvalecesv11-spec.github.io` |

3. Salve. Pode levar algumas horas para valer.
4. No GitHub, abra o repositório **SITE** → **Settings** → **Pages**. Em **Custom domain**, escreva `ateliecriativa.com.br` e toque em **Save**. Quando aparecer o certinho verde, marque **Enforce HTTPS**.
5. Avise quem cuida do site para trocar o endereço no `sitemap.xml`, no `robots.txt` e na imagem do link (`og:image`) do `index.html` e do `catalogo.html`.

