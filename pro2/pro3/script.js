const quizData = [
    {
        question: "Hawa Mahal is located in?",
        options: ["Udaipur", "Jaipur", "Jodhpur", "Bikaner"],
        answer: 1
    },
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: 3
    },
    {
        question: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "None"
        ],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option-btn");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("nextBtn");

loadQuestion();

function loadQuestion() {
    nextBtn.style.display = "none";
    const currentQuiz = quizData[currentQuestion];
    questionEl.textContent = currentQuiz.question;

    optionBtns.forEach((btn, index) => {
        btn.textContent = currentQuiz.options[index];
        btn.disabled = false;
        btn.style.background = "#40407a";
    });
}

function checkAnswer(selected) {
    const correct = quizData[currentQuestion].answer;

    optionBtns.forEach(btn => btn.disabled = true);

    if (selected === correct) {
        optionBtns[selected].style.background = "green";
        score++;
    } else {
        optionBtns[selected].style.background = "red";
        optionBtns[correct].style.background = "green";
    }

    scoreEl.textContent = "Score: " + score;
    nextBtn.style.display = "block";
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        questionEl.textContent = "Quiz Completed 🎉";
        document.querySelector(".options").style.display = "none";
        nextBtn.style.display = "none";
        scoreEl.textContent = "Final Score: " + score + "/" + quizData.length;
    }
}
