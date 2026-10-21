const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
  {
    enunciado:
      "ESCREVA SEU ENUNCIADO AQUI",
    alternativas: [
      {
        texto: "ESCREVA A ALTERNATIVA A AQUI",
        afirmacoes: ""
      },
            {
        texto: "ESCREVA  A ALTERNATIVA B AQUI",
        afirmacoes: ""
      }
      
    ],
  },

   {
    enunciado:
      "ESCREVA SEU ENUNCIADO AQUI",
    alternativas: [
      {
        texto: "ESCREVA A ALTERNATIVA A AQUI",
        afirmacoes: ""
      },
            {
        texto: "ESCREVA  A ALTERNATIVA B AQUI",
        afirmacoes: ""
      }
      
    ],
  },

   {
    enunciado:
      "ESCREVA SEU ENUNCIADO AQUI",
    alternativas: [
      {
        texto: "ESCREVA A ALTERNATIVA A AQUI",
        afirmacoes: ""
      },
            {
        texto: "ESCREVA  A ALTERNATIVA B AQUI",
        afirmacoes: ""
      }
      
    ],
  },

  {
    enunciado:
      "ESCREVA SEU ENUNCIADO AQUI",
    alternativas: [
      {
        texto: "ESCREVA A ALTERNATIVA A AQUI",
        afirmacoes: ""
      },
            {
        texto: "ESCREVA  A ALTERNATIVA B AQUI",
        afirmacoes: ""
      }
      
    ],
  },

    {
    enunciado:
      "ESCREVA SEU ENUNCIADO AQUI",
    alternativas: [
      {
        texto: "ESCREVA A ALTERNATIVA A AQUI",
        afirmacoes: ""
      },
            {
        texto: "ESCREVA  A ALTERNATIVA B AQUI",
        afirmacoes: ""
      }
      
    ],
  },

];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
  perguntaAtual = perguntas[atual];
  caixaPerguntas.textContent = perguntaAtual.enunciado;
  mostraAlternativas();
}

function mostraAlternativas() {
  for (const alternativa of perguntaAtual.alternativas) {
    const botaoAlternativas = document.createElement("button");
    botaoAlternativas.textContent = alternativa.texto;
    botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
    caixaAlternativas.appendChild(botaoAlternativas);
  }
}

function respostaSelecionada(opcaoSelecionada) {
  const afirmacoes = opcaoSelecionada.afirmacoes;
  historiaFinal += afirmacoes + " ";
  atual++;
  mostraPergunta();
}

mostraPergunta();