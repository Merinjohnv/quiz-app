const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option");
const nextBtn = document.getElementById("nextBtn");
const scoreText = document.getElementById("scoreText");

const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Mark Language", "Home Tool Markup Language"],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: 2
  },
  {
    question: "Which is not a JavaScript framework?",
    options: ["React", "Angular", "Vue", "Django"],
    answer: 3
  }
];

let currentQuestion = 0;
let score = 0;

loadQuestion();

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;

  optionBtns.forEach((btn, index) => {
    btn.textContent = q.options[index];
    btn.disabled = false;
    btn.style.backgroundColor = "";
  });
}

optionBtns.forEach((btn, index) => {
  btn.addEventListener("click", () => checkAnswer(index));
});

function checkAnswer(selectedIndex) {
  const correctIndex = questions[currentQuestion].answer;

  if (selectedIndex === correctIndex) {
    score++;
    optionBtns[selectedIndex].style.backgroundColor = "green";
  } else {
    optionBtns[selectedIndex].style.backgroundColor = "red";
    optionBtns[correctIndex].style.backgroundColor = "green";
  }

  optionBtns.forEach(btn => btn.disabled = true);
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionEl.textContent = "Quiz Completed 🎉";
  document.querySelector(".options").style.display = "none";
  nextBtn.style.display = "none";
  scoreText.textContent = `Your Score: ${score} / ${questions.length}`;
}
