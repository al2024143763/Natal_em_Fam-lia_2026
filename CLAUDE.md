# Natal em Família 2026: contexto para o Claude

Site simples para 4 famílias organizarem o Natal em casa da Bianca: cada família consulta e acrescenta informação.
Responder sempre em português de Portugal, de forma curta e direta.

## Onde está tudo

- **Página em uso (a família usa esta):** https://claude.ai/artifact/NwuYs2RKSEKK9BKXiNQMyn
  - Artefacto do Claude, slug `b1ba75cb-09f8-428d-9c6b-0b05ae2e30b5`.
  - Os dados (itens, pessoas, despesas, famílias, evento) ficam na base de dados do artefacto, não neste repositório.
- **Código:** `index.html` neste repositório é a cópia do código da página. Ao mudar a página, atualizar os dois:
  publicar o artefacto e fazer commit aqui (ramo novo + pull request).
- **Guia para a Filipa:** `guia-filipa.html` (A4 horizontal, já enviado à família em PDF).

## Como a página funciona

- Uma página HTML com CSS e JS inline. Usa as capacidades `db` e `user` do artefacto.
- Coleções: `evento/info` e `familias/*` (só a Bianca escreve), `itens/*`, `pessoas/*`, `despesas/*` (contribuidores escrevem).
- Categorias de itens: ementa, sobremesas, bebidas, pijamas, presentes, jogos, filmes, casa, extras.
- Cada item: `cat`, `txt`, `fam`, `qtd`, `nota`, `por` (id do utilizador), `ok` (confirmado pela Bianca), `t`.
- Secções: quadro de categorias, tamanhos dos pijamas (com total a comprar), contas (divide por famílias), gestão (só a dona).
- Cada pessoa só edita o que pôs; a Bianca edita tudo.

## Regras

- Manter a página simples. Nada de contas novas, logins ou serviços externos.
- Não pôr dados pessoais (moradas, telefones) neste repositório.
- Antes de mudar a estrutura dos dados, perguntar à Bianca: a família já está a usar a página.
