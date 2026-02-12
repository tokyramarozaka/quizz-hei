
const quizData = [
    {
        question: "Que signifie CSS ?",
        options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style System", "Control Style Sheet"],
        correct: 1
    },
    {
        question: "Quelle propriété permet de changer la couleur de fond ?",
        options: ["color", "bg-color", "background-color", "fill"],
        correct: 2
    },
    {
        question: "Quelle unité est relative à la taille de la police racine ?",
        options: ["px", "em", "vh", "rem"],
        correct: 3
    }
];

let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCount = document.getElementById('question-count');
const progressBar = document.getElementById('progress');
const quizContent = document.getElementById('quiz-content');
const resultContainer = document.getElementById('result-container');

function loadQuestion() {
    const currentData = quizData[currentQuestion];
    questionText.innerText = currentData.question;
    questionCount.innerText = `Question ${currentQuestion + 1}/${quizData.length}`;
    progressBar.style.width = `${((currentQuestion) / quizData.length) * 100}%`;

    optionsContainer.innerHTML = '';
    currentData.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.onclick = () => checkAnswer(index, button);
        optionsContainer.appendChild(button);
    });
}

function checkAnswer(selectedIndex, clickedBtn) {
    const correctIndex = quizData[currentQuestion].correct;
    const allButtons = optionsContainer.querySelectorAll('.option-btn');

    allButtons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        clickedBtn.classList.add('correct');
        score++;
    } else {
        clickedBtn.classList.add('wrong');
        allButtons[correctIndex].classList.add('correct');
    }

    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1200);
}

function showResults() {
    quizContent.style.display = 'none';
    resultContainer.style.display = 'block';
    progressBar.style.width = '100%';
    document.getElementById('score-display').innerText = `${score}/${quizData.length}`;
}

// Initialisation
loadQuestion();
