// Erro do Dia MathLab: 14 fichas do piloto, aprovadas e homologadas por Alê
// em 26/12/2026. Conteúdo editorial fechado: só muda com aprovação dele.
(function (global) {
  "use strict";

  var DESAFIOS = [
    {
      id: 1,
      semana: 1,
      dia: "Segunda",
      tema: "Sinais",
      erro: "-3 - 5 = 2",
      opcoes: [
        { texto: "O sinal do resultado", correta: true },
        { texto: "O 5, ele devia ser somado", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista:
        "Pensa em dívida. Você já deve 3, depois deve mais 5. A dívida aumenta ou diminui? Na reta, sair do -3 e andar 5 para a esquerda cai onde?",
      diagrama: "← ··· ● -3 ··· 0",
      prova: "-3 - 5 = -8. Dívida de 3 com dívida de 5 vira dívida de 8.",
      regra: "Sinais iguais, soma os valores e mantém o sinal.",
      respostaOculta: "-8",
    },
    {
      id: 2,
      semana: 1,
      dia: "Terça",
      tema: "Potência",
      erro: "-2² = 4, porque menos com menos dá mais",
      opcoes: [
        { texto: "Sem parênteses, o sinal fica fora da potência", correta: true },
        { texto: "O expoente devia ser somado", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista:
        "Quem está elevado ao quadrado, o 2 sozinho ou o -2 inteiro? Olha onde estão os parênteses, ou onde eles não estão.",
      diagrama: "- 2² = ?     (-2)² = ?",
      prova: "-2² = -(2²) = -4. Já (-2)² = (-2) × (-2) = 4. O parêntese muda quem entra na potência.",
      regra: "Parêntese decide quem é a base.",
      respostaOculta: "-4",
    },
    {
      id: 3,
      semana: 1,
      dia: "Quarta",
      tema: "Porcentagem",
      erro: "Um preço de R$ 100 sobe 50% e depois cai 50%. Volta para R$ 100.",
      opcoes: [
        { texto: "A base da segunda conta mudou", correta: true },
        { texto: "A queda devia ser calculada sobre o preço antigo", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista:
        "Desenha a barra. Primeiro ela cresce metade. Depois, metade de quê está sendo tirada, da barra antiga ou da barra nova e maior?",
      diagrama: "R$ 100 → barra maior → metade da barra maior?",
      prova: "R$ 100 sobe 50% e vira R$ 150. Cair 50% de R$ 150 tira R$ 75 e para em R$ 75, não volta para R$ 100.",
      regra: "Porcentagem sempre pergunta: por cento de quê?",
      respostaOculta: "75",
    },
    {
      id: 4,
      semana: 1,
      dia: "Quinta",
      tema: "Porcentagem de porcentagem",
      erro: "10% de 10% é 20%, é só somar.",
      opcoes: [
        { texto: "Porcentagem de porcentagem multiplica, não soma", correta: true },
        { texto: "O erro está no sinal", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista:
        "Troca por fração. 10% é um décimo. Um décimo de um décimo é uma parte de quantas?",
      diagrama: "1/10 de 1/10 = ?",
      prova: "10% de 10% = 1/10 × 1/10 = 1/100 = 1%.",
      regra: "O \"de\" em porcentagem é multiplicação disfarçada.",
      respostaOculta: "1%",
    },
    {
      id: 5,
      semana: 1,
      dia: "Sexta",
      tema: "Frações",
      erro: "1/2 + 1/3 = 2/5, soma em cima e soma embaixo.",
      opcoes: [
        { texto: "Pedaços de tamanhos diferentes não somam assim", correta: true },
        { texto: "O erro está só no numerador", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista:
        "Metade de uma pizza com um terço da mesma pizza passa de meia pizza ou fica abaixo dela? O resultado 2/5 é menor que 1/2, e isso já denuncia o erro.",
      diagrama: "metade + um terço: passa de meia pizza?",
      prova: "Igualando os pedaços em sextos, 1/2 + 1/3 = 3/6 + 2/6 = 5/6.",
      regra: "Denominador é o tamanho do pedaço. Só soma pedaço do mesmo tamanho.",
      respostaOculta: "5/6",
    },
    {
      id: 6,
      semana: 1,
      dia: "Sábado em família",
      tema: "Área e perímetro",
      erro: "Um tapete de 2 m por 3 m tem área de 5 m², é só somar os lados.",
      opcoes: [
        { texto: "Somar lados mede a volta, não a superfície", correta: true },
        { texto: "O erro está na unidade", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista:
        "Imagina quadradinhos de 1 m por 1 m cobrindo o tapete. Quantas fileiras cabem e quantos quadradinhos em cada fileira?",
      diagrama: "□ □ □\n□ □ □",
      prova: "São 2 fileiras de 3 quadradinhos, área de 2 × 3 = 6 m². Somar os lados dá o perímetro, 2 + 3 + 2 + 3 = 10 m.",
      regra: "Área cobre, perímetro contorna.",
      respostaOculta: "6 m²",
    },
    {
      id: 7,
      semana: 1,
      dia: "Domingo em família",
      tema: "Ordem das operações",
      erro: "2 + 3 × 4 = 20, resolve da esquerda para a direita.",
      opcoes: [
        { texto: "Multiplicação vem antes da soma", correta: true },
        { texto: "O erro está no resultado da multiplicação", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista:
        "Pensa em compra: 2 reais soltos mais 3 pacotes de 4 reais. Quanto dinheiro tem aí de verdade?",
      diagrama: "2 + [4] [4] [4]",
      prova: "2 + 3 × 4 = 2 + 12 = 14. Quem faz (2 + 3) × 4 = 20 mudou a conta colocando parênteses que não existiam.",
      regra: "Primeiro multiplica e divide, depois soma e subtrai, salvo parênteses.",
      respostaOculta: "14",
    },
    {
      id: 8,
      semana: 2,
      dia: "Segunda",
      tema: "Equação",
      erro: "x + 5 = 12, então x = 17",
      opcoes: [
        { texto: "Para desfazer a soma, subtrai 5 dos dois lados", correta: true },
        { texto: "O erro está no sinal do 12", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista:
        "Pensa numa balança equilibrada. Somaram 5 ao x. Como desfaz isso sem desequilibrar os dois lados?",
      diagrama: "⚖  x + 5  =  12",
      prova: "x = 12 - 5 = 7. Conferindo: 7 + 5 = 12.",
      regra: "O que foi somado se desfaz subtraindo dos dois lados.",
      respostaOculta: "x = 7",
    },
    {
      id: 9,
      semana: 2,
      dia: "Terça",
      tema: "Raiz",
      erro: "√(9 + 16) = 3 + 4 = 7",
      opcoes: [
        { texto: "A raiz não se reparte sobre a soma", correta: true },
        { texto: "O erro está em 3 + 4", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista:
        "Soma primeiro o que está dentro da raiz. Depois pergunta: qual número, elevado ao quadrado, dá esse total?",
      diagrama: "√(9 + 16) = √ ?",
      prova: "√(9 + 16) = √25 = 5, porque 5² = 25.",
      regra: "Raiz não se reparte sobre a soma.",
      respostaOculta: "√25",
    },
    {
      id: 10,
      semana: 2,
      dia: "Quarta",
      tema: "Ângulos do triângulo",
      erro: "Um triângulo com ângulos de 50°, 60° e 80° fecha certinho.",
      opcoes: [
        { texto: "A soma passa de 180°", correta: true },
        { texto: "O erro está no ângulo de 50°", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista: "Soma os três ângulos e compara com meia volta, que vale 180°.",
      diagrama: "△  50° + 60° + 80° = ?",
      prova: "50° + 60° + 80° = 190°. Para fechar, o terceiro ângulo devia ser 180° - 50° - 60° = 70°.",
      regra: "Os três ângulos internos somam 180°.",
      respostaOculta: "70°",
    },
    {
      id: 11,
      semana: 2,
      dia: "Quinta",
      tema: "Regra de três inversa",
      erro: "4 pintores fazem o serviço em 6 dias. Com 8 pintores, leva 12 dias.",
      opcoes: [
        { texto: "Mais gente trabalhando, menos tempo", correta: true },
        { texto: "O erro está no número de pintores", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista: "Dobrar a equipe faz o serviço durar o dobro ou a metade do tempo?",
      diagrama: "4 pintores → 6 dias\n8 pintores → ? dias",
      prova: "O trabalho total é 4 × 6 = 24 dias de um pintor. Com 8 pintores, 24 ÷ 8 = 3 dias.",
      regra: "Antes da conta, pergunta se as grandezas crescem juntas ou ao contrário.",
      respostaOculta: "3 dias",
    },
    {
      id: 12,
      semana: 2,
      dia: "Sexta",
      tema: "Quadrado da soma",
      erro: "(4 + 3)² = 16 + 9 = 25",
      opcoes: [
        { texto: "Faltaram os dois retângulos do meio", correta: true },
        { texto: "O erro está em 4²", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista:
        "Desenha um quadrado de lado 7 repartido em 4 e 3. Quantas peças aparecem dentro dele?",
      diagrama: "┌────┬───┐\n│ 16 │ ? │\n├────┼───┤\n│ ?  │ 9 │\n└────┴───┘",
      prova: "(4 + 3)² = 7² = 49. As peças somam 16 + 12 + 12 + 9 = 49. O erro apagou os dois retângulos de 12.",
      regra: "Quadrado da soma tem o termo do meio.",
      respostaOculta: "49",
    },
    {
      id: 13,
      semana: 2,
      dia: "Sábado em família",
      tema: "Probabilidade",
      erro: "A moeda deu cara três vezes. Agora a coroa está garantida.",
      opcoes: [
        { texto: "A moeda não tem memória", correta: true },
        { texto: "O erro está em contar as três caras", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista:
        "A moeda sabe o que aconteceu nos lançamentos anteriores? Quantos lados ela tem neste lançamento?",
      diagrama: "cara, cara, cara → próximo: ?",
      prova: "Cada lançamento continua metade cara e metade coroa, não importa o que veio antes.",
      regra: "Sorteio novo, chance nova.",
      respostaOculta: "metade cara",
    },
    {
      id: 14,
      semana: 2,
      dia: "Domingo em família",
      tema: "Juros sobre juros",
      erro: "R$ 100 a 10% ao mês por 2 meses vira R$ 120.",
      opcoes: [
        { texto: "No segundo mês, o juro incide sobre R$ 110", correta: true },
        { texto: "O erro está na taxa de 10%", correta: false },
        { texto: "Não tem erro, está certo", correta: false },
      ],
      pista:
        "Depois do primeiro mês o valor já cresceu. É sobre qual valor que o segundo mês rende?",
      diagrama: "R$ 100 → R$ 110 → ?",
      prova: "Primeiro mês, R$ 100 vira R$ 110. Segundo mês, 110 × 1,10 = 121. Fecha em R$ 121, não R$ 120.",
      regra: "Juro composto rende sobre o montante, não sobre o começo.",
      respostaOculta: "121",
    },
  ];

  global.DESAFIOS = DESAFIOS;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { DESAFIOS: DESAFIOS };
  }
})(typeof window !== "undefined" ? window : globalThis);
