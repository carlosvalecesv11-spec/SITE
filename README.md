# Ateliê Criativa: site

Site da loja Ateliê Criativa: bordados, laços, tiaras e acessórios de noiva feitos à mão, com envio para todo o Brasil.

## Organização

```
index.html           → página principal (não precisa editar)
catalogo.html        → página do catálogo com abas (não precisa editar)
painel.html          → painel para colocar fotos, preços e produtos pelo celular
dados/site.js        → TODO o conteúdo do site: produtos, fotos, preços, textos, WhatsApp
COMO-EDITAR.md       → passo a passo para editar o site pelo celular
IDEIAS.md            → ideias combinadas para fazer mais pra frente
calculo-frete/       → programinha do cálculo de frete (vai na Cloudflare, não no site)
css/ e js/           → visual e código que monta a página (não precisa editar)
BRIEFING.md          → tudo sobre o negócio, cores, fontes e estrutura do site
CLAUDE.md            → instruções para o Claude Code
conteudo/textos.md   → textos prontos de cada seção
referencia/          → imagem de referência do layout e respostas da cliente
imagens/logo/        → logo da loja
imagens/produtos/    → fotos dos produtos
imagens/sobre/       → foto para a seção "Sobre"
imagens/depoimentos/ → prints ou textos dos depoimentos
```

## Como editar o site

Veja o **[COMO-EDITAR.md](COMO-EDITAR.md)**. Resumo: todo o conteúdo fica em `dados/site.js`.

## Publicar no GitHub Pages (só na primeira vez)

No GitHub, vá em **Settings → Pages**, em *Build and deployment* escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**, e salve. Em alguns minutos o site fica no ar no endereço que aparece nessa mesma tela.

## Como enviar as imagens

No GitHub, entre na pasta certa (ex.: `imagens/produtos`), toque em **Add file → Upload files**, escolha as fotos e confirme em **Commit changes**.

Dica: dê às fotos o nome do produto, por exemplo `laco-rosa.jpg`, `buque-noiva.jpg`, `porta-maternidade.jpg`.
