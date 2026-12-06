# Ideias para depois

Lista de coisas combinadas para fazer mais pra frente. Não estão no site ainda.

## 1. Produtos com escolha de bordado (desenho + cor)

- Alguns produtos específicos (um bordadinho específico, um laço específico) vão deixar a cliente montar a peça:
  - **escolher o desenho do bordado** (ex.: uma lista de desenhos com foto de cada um);
  - **escolher a cor** (como já funciona hoje).
- Só esses produtos terão a escolha de desenho. Os outros continuam só com a cor.
- O desenho escolhido precisa ir junto no pedido do WhatsApp, como as cores já vão.
- Ideia de como fazer: no `dados/site.js`, uma linha `desenhos` no produto (nome + foto de cada desenho) e um campo no painel para cadastrar.

## 2. Resposta automática no WhatsApp do ateliê

- O telefone do ateliê vai responder sozinho quando chegar um pedido do site: confirmar o pedido e já perguntar o que faltar (cores, prazo, frete).
- A mensagem do site já chega sempre no mesmo formato (com "Pedido AC-…", itens, cores, CEP), o que ajuda a programar essas respostas.

## 3. Frete exato dos Correios

- Hoje o site mostra uma estimativa pela tabela da parte 6 do `dados/site.js`.
- Para o valor exato dos Correios/Melhor Envio seria preciso um pequeno servidor (dá para fazer de graça).

## Já decidido

- **Em todos os produtos a cliente escolhe a cor.** Se o produto tiver uma lista de cores, ela toca nas bolinhas. Se não tiver, ela escreve a cor que quer.
- **Nem todo produto aceita personalização** (nome, tema, data). Só aparece o campo onde estiver marcado (`personalizavel: true`, ou a caixinha no painel).
