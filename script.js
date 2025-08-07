const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "O principal objetivo do desenvolvimento da IA deve ser…",
        alternativas: [
            {
                texto: "Aumentar a eficiência e a produtividade em setores como saúde e transporte, automatizando tarefas repetitivas.",   
            },
            {
                texto: "Aprimorar a criatividade e a capacidade humana, criando ferramentas que nos permitam explorar novas formas de arte, ciência e inovação.",
            }
        ]
    },
    {
        enunciado: "Para garantir que a IA beneficie toda a sociedade, a prioridade máxima deve ser…",
        alternativas: [
            {
                texto: " Estabelecer regulamentações rigorosas e padrões éticos globais que previnam o uso indevido e garantam a transparência dos algoritmos.",
            },
            {
                texto: "Focar na educação e na inclusão digital, garantindo que todas as pessoas tenham acesso e conhecimento para interagir e se beneficiar das novas tecnologias."
            }
        ]
    },
    {
        enunciado: "Qual é o maior risco a ser evitado no avanço da IA?",
        alternativas: [
            {
                texto: "A perda em larga escala de empregos devido à automação, o que poderia gerar instabilidade social e econômica.",
            },
            {
                texto: "O desenvolvimento de uma superinteligência que, se não estiver alinhada com os valores humanos, possa tomar decisões com consequências imprevisíveis.",
            }
        ]
    },
    {
        enunciado: "A melhor forma de garantir a segurança dos dados pessoais em um mundo com IA é…",
        alternativas: [
            {
                texto: "Desenvolver sistemas de IA que processem dados localmente, sem a necessidade de enviá-los para a nuvem.",
            },
            {
                texto: "Criar leis de proteção de dados mais robustas, com penalidades severas para empresas que não garantam a privacidade dos usuários.",
            }
        ]
    },
    {
        enunciado: "Para o futuro da relação entre humanos e IA, é mais importante…",
        alternativas: [
            {
                texto: " Incentivar a criação de IAs que atuem como colaboradoras, potencializando as habilidades humanas e agindo como parceiras em tarefas complexas.",
            },
            {
                texto: "Desenvolver IAs que funcionem como autônomas, capazes de tomar decisões independentes e gerenciar sistemas inteiros, liberando os humanos para outras atividades.",
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
