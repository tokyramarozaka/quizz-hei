// Tableau contenant les questions
const questions = [
    {
        question: "Quel langage est utilisé pour styliser une page web ?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "Java", correct: false },
            { text: "Python", correct: false }
        ]
    },
    {
        question: "Quel mot-clé permet de déclarer une variable moderne en JS ?",
        answers: [
            { text: "var", correct: false },
            { text: "let", correct: true },
            { text: "define", correct: false },
            { text: "int", correct: false }
        ]
    },
    {
        question: "Quelle balise contient le JavaScript ?",
        answers: [
            { text: "<js>", correct: false },
            { text: "<javascript>", correct: false },
            { text: "<script>", correct: true },
            { text: "<code>", correct: false }
        ]
    },
    {
        question: "Que signifie DOM ?",
        answers: [
            { text: "Document Object Model", correct: true },
            { text: "Data Object Model", correct: false },
            { text: "Digital Ordinator Machine", correct: false },
            { text: "None", correct: false }
        ]
    },
    {
        question: "Quelle méthode sélectionne un élément par ID ?",
        answers: [
            { text: "querySelector()", correct: false },
            { text: "getElementById()", correct: true },
            { text: "getById()", correct: false },
            { text: "selectId()", correct: false }
        ]
    }
];

// Sélection des éléments HTML
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const scoreElement = document.getElementById("score");

// Variables de jeu
let currentQuestionIndex = 0;
let score = 0;

// Fonction pour afficher une question
function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.addEventListener("click", selectAnswer);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        answersElement.appendChild(button);
    });
}

// Fonction pour réinitialiser les réponses
function resetState() {
    nextBtn.style.display = "none";
    answersElement.innerHTML = "";
}

// Fonction quand on clique sur une réponse
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("wrong");
    }

    Array.from(answersElement.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextBtn.style.display = "block";
}

// Bouton question suivante
nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
});

// Affichage score final
function showScore() {
    resetState();
    questionElement.innerText = "Quiz terminé !";
    scoreElement.innerText = "Score : " + score + " / " + questions.length;
    nextBtn.style.display = "none";
}

// Lancer le quiz
showQuestion();