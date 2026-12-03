# Natal em Família 2026: contexto para o Claude

Site simples para 4 famílias organizarem o Natal em casa da Bianca: cada família consulta e acrescenta informação.
Responder sempre em português de Portugal, de forma curta e direta.

## Onde está tudo

- **Site (a família usa este):** https://al2024143763.github.io/Natal_em_Fam-lia_2026/ (GitHub Pages, ramo `main`, repositório público).
- **Dados:** numa folha do Google da Bianca, através de uma aplicação Web do Apps Script (`google/Codigo.gs`).
  O endereço da aplicação está em `config.js`. Para ler os dados: `curl -sL "$(endereço)"` devolve tudo em JSON.
- **Instalação da folha:** `INSTALAR.md`.
- **Guia para a Filipa:** `guia-filipa.html` (A4 horizontal, já enviado à família em PDF).
- A versão antiga no Claude (artefacto `b1ba75cb-09f8-428d-9c6b-0b05ae2e30b5`) deixou de ser usada: nem todos têm conta Claude.

## Como o site funciona

- `index.html` com CSS e JS inline; lê `config.js`. Sem contas: cada aparelho tem um id aleatório (`natal-id` no localStorage) guardado em `por`.
- API (`google/Codigo.gs`): GET devolve `{evento, familias, itens, pessoas, despesas}`; POST `{a, col, id, data, por, senha}` com `a` = `add`, `upd`, `del`, `evento` ou `senha`; responde `{ok, estado}` ou `{ok:false, erro}`.
- Separadores da folha = coleções. `evento` e `familias` só com a palavra-passe da Gestão (`SENHA_GESTAO` no Apps Script, nunca neste repositório).
- Categorias de itens: ementa, sobremesas, bebidas, pijamas, presentes, jogos, filmes, casa, extras.
- Cada item: `id`, `cat`, `txt`, `fam`, `qtd`, `nota`, `quem` (nome escrito pela pessoa), `por`, `ok` (confirmado pela Bianca), `t`.
- O site atualiza sozinho a cada 20 segundos.
- Cada pessoa só edita o que pôs; com a palavra-passe edita-se tudo.
- Ao mudar `Codigo.gs`, a Bianca tem de colar de novo e fazer Implementar → Gerir implementações → Nova versão.

## Regras

- Manter a página simples. Nada de contas novas, logins ou serviços externos.
- Não pôr dados pessoais (moradas, telefones) neste repositório.
- Antes de mudar a estrutura dos dados, perguntar à Bianca: a família já está a usar a página.
