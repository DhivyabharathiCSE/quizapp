const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Multi Language",
      "Home Text Markup Language"
    ],
    answer: 0
  },
  {
    question: "Which language is used to style web pages?",
    options: ["HTML", "JavaScript", "CSS", "Python"],
    answer: 2
  },
  {
    question: "Which symbol is used for IDs in CSS?",
    options: [".", "#", "*", "&"],
    answer: 1
  },
  {
    question: "Which method adds an item to the end of an array in JavaScript?",
    options: ["pop()", "shift()", "push()", "slice()"],
    answer: 2
  },
  {
    question: "Which keyword declares a constant in JavaScript?",
    options: ["var", "let", "const", "static"],
    answer: 2
  }
];

const TIME_LIMIT = 15;

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const qCount = document.getElementById("qCount");
const timerEl = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");
const scoreText = document.getElementById("scoreText");
const message = document.getElementById("message");
const bestScoreEl = document.getElementById("bestScore");

let current = 0;
let score = 0;
let timeLeft = TIME_LIMIT;
let timerId = null;

function startQuiz() {
  current = 0;
  score = 0;
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const q = questions[current];
  questionEl.textContent = q.question;
  qCount.textContent = "Question " + (current + 1) + "/" + questions.length;
  progressBar.style.width = (current / questions.length) * 100 + "%";
  nextBtn.classList.add("hidden");
  optionsEl.innerHTML = "";

  q.options.forEach((text, index) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = text;
    btn.addEventListener("click", () => selectAnswer(index));
    optionsEl.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  timeLeft = TIME_LIMIT;
  updateTimer();

  timerId = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) {
      clearInterval(timerId);
      selectAnswer(-1); // time up, no answer chosen
    }
  }, 1000);
}

function updateTimer() {
  timerEl.textContent = timeLeft + "s";
  timerEl.classList.toggle("warning", timeLeft <= 5);
}

function selectAnswer(selected) {
  clearInterval(timerId);
  const correct = questions[current].answer;
  const buttons = optionsEl.querySelectorAll(".option");

  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === correct) btn.classList.add("correct");
    if (index === selected && selected !== correct) btn.classList.add("wrong");
  });

  if (selected === correct) score++;

  nextBtn.textContent = current === questions.length - 1 ? "See Result" : "Next";
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  scoreText.textContent = "You scored " + score + " out of " + questions.length;

  if (score === questions.length) message.textContent = "Perfect! Excellent work!";
  else if (score >= 3) message.textContent = "Good job! Keep practicing.";
  else message.textContent = "Don't give up. Try again!";

  const best = Math.max(score, Number(localStorage.getItem("bestScore")) || 0);
  localStorage.setItem("bestScore", best);
  bestScoreEl.textContent = best + "/" + questions.length;
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);
