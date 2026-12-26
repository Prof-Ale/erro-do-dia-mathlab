# Erro do Dia MathLab

Jogo diário do MathLab: o erro que todo mundo comete, corrigido com prova
visual, sem decoreba. Piloto de 14 dias, de 04/01/2027 a 17/01/2027, em
desafio.mathlabeducação.com.br.

## Como funciona

- Um desafio por dia, escolhido pela data no fuso de São Paulo.
- Duas tentativas, sem cronômetro. Errou a primeira, vem uma pista que não
  entrega a resposta. No fim, prova e regra de bolso.
- Compartilhar sem spoiler: quadradinhos por tentativa e o endereço.
- Antes da estreia, a página mostra a contagem. Durante o piloto, libera o
  dia e os anteriores, nunca os futuros. Depois, os 14 ficam como arquivo.
- Modo homologação para o capitão conferir tudo: `?homologacao=1`.
- Progresso só no aparelho, via localStorage. Sem servidor, sem login, sem
  API, sem coleta de dados. Depois da primeira visita, abre offline.

## Estrutura

- `index.html`, `styles.css`, `app.js`: página, visual e lógica.
- `desafios.js`: as 14 fichas aprovadas. Conteúdo editorial fechado, só muda
  com aprovação do Prof. Alê.
- `sw.js`: cache offline. `manifest.webmanifest` e `icon.svg`: instalação.
- `CNAME`: subdomínio no GitHub Pages, na forma Punycode.
- `tests/`: testes da lógica e das fichas.

## Testes

```bash
node --test tests/erro-do-dia.test.mjs
```

Cobrem o mapeamento data e desafio (antes, primeiro dia, último dia,
depois), a integridade das 14 fichas, a regra das 2 tentativas e o
compartilhar sem resposta.

## Publicação

A cada versão nova, trocar o `?v=` dos assets no `index.html` e a versão do
cache no `sw.js`, para ninguém receber arquivo velho. Publicar só com
autorização do capitão, conferindo a página no celular depois do deploy.
