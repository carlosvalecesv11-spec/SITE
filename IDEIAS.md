# Ideias para depois

Lista de coisas combinadas para fazer mais pra frente. Não estão no site ainda.

## 1. Produtos com escolha de bordado (desenho + cor)

- Alguns produtos específicos (um bordadinho específico, um laço específico) vão deixar a cliente montar a peça:
  - **escolher o desenho do bordado** (ex.: uma lista de desenhos com foto de cada um);
  - **escolher a cor** (como já funciona hoje nos produtos marcados).
- Só esses produtos terão a escolha de desenho. Os outros continuam como estão.
- O desenho escolhido precisa ir junto no pedido do WhatsApp, como as cores já vão.
- Ideia de como fazer: no `dados/site.js`, uma linha `desenhos` no produto (nome + foto de cada desenho) e um campo no painel para cadastrar.

## 2. Resposta automática no WhatsApp do ateliê

- O telefone do ateliê vai responder sozinho quando chegar um pedido do site: confirmar o pedido e já perguntar o que faltar (cores, prazo, frete).
- A mensagem do site já chega sempre no mesmo formato (com "Pedido AC-…", itens, cores, CEP), o que ajuda a programar essas respostas.

## Já decidido

- **Prévia do laço mudando de cor (deixado de lado por enquanto).** A ideia era a foto do laço mudar quando a cliente toca na cor e o nome aparecer por cima. Não tem foto de cada laço em cada cor, porque o laço é feito na hora do pedido. Talvez dê para fazer nas faixinhas, que têm várias cores prontas.

- **A escolha de cor é por produto.** No painel, a caixinha **A cliente escolhe a cor** liga ou desliga. Sem marcar, o produto vai direto para a sacola e a cor é combinada no WhatsApp.
- **Frete calculado pelo WhatsApp.** O cálculo no site (Melhor Envio + Cloudflare) ficou pronto, mas está desligado. Para religar, veja o COMO-EDITAR.md.
- **Nem todo produto aceita personalização** (nome, tema, data). Só aparece o campo onde estiver marcado (caixinha **Personalização com nome** no painel, ou `personalizavel: true`).
