
// DOM Elements (Document Object Model Elements) - how the browser represents ur HTML page as a tree of object which Javascript can manipulate
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-button");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-button");
const progressBar = document.getElementById("progress-bar");
const progress = document.getElementById("progress");

// Quiz questions
const quizQuestions = [
    {
        question: "What is the average lifespan of a budgerigar (common parakeet) in captivity?",
        answers: [
            { text: "2-3 years", correct: false },
            { text: "5-10 years", correct: true },
            { text: "20-25 years", correct: false },
            { text: "1 year", correct: false },
        ],
    },
    {
        question: "Which continent are budgerigar parakeets originally native to?",
        answers: [
            { text: "South America", correct: false },
            { text: "Africa", correct: false },
            { text: "Australia", correct: true },
            { text: "Asia", correct: false },
        ],
    },
    {
        question: "What is a group of parakeets called?",
        answers: [
            { text: "A flock", correct: false },
            { text: "A pandemonium", correct: true },
            { text: "A murder", correct: false },
            { text: "A pod", correct: false },
        ],
    },
    {
        question: "Can parakeets learn to mimic human speech?",
        answers: [
            { text: "No, only parrots can", correct: false },
            { text: "Yes, they can", correct: true },
            { text: "Only females can", correct: false },
            { text: "Only if raised with other parakeets", correct: false },
        ],
    },
    {
        question: "What is the primary diet of wild parakeets?",
        answers: [
            { text: "Meat and insects only", correct: false },
            { text: "Seeds, grains, and vegetation", correct: true },
            { text: "Fish", correct: false },
            { text: "Tree bark only", correct: false },
        ],
    },
];


// QUIZ state vars
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
    console.log("Quiz Started")
    // reset vars
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = score;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();

    

}

function showQuestion() {
    //reset the state 
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];
    
    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progress.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question;

    answersContainer.innerHTML = "";
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-button");
        
        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(button);


    })
}

function selectAnswer(event) {
    // optimization check
    if (answersDisabled) return;

    answersDisabled = true;
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach(button => {
        if(button.dataset.correct === "true") {
            button.classList.add("correct"); 
        } else if (button === selectedButton) {
            button.classList.add("incorrect");
        }
    });

    if(isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() =>{
        currentQuestionIndex++;
        // check if there are more question or if the quiz is over
        if(currentQuestionIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1000)

}

function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;
    const percentage = (score / quizQuestions.length) * 100;

    if (percentage === 100) {
        resultMessage.textContent = "Perfect! You're a genius!";
    } else if (percentage >= 80) {
        resultMessage.textContent = "Great job! You know your stuff!";
    } else if (percentage >= 60) {
        resultMessage.textContent = "Good effort! Keep learning!";
    } else if (percentage >= 40) {
        resultMessage.textContent = "Not bad! Try again to improve!";
    } else {
        resultMessage.textContent = "Keep studying! You'll get better!";
    }


}

function restartQuiz() {
    console.log("Quiz Restarted");

    resultScreen.classList.remove("active");
    startQuiz();
}
