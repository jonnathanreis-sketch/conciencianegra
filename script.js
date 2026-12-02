/* =====================================================
   SCRIPT.JS
   SITE: CONSCIÊNCIA NEGRA
===================================================== */


/* =====================================================
   MENU — FECHAR AO CLICAR
===================================================== */

const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        menuLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


/* =====================================================
   ANIMAÇÃO AO APARECER NA TELA
===================================================== */

const elementos = document.querySelectorAll(
    ".section-title, .enedina-content, .timeline-item, .card, .quiz-box"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


elementos.forEach(elemento => {

    elemento.classList.add("hidden");

    observer.observe(elemento);

});


/* =====================================================
   MENU ATIVO CONFORME A SEÇÃO
===================================================== */

const secoes = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {

    let posicaoAtual = window.scrollY + 150;

    secoes.forEach(secao => {

        const inicio = secao.offsetTop;
        const altura = secao.offsetHeight;
        const id = secao.getAttribute("id");

        if (
            posicaoAtual >= inicio &&
            posicaoAtual < inicio + altura
        ) {

            menuLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === `#${id}`) {
                    link.classList.add("active");
                }

            });

        }

    });

});


/* =====================================================
   QUIZ
===================================================== */

const startQuiz = document.getElementById("startQuiz");
const quizBox = document.querySelector(".quiz-box");


const perguntas = [

    {
        pergunta: "Em qual cidade Enedina Alves Marques nasceu?",
        alternativas: [
            "Curitiba",
            "Londrina",
            "Maringá",
            "Foz do Iguaçu"
        ],
        resposta: 0
    },

    {
        pergunta: "Qual foi a área de formação de Enedina?",
        alternativas: [
            "Medicina",
            "Engenharia Civil",
            "Direito",
            "Arquitetura"
        ],
        resposta: 1
    },

    {
        pergunta: "Em que ano Enedina se formou em Engenharia?",
        alternativas: [
            "1935",
            "1940",
            "1945",
            "1950"
        ],
        resposta: 2
    },

    {
        pergunta: "Em qual estado Enedina fez sua formação?",
        alternativas: [
            "São Paulo",
            "Santa Catarina",
            "Paraná",
            "Rio de Janeiro"
        ],
        resposta: 2
    },

    {
        pergunta: "Qual destas obras está relacionada à trajetória profissional de Enedina?",
        alternativas: [
            "Usina Capivari-Cachoeira",
            "Cristo Redentor",
            "Ponte Rio-Niterói",
            "Estádio do Maracanã"
        ],
        resposta: 0
    },

    {
        pergunta: "Qual é um dos principais objetivos da Consciência Negra?",
        alternativas: [
            "Esquecer a história do Brasil",
            "Valorizar a história e combater o racismo",
            "Celebrar somente uma cultura",
            "Dividir as pessoas"
        ],
        resposta: 1
    }

];


let perguntaAtual = 0;
let pontuacao = 0;


/* =====================================================
   INICIAR QUIZ
===================================================== */

if (startQuiz) {

    startQuiz.addEventListener("click", () => {

        perguntaAtual = 0;
        pontuacao = 0;

        mostrarPergunta();

    });

}


/* =====================================================
   MOSTRAR PERGUNTA
===================================================== */

function mostrarPergunta() {

    const pergunta = perguntas[perguntaAtual];

    quizBox.innerHTML = `

        <div class="quiz-progress">
            Pergunta ${perguntaAtual + 1} de ${perguntas.length}
        </div>

        <h3>
            ${pergunta.pergunta}
        </h3>

        <div class="alternativas">

            ${pergunta.alternativas
                .map((alternativa, indice) => `
                    
                    <button
                        class="alternativa"
                        onclick="responder(${indice})"
                    >
                        ${alternativa}
                    </button>

                `)
                .join("")}

        </div>

    `;

}


/* =====================================================
   RESPONDER
===================================================== */

function responder(indice) {

    const pergunta = perguntas[perguntaAtual];

    const botoes =
        document.querySelectorAll(".alternativa");

    botoes.forEach(botao => {

        botao.disabled = true;

    });


    if (indice === pergunta.resposta) {

        pontuacao++;

        botoes[indice].classList.add("correta");

    } else {

        botoes[indice].classList.add("errada");

        botoes[pergunta.resposta].classList.add("correta");

    }


    setTimeout(() => {

        perguntaAtual++;

        if (perguntaAtual < perguntas.length) {

            mostrarPergunta();

        } else {

            mostrarResultado();

        }

    }, 1000);

}


/* =====================================================
   RESULTADO
===================================================== */

function mostrarResultado() {

    let mensagem;

    const porcentagem =
        (pontuacao / perguntas.length) * 100;


    if (porcentagem === 100) {

        mensagem =
            "🏆 Excelente! Você conhece muito bem a história de Enedina e a importância da Consciência Negra!";

    } else if (porcentagem >= 70) {

        mensagem =
            "👏 Muito bem! Você demonstrou que conhece bastante sobre o tema.";

    } else if (porcentagem >= 50) {

        mensagem =
            "👍 Bom trabalho! Que tal conhecer um pouco mais sobre a história de Enedina?";

    } else {

        mensagem =
            "📚 Continue aprendendo! Conhecer a história é uma forma de valorizar e respeitar.";

    }


    quizBox.innerHTML = `

        <div class="resultado">

            <span class="resultado-icone">🎓</span>

            <h3>
                Quiz concluído!
            </h3>

            <p class="pontuacao">
                Você acertou
                <strong>${pontuacao}</strong>
                de
                <strong>${perguntas.length}</strong>
                perguntas.
            </p>

            <p>
                ${mensagem}
            </p>

            <button
                class="btn"
                onclick="reiniciarQuiz()"
            >
                Fazer novamente
            </button>

        </div>

    `;

}


/* =====================================================
   REINICIAR QUIZ
===================================================== */

function reiniciarQuiz() {

    perguntaAtual = 0;
    pontuacao = 0;

    mostrarPergunta();

}


/* =====================================================
   EFEITO NO CABEÇALHO
===================================================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});