# Instruções para o Claude Code

Este repositório é o site da loja **Ateliê Criativa** (ateliê de bordados, acessórios infantis e de noiva, vendas online com envio para todo o Brasil).

Antes de construir ou alterar o site, leia:

1. `BRIEFING.md`: informações do negócio, cores, fontes, estrutura e requisitos.
2. `conteudo/textos.md`: todos os textos prontos, seção por seção.
3. `referencia/referencia-layout.jpg`: referência visual de layout (só inspiração; não copiar nome, foto nem textos dela).

Regras:

- **O site precisa ser editável pela cliente, que não programa.** Todo o conteúdo (produtos com foto e preço, textos, WhatsApp, redes, depoimentos) fica em `dados/site.js`, com comentários em português, e o HTML só lê esse arquivo. Crie também o `COMO-EDITAR.md` com o passo a passo. Detalhes na seção 6 do BRIEFING.md.

- Site estático (`index.html` na raiz + CSS/JS), pronto para o GitHub Pages.
- Mobile em primeiro lugar.
- Escreva tudo em português do Brasil.
- Número do WhatsApp em uma única variável, fácil de trocar (ainda pendente).
- Logo oficial em `imagens/logo/` (use `monograma-ac.png`, transparente, no menu; detalhes no BRIEFING.md).
- Use as imagens de `imagens/` quando existirem; senão, use blocos rosa-claro como espaço reservado.
- Não invente depoimentos, preços nem informações sobre a dona do ateliê.
- `referencia/respostas-pagina-*.jpg` são as respostas originais da cliente, escritas à mão.
