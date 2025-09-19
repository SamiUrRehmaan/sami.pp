const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const quizContainer = document.getElementById('quiz-container');
const resultScreen = document.getElementById('result-screen');
const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answer-buttons');
const resultText = document.getElementById('result-text');

let currentQuestionIndex = 0;
let score = 0;

const questions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "Paris", correct: true },
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Madrid", correct: false }
    ]
  },
  {
    question: "What is 2 + 2?",
    answers: [
      { text: "3", correct: false },
      { text: "4", correct: true },
      { text: "5", correct: false },
      { text: "22", correct: false }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Venus", correct: false }
    ]
  },
  {
    question: "What color do you get by mixing red and white?",
    answers: [
      { text: "Pink", correct: true },
      { text: "Purple", correct: false },
      { text: "Orange", correct: false },
      { text: "Brown", correct: false }
    ]
  }
];

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;
  setNextQuestion();
});
restartBtn.addEventListener('click', restartQuiz);

function startQuiz() {
  startScreen.classList.add('hide');
  quizContainer.classList.remove('hide');
  resultScreen.classList.add('hide');
  currentQuestionIndex = 0;
  score = 0;
  setNextQuestion();
}

function setNextQuestion() {
  resetState();
  showQuestion(questions[currentQuestionIndex]);
}

function showQuestion(question) {
  questionElement.innerText = question.question;
  question.answers.forEach(answer => {
    const button = document.createElement('button');
    button.innerText = answer.text;
    button.classList.add('btn');
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener('click', selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextBtn.classList.add('hide');
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const correct = selectedBtn.dataset.correct === 'true';

  if (correct) {
    score++;
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === 'true') {
      button.style.backgroundColor = 'green';
      button.style.color = 'white';
    } else {
      button.style.backgroundColor = 'lightgray';
    }
    button.disabled = true;
  });

  nextBtn.classList.remove('hide');

  if (currentQuestionIndex === questions.length - 1) {
    nextBtn.innerText = 'Show Result';
  } else {
    nextBtn.innerText = 'Next';
  }
}

function restartQuiz() {
  resultScreen.classList.add('hide');
  startScreen.classList.remove('hide');
}

nextBtn.addEventListener('click', () => {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    setNextQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizContainer.classList.add('hide');
  resultScreen.classList.remove('hide');
  resultText.innerText = `Your score is ${score} out of ${questions.length}`;
}