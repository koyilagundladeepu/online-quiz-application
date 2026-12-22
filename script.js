
const questions = [
    {
        question: "Which language is used for web page structure?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: "HTML"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which language adds interactivity to websites?",
        options: ["JavaScript", "HTML", "SQL", "CSS"],
        answer: "JavaScript"
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Google", "Sun Microsystems", "Apple"],
        answer: "Sun Microsystems"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!--", "**"],
        answer: "//"
    }
];

let currentQuestion = 0;
let score = 0;
let username = "";
let selectedAnswer = "";
let timeLeft = 60;
let timerInterval;

function startQuiz() {
    username = document.getElementById("username").value.trim();

    if (username === "") {
        alert("Please enter your name!");
        return;
    }

    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    currentQuestion = 0;
    score = 0;
    timeLeft = 60;

    showQuestion();
    startTimer();
}

function showQuestion() {
    selectedAnswer = "";

    const q = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("question").textContent = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option";

        button.onclick = () => selectAnswer(button, option);

        optionsDiv.appendChild(button);
    });

    document.getElementById("next-btn").disabled = true;
    document.getElementById("next-btn").textContent =
        currentQuestion === questions.length - 1
        ? "Finish Quiz"
        : "Next Question";
}

function selectAnswer(button, answer) {
    selectedAnswer = answer;

    document.querySelectorAll(".option").forEach(option => {
        option.classList.remove("selected");
    });

    button.classList.add("selected");

    document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
    if (selectedAnswer === "") return;

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

function startTimer() {
    clearInterval(timerInterval);

    document.getElementById("timer").textContent =
        `Time: ${timeLeft}s`;

    timerInterval = setInterval(() => {
        timeLeft--;

        document.getElementById("timer").textContent =
            `Time: ${timeLeft}s`;

        if (timeLeft <= 0) {
            finishQuiz();
        }
    }, 1000);
}

function finishQuiz() {
    clearInterval(timerInterval);

    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");

    document.getElementById("result-name").textContent =
        `Well done, ${username}!`;

    document.getElementById("score").textContent =
        `Your Score: ${score} / ${questions.length}`;

    document.getElementById("message").textContent =
        score >= 4
        ? "Excellent performance!"
        : score >= 2
        ? "Good job! Keep practicing!"
        : "Keep learning and try again!";
}

function restartQuiz() {
    clearInterval(timerInterval);

    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("start-screen").classList.remove("hidden");

    document.getElementById("username").value = "";
    timeLeft = 60;
}
