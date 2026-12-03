# Ligar o site à folha do Google (uma vez só, cerca de 15 min)

O site está no GitHub Pages. Os dados (o que cada família traz, os tamanhos, as contas) ficam numa folha do Google da Bianca.
Ninguém da família precisa de conta: abrem o link, veem e alteram.

## 1. Criar a folha
1. Abre https://sheets.new (com a tua conta Google).
2. Dá-lhe um nome, por exemplo **Natal em família 2026**.

## 2. Colar o código
1. Na folha: menu **Extensões → Apps Script**.
2. Apaga o que lá estiver e cola todo o conteúdo do ficheiro [`google/Codigo.gs`](google/Codigo.gs).
3. Na linha `const SENHA_GESTAO = 'muda-esta-palavra';` troca `muda-esta-palavra` por uma palavra-passe só tua (é a que abre a Gestão no site).
4. Carrega no ícone de disquete (**Guardar**).

## 3. Preparar a folha
1. Em cima, na lista de funções, escolhe **preparar** e carrega em **Executar**.
2. O Google pede autorização: **Rever autorizações** → escolhe a tua conta → **Avançadas** → **Aceder a … (não seguro)** → **Permitir**.
   (Aparece "não seguro" só porque o código é teu e não foi verificado pela Google.)
3. Volta à folha: tem agora os separadores `evento`, `familias`, `itens`, `pessoas` e `despesas`.

## 4. Publicar como aplicação Web
1. No Apps Script: **Implementar → Nova implementação**.
2. Na roda dentada escolhe **Aplicação Web**.
3. **Executar como:** Eu. **Quem tem acesso:** Qualquer pessoa.
4. **Implementar** e copia o **URL da aplicação Web** (acaba em `/exec`).

## 5. Ligar o site
Manda o URL ao Claude Code ("Liga o site a este endereço: …"), ou faz tu no GitHub:
abre o ficheiro `config.js`, carrega no lápis e cola o endereço entre as aspas:

```js
window.NATAL_API = 'https://script.google.com/macros/s/…/exec';
```

Guarda (**Commit changes**). Em 1 ou 2 minutos o site fica ligado.

## Depois
- **Link para a família:** https://al2024143763.github.io/Natal_em_Fam-lia_2026/
- **Gestão:** no fundo da página, botão **Gestão**, e escreves a tua palavra-passe.
- **Se mudares o `Codigo.gs`:** Implementar → Gerir implementações → lápis → Versão: **Nova versão** → Implementar. O URL fica igual.
- A folha é só tua. Podes ver e corrigir tudo lá, mas não mudes a primeira linha (os títulos das colunas).
