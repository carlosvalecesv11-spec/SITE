# Briefing do site: Ateliê Criativa

Este documento reúne tudo o que foi combinado com a cliente. Use-o como base para construir o site.

## 1. O negócio

| Item | Informação |
|---|---|
| Nome | **Ateliê Criativa** |
| Segmento | Ateliê de bordados, acessórios infantis e acessórios de noiva, feitos à mão |
| Atendimento | **100% online**, com **envio para todo o Brasil** |
| Loja física | Não tem |
| Horário | Não informado (não mostrar horário no site) |
| Instagram | [@ateliecriativa](https://instagram.com/ateliecriativa) |
| TikTok | [@ateliecriativa](https://www.tiktok.com/@ateliecriativa) |
| WhatsApp | **Pendente**: o número ainda vai ser comprado. Deixar o botão pronto com um número provisório fácil de trocar |
| Slogan | Não tinha; foram criadas opções (ver `conteudo/textos.md`) |
| Preços | **Vão existir, mas entram depois.** Deixar o espaço preparado nos cards, sem mostrar valor por enquanto |

## 2. Produtos e serviços

1. Laços
2. Tiaras
3. Vestido bordado
4. Sapato bordado
5. Porta-maternidade
6. Porta-aliança
7. Body bordado
8. Buquê de noiva
9. Acessórios de noiva para sapato e cabelo
10. Faixa de bebê
11. Bordado livre (peças personalizadas sob encomenda)

Sugestão de agrupamento em categorias no site:

- **Bebê & Infantil:** laços, tiaras, faixa de bebê, body bordado, vestido bordado, sapato bordado
- **Maternidade:** porta-maternidade
- **Noivas:** buquê de noiva, porta-aliança, acessórios de noiva (sapato e cabelo)
- **Sob encomenda:** bordado livre

## 3. Identidade visual

### Cores (definidas pela cliente)

| Uso | Cor | Hex sugerido |
|---|---|---|
| Cor principal (botões, faixas, destaques) | Rosa | `#D49CA2` |
| Fundo | Off-white | `#FAF6F1` |
| Nome da loja / detalhes finos | Dourado | `#B8935A` |
| Textos | Preto | `#1E1A1A` |

Variações úteis: rosa claro de fundo de seção `#F3E3E3`, rosa escuro para hover `#BF838A`.

### Logo oficial (já enviada pela cliente)

| Arquivo | O que é | Onde usar |
|---|---|---|
| `imagens/logo/monograma-ac.png` | Monograma "AC" dourado com laço, rosas e folhas, **fundo transparente** | Canto do menu (ao lado do nome), favicon, rodapé |
| `imagens/logo/monograma-ac-pequeno.png` | O mesmo, em tamanho menor (600 px) | Menu e favicon, para carregar mais rápido |
| `imagens/logo/logo-completa.jpg` | Logo completa: monograma + "Ateliê Criativa" em dourado cursivo + borboleta azul, com fundo texturizado | Seção Sobre, compartilhamento em redes (og:image) |
| `imagens/logo/monograma-ac.jpg` | Monograma original com fundo branco | Arquivo original, só de backup |

No menu: monograma pequeno + "Ateliê Criativa" escrito ao lado em dourado, fonte cursiva parecida com a da logo (Great Vibes ou Alex Brush).

A logo tem uma **borboleta azul-turquesa** (`#3FB6D9`). Ela pode aparecer como detalhe pequeno e raro (ex.: um ícone decorativo), mas a cor principal do site continua sendo o rosa.

### Estilo

- Claro, limpo, delicado e elegante, com bastante espaço em branco.
- O **nome "Ateliê Criativa" em dourado**, com fonte cursiva/caligráfica, combinando com a logo.
- Títulos em fonte serifada elegante, com uma palavra destacada em itálico rosa (como na referência: "Our *Signature* Treatments").
- Textos corridos e menus em fonte sem serifa fina, menus em caixa alta com espaçamento entre letras.
- Ícones de traço fino dentro de círculos, em rosa.

Fontes sugeridas (Google Fonts):

- Nome em texto (ao lado do monograma): **Great Vibes** ou **Alex Brush**
- Títulos: **Cormorant Garamond** ou **Playfair Display**
- Textos e menus: **Montserrat** ou **Lato**

### Referência visual

Arquivo: `referencia/referencia-layout.jpg`

O que aproveitar da referência:

- Faixa fina rosa no topo com uma frase curta.
- Menu com logo à esquerda, links no centro e botão rosa de destaque à direita.
- Topo (hero) com título grande em duas linhas (a segunda em itálico rosa), subtítulo, dois botões e três selos com ícones.
- Seção de destaques com ícones em círculos.
- Bloco "Sobre" com foto de um lado e texto com lista de diferenciais do outro.
- Faixa de 4 cards com fotos no final.
- Rodapé rosa com redes sociais.

**Importante:** a referência serve só de inspiração de layout e clima. Não usar o nome, a foto da pessoa nem os textos da referência.

## 4. Estrutura do site (uma página só, com rolagem)

1. **Faixa do topo:** "Envio para todo o Brasil • Peças feitas à mão"
2. **Menu:** Início · Produtos · Noivas · Sobre · Depoimentos · Contato + botão "Fazer encomenda" (abre WhatsApp)
3. **Hero:** título, subtítulo, botões "Fazer minha encomenda" (WhatsApp) e "Ver produtos" (rola até produtos), 3 selos
4. **Categorias:** 4 círculos com ícones (Bebê & Infantil, Maternidade, Noivas, Sob encomenda)
5. **Produtos:** grade de cards com foto, nome, descrição curta e botão "Encomendar" (WhatsApp com mensagem já escrita com o nome do produto). Espaço para preço, escondido por enquanto
6. **Destaque Noivas:** seção especial para buquê, porta-aliança e acessórios
7. **Sobre o ateliê:** foto + texto + lista de diferenciais
8. **Como encomendar:** 3 passos
9. **Depoimentos:** a cliente vai mandar os comentários reais. Deixar a seção pronta e escondida até chegarem
10. **Siga no Instagram/TikTok:** chamada com o @
11. **Rodapé rosa:** nome, redes, "Envio para todo o Brasil", copyright

Todos os textos prontos estão em **`conteudo/textos.md`**.

## 5. Requisitos técnicos

- Site estático (HTML + CSS + JS simples), sem necessidade de servidor, para publicar no **GitHub Pages**.
- Arquivo principal: `index.html` na raiz do repositório.
- **Mobile em primeiro lugar**: a maioria das clientes vai abrir pelo celular (vindo do Instagram/TikTok).
- Botão flutuante de WhatsApp no canto da tela.
- Número do WhatsApp em **um único lugar** do código (uma variável), para trocar fácil quando for comprado.
- Imagens otimizadas (WebP ou JPG comprimido) e com texto alternativo (`alt`).
- Enquanto as fotos não chegam, usar blocos rosa-claro com ícone no lugar das imagens.

## 6. Pendências (a cliente vai mandar)

- [x] Logo → `imagens/logo/` (recebida)
- [ ] Fotos dos produtos → `imagens/produtos/`
- [ ] Foto para a seção Sobre → `imagens/sobre/`
- [ ] Depoimentos de clientes → `imagens/depoimentos/` (prints) ou texto
- [ ] Número do WhatsApp
- [ ] Preços
- [ ] História da dona do ateliê (para personalizar o "Sobre")
- [ ] Escolher um dos slogans
