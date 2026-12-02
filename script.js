const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
  {
    enunciado:
       "O que mais chama sua atenção em um carro esportivo?",

    alternativas: 
      {
        texto: "A) Potência, aceleração e desempenho.",

        afirmacoes: "Você é apaixonado por potência e desempenho, valorizando carros que oferecem aceleração forte, velocidade e emoção ao dirigir."
      }
            {
        texto: "B) Visual, estilo e presença do carro.",

        afirmacoes: "Você valoriza o visual e a identidade dos carros, apreciando designs marcantes, personalização e um estilo que chama a atenção.",
      }
    
    }
 

   
    enunciado:
      "2. Qual experiência ao volante você prefere?",

   
      {
        texto: "A — Alta velocidade e aceleração em linha reta"

        afirmacoes: "Você gosta da sensação de velocidade e aceleração, buscando experiências que destacam a força e o desempenho do veículo."
      },
            {
        texto: "B — Controle, curvas e derrapagens controladas:",
        afirmacoes: "Você aprecia a técnica de condução, valorizando o controle do veículo, a precisão nas curvas e a habilidade ao volante."
      }
      
    ],
  },

   {
    enunciado:
      "3. Que tipo de preparação você faria no seu carro?"

    alternativas: ["Alternativa A", "Alternativa B"],
      {
        texto: "- A — Motor, potência e desempenho:",
        afirmacoes: "Você investiria em melhorias mecânicas para aumentar a potência, otimizar o motor e alcançar um desempenho superior."
      },
            {
        texto: "B — Suspensão, pneus, diferencial e controle:",
        afirmacoes: "Você priorizaria melhorias na dinâmica do veículo, buscando equilíbrio, estabilidade e controle para uma condução esportiva e prática de drift em ambiente apropriado."
      }

  }

  {
    enunciado:
      "ESCREVA SEU ENUNCIADO AQUI",
    alternativas: ["Alternativa A", "Alternativa B"],
      {
        texto: "ESCREVA A ALTERNATIVA A AQUI",
        afirmacoes: ""
      },
            {
        texto: "ESCREVA  A ALTERNATIVA B AQUI",
        afirmacoes: ""
      }
      
    ]
  }

    {
    enunciado:
      "ESCREVA SEU ENUNCIADO AQUI",
    alternativas: ["Alternativa A", "Alternativa B"],
      {
        texto: "ESCREVA A ALTERNATIVA A AQUI",
        afirmacoes: ""
      },
            {
        texto: "ESCREVA  A ALTERNATIVA B AQUI",
        afirmacoes: ""
      }
      
    ]
  }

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