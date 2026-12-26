// Erro do Dia MathLab: lógica do piloto de 14 dias e interface.
// Sem servidor, sem API, sem coleta. Progresso só no aparelho.
(function (global) {
  "use strict";

  var DESAFIOS =
    typeof module !== "undefined" && module.exports
      ? require("./desafios.js").DESAFIOS
      : global.DESAFIOS;

  var INICIO = "2027-01-04";
  var FIM = "2027-01-17";
  var ENDERECO = "desafio.mathlabeducação.com.br";

  function diasEntre(deISO, ateISO) {
    var de = Date.parse(deISO + "T00:00:00Z");
    var ate = Date.parse(ateISO + "T00:00:00Z");
    return Math.round((ate - de) / 86400000);
  }

  function dataEmSaoPaulo(agora) {
    // en-CA entrega AAAA-MM-DD. O fuso manda, não o relógio do aparelho.
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Sao_Paulo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(agora || new Date());
  }

  function estadoPiloto(hojeISO) {
    if (hojeISO < INICIO) {
      return {
        fase: "antes",
        diasParaEstreia: diasEntre(hojeISO, INICIO),
        liberados: 0,
        indiceDoDia: null,
      };
    }
    if (hojeISO > FIM) {
      return { fase: "depois", diasParaEstreia: 0, liberados: 14, indiceDoDia: null };
    }
    var indice = diasEntre(INICIO, hojeISO);
    return {
      fase: "durante",
      diasParaEstreia: 0,
      liberados: indice + 1,
      indiceDoDia: indice,
    };
  }

  function criarRodada(desafio) {
    return {
      desafio: desafio,
      tentativas: [],
      escolhidas: [],
      pistaVisivel: false,
      encerrada: false,
      venceu: false,
    };
  }

  function responder(rodada, indiceOpcao) {
    if (rodada.encerrada) return rodada;
    if (indiceOpcao < 0 || indiceOpcao >= rodada.desafio.opcoes.length) return rodada;
    if (rodada.escolhidas.indexOf(indiceOpcao) !== -1) return rodada;

    var acertou = rodada.desafio.opcoes[indiceOpcao].correta;
    var tentativas = rodada.tentativas.concat(acertou);
    var encerrada = acertou || tentativas.length >= 2;
    return {
      desafio: rodada.desafio,
      tentativas: tentativas,
      escolhidas: rodada.escolhidas.concat(indiceOpcao),
      pistaVisivel: !acertou && !encerrada ? true : rodada.pistaVisivel,
      encerrada: encerrada,
      venceu: acertou,
    };
  }

  function textoCompartilhar(desafio, tentativas) {
    var numero = String(desafio.id).padStart(3, "0");
    var quadradinhos = tentativas
      .map(function (acertou) {
        return acertou ? "🟩" : "🟥";
      })
      .join("");
    var venceu = tentativas[tentativas.length - 1] === true;
    var frase = venceu
      ? "Acertei na " + tentativas.length + "ª. E você?"
      : "Hoje o erro me pegou. E você?";
    return (
      "Erro do Dia MathLab #" + numero + "\n" + quadradinhos + "\n" + frase + "\n" + ENDERECO
    );
  }

  var api = {
    INICIO: INICIO,
    FIM: FIM,
    dataEmSaoPaulo: dataEmSaoPaulo,
    estadoPiloto: estadoPiloto,
    criarRodada: criarRodada,
    responder: responder,
    textoCompartilhar: textoCompartilhar,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  global.ErroDoDia = api;

  // Daqui para baixo é só navegador.
  if (typeof document === "undefined") return;

  var CHAVE_PROGRESSO = "erro-do-dia-mathlab-progresso-v1";

  function lerProgresso() {
    try {
      return JSON.parse(localStorage.getItem(CHAVE_PROGRESSO)) || { dias: {} };
    } catch (e) {
      return { dias: {} };
    }
  }

  function salvarProgresso(progresso) {
    try {
      localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify(progresso));
    } catch (e) {
      // Sem armazenamento, o jogo continua. Nada é enviado para lugar nenhum.
    }
  }

  function sequenciaAtual(progresso) {
    var datas = Object.keys(progresso.dias)
      .map(function (id) {
        return progresso.dias[id].data;
      })
      .filter(Boolean)
      .sort();
    if (!datas.length) return 0;
    var sequencia = 1;
    for (var i = datas.length - 1; i > 0; i--) {
      if (diasEntre(datas[i - 1], datas[i]) === 1) sequencia++;
      else if (datas[i - 1] !== datas[i]) break;
    }
    return sequencia;
  }

  function el(tag, classe, texto) {
    var node = document.createElement(tag);
    if (classe) node.className = classe;
    if (texto != null) node.textContent = texto;
    return node;
  }

  function iniciar() {
    var raiz = document.getElementById("app");
    var parametros = new URLSearchParams(location.search);
    var homologacao = parametros.get("homologacao") === "1";
    var hoje = dataEmSaoPaulo(new Date());
    var estado = estadoPiloto(hoje);
    var progresso = lerProgresso();

    var liberados = homologacao ? 14 : estado.liberados;
    var indiceAtual =
      estado.fase === "durante" && !homologacao
        ? estado.indiceDoDia
        : estado.fase === "depois"
          ? 13
          : 0;
    var rodada = null;

    function cabecalho() {
      var topo = el("header", "topo");
      topo.appendChild(el("p", "selo", homologacao ? "Modo homologação" : "Piloto de 14 dias"));
      topo.appendChild(el("h1", null, "Erro do Dia MathLab"));
      topo.appendChild(
        el("p", "subtitulo", "O erro que todo mundo comete, corrigido com prova. Sem decoreba."),
      );
      var jogados = Object.keys(progresso.dias).length;
      if (jogados > 0) {
        topo.appendChild(
          el(
            "p",
            "progresso",
            "Você já jogou " +
              jogados +
              (jogados === 1 ? " dia" : " dias") +
              ". Sequência: " +
              sequenciaAtual(progresso) +
              ".",
          ),
        );
      }
      return topo;
    }

    function seletor() {
      var caixa = el("nav", "seletor");
      caixa.setAttribute("aria-label", "Escolher o desafio");
      [1, 2].forEach(function (semana) {
        var grupo = el("div", "semana");
        grupo.appendChild(el("h2", "semana-titulo", "Semana " + semana));
        var botoes = el("div", "dias");
        DESAFIOS.forEach(function (desafio, indice) {
          if (desafio.semana !== semana) return;
          var liberado = indice < liberados;
          var botao = el(
            "button",
            "dia" + (indice === indiceAtual ? " dia-atual" : ""),
            "#" + String(desafio.id).padStart(3, "0") + " " + desafio.dia.split(" ")[0],
          );
          botao.type = "button";
          botao.disabled = !liberado;
          if (!liberado) botao.setAttribute("aria-label", "Desafio ainda não liberado");
          if (progresso.dias[desafio.id]) botao.classList.add("dia-jogado");
          botao.addEventListener("click", function () {
            indiceAtual = indice;
            desenhar();
          });
          botoes.appendChild(botao);
        });
        grupo.appendChild(botoes);
        caixa.appendChild(grupo);
      });
      return caixa;
    }

    function telaEstreia() {
      var cartao = el("section", "cartao estreia");
      cartao.appendChild(el("h2", null, "Estreia em 04/01/2027"));
      var dias = estado.diasParaEstreia;
      cartao.appendChild(
        el(
          "p",
          "contagem",
          dias === 1 ? "Falta 1 dia." : "Faltam " + dias + " dias.",
        ),
      );
      cartao.appendChild(
        el(
          "p",
          null,
          "Serão 14 dias de desafio: um erro por dia, duas tentativas, pista, prova visual e regra de bolso. Segunda a sexta no ritmo dos vídeos, fim de semana em família.",
        ),
      );
      cartao.appendChild(el("p", null, "Guarda o endereço e volta na estreia: " + ENDERECO));
      return cartao;
    }

    function telaJogo() {
      var desafio = DESAFIOS[indiceAtual];
      rodada = criarRodada(desafio);

      var cartao = el("section", "cartao");
      var rotulo =
        "#" +
        String(desafio.id).padStart(3, "0") +
        " · " +
        desafio.dia +
        " · " +
        desafio.tema;
      cartao.appendChild(el("p", "rotulo", rotulo));
      cartao.appendChild(el("p", "erro", desafio.erro));
      cartao.appendChild(el("h2", "pergunta", "Onde está o erro?"));
      cartao.appendChild(el("p", "tentativas-info", "Você tem 2 tentativas. Sem cronômetro."));

      var retorno = el("div", "retorno");
      retorno.setAttribute("aria-live", "polite");

      var opcoesCaixa = el("div", "opcoes");
      var botoes = desafio.opcoes.map(function (opcao, indice) {
        var botao = el("button", "opcao", opcao.texto);
        botao.type = "button";
        botao.addEventListener("click", function () {
          rodada = responder(rodada, indice);
          atualizar();
        });
        opcoesCaixa.appendChild(botao);
        return botao;
      });
      cartao.appendChild(opcoesCaixa);
      cartao.appendChild(retorno);

      function atualizar() {
        botoes.forEach(function (botao, indice) {
          var escolhida = rodada.escolhidas.indexOf(indice) !== -1;
          var correta = desafio.opcoes[indice].correta;
          botao.disabled = escolhida || rodada.encerrada;
          botao.classList.toggle("opcao-certa", rodada.encerrada && correta);
          botao.classList.toggle("opcao-errada", escolhida && !correta);
          if (rodada.encerrada && correta && !botao.dataset.marcada) {
            botao.dataset.marcada = "1";
            botao.textContent = "✓ " + desafio.opcoes[indice].texto;
          }
          if (escolhida && !correta && !botao.dataset.marcada) {
            botao.dataset.marcada = "1";
            botao.textContent = "✗ " + desafio.opcoes[indice].texto;
          }
        });

        retorno.textContent = "";

        if (!rodada.encerrada && rodada.pistaVisivel) {
          retorno.appendChild(el("p", "aviso", "Ainda não. Vai uma pista, sem entregar o jogo:"));
          var pista = el("div", "pista");
          pista.appendChild(el("p", null, desafio.pista));
          var diagrama = el("pre", "diagrama", desafio.diagrama);
          diagrama.setAttribute("aria-hidden", "true");
          pista.appendChild(diagrama);
          retorno.appendChild(pista);
        }

        if (rodada.encerrada) {
          retorno.appendChild(
            el(
              "p",
              "aviso",
              rodada.venceu
                ? "Isso. Você achou o erro na " + rodada.tentativas.length + "ª tentativa."
                : "Hoje o erro pegou. A prova mostra o caminho:",
            ),
          );
          var prova = el("div", "prova");
          prova.appendChild(el("h3", null, "Prova"));
          prova.appendChild(el("p", null, desafio.prova));
          prova.appendChild(el("p", "regra", "Regra de bolso: " + desafio.regra));
          retorno.appendChild(prova);

          progresso.dias[desafio.id] = {
            venceu: rodada.venceu,
            tentativas: rodada.tentativas.length,
            data: hoje,
          };
          salvarProgresso(progresso);

          var compartilhar = el("div", "compartilhar");
          compartilhar.appendChild(el("h3", null, "Compartilhar sem spoiler"));
          var texto = el("textarea", "texto-compartilhar");
          texto.readOnly = true;
          texto.rows = 4;
          texto.value = textoCompartilhar(desafio, rodada.tentativas);
          texto.setAttribute("aria-label", "Texto para compartilhar o resultado");
          compartilhar.appendChild(texto);

          var acoes = el("div", "acoes");
          var copiar = el("button", "botao-principal", "Copiar resultado");
          copiar.type = "button";
          copiar.addEventListener("click", function () {
            function confirmar() {
              copiar.textContent = "Copiado ✓";
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(texto.value).then(confirmar, function () {
                texto.select();
              });
            } else {
              texto.select();
              document.execCommand("copy");
              confirmar();
            }
          });
          var deNovo = el("button", "botao-secundario", "Jogar de novo");
          deNovo.type = "button";
          deNovo.addEventListener("click", desenhar);
          acoes.appendChild(copiar);
          acoes.appendChild(deNovo);
          compartilhar.appendChild(acoes);
          retorno.appendChild(compartilhar);
        }
      }

      return cartao;
    }

    function rodape() {
      var pe = el("footer", "rodape");
      pe.appendChild(
        el(
          "p",
          null,
          "Seu progresso fica só neste aparelho. Nada é coletado, nada sai do celular. MathLab, matemática sem decoreba, com prova visual.",
        ),
      );
      return pe;
    }

    function desenhar() {
      raiz.textContent = "";
      raiz.appendChild(cabecalho());
      if (estado.fase === "antes" && !homologacao) {
        raiz.appendChild(telaEstreia());
      } else {
        if (estado.fase === "depois" && !homologacao) {
          var arquivo = el("p", "aviso-arquivo", "Piloto encerrado. Os 14 desafios ficaram liberados para rever e jogar.");
          raiz.appendChild(arquivo);
        }
        raiz.appendChild(seletor());
        raiz.appendChild(telaJogo());
      }
      raiz.appendChild(rodape());
    }

    desenhar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }

  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js?v=1.0.0").catch(function () {
        // Offline é bônus. Sem ele, a página continua funcionando.
      });
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
