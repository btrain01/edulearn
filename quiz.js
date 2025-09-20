const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');

hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('active');
});

const configContainer = document.querySelector(".config-container");
const quizContainer = document.querySelector(".quiz-container");
const answerOptions = document.querySelector(".answer-options");
const nextQuestionBtn = document.querySelector(".next-question-btn");
const questionStatus = document.querySelector(".question-status");
const timerDisplay = document.querySelector(".time-duration");
const resultContainer = document.querySelector(".result-container");

// declares the quiz variables
let currentQuestion = null;
// number of questions
const questionsIndexHistory = [];
let correctAnswersCount = 0;
// timer and time limit
const QUIZ_TIME_LIMIT = 30;
let currentTime = QUIZ_TIME_LIMIT;
let timer = null;

// shows the result of the quiz
const showQuizResult = () => {
  quizContainer.style.display = "none";
  resultContainer.style.display = "block";

  const resultText = `You answered <b>${correctAnswersCount}</b> out of <b>${numberOfQuestions}</b> questions correctly`;
  document.querySelector(".result-message").innerHTML = resultText;

  updateUserProgress();
}
// reset timer 
const resetTimer = () => {
  clearInterval(timer);
  currentTime = QUIZ_TIME_LIMIT;
  timerDisplay.textContent = `${currentTime}s`;
}

const startTimer = () => {
  timer = setInterval(() => {
    currentTime--;
    timerDisplay.textContent = `${currentTime}s`;
    if (currentTime <= 0) {
      clearInterval(timer);
      highlightCorrectAnswer();
      alert('Time up! Please proceed to the next question!');

      nextQuestionBtn.style.visibility = "visible";

      answerOptions.querySelectorAll(".answer-option").forEach(option => option.style.pointerEvents = "none");
    }
  }, 1000);
}

// fetch random quiz question based on category
const getRandomQuestion = () => {
  const categoryQuestions = questions.find(cat => cat.category.toLowerCase() === quizCategory.toLowerCase()).questions || [];

  if (questionsIndexHistory.length >= Math.min(categoryQuestions.length, numberOfQuestions)) {
    return showQuizResult();
  }

  const availableQuestions = categoryQuestions.filter((_, index) => !questionsIndexHistory.includes(index));

  const randomQuestion = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];

  questionsIndexHistory.push(categoryQuestions.indexOf(randomQuestion));
  return randomQuestion;
}

// highlights correct answer
const highlightCorrectAnswer = () => {
  const correctOption = answerOptions.querySelectorAll(".answer-option")[currentQuestion.correctAnswer];
  correctOption.classList.add("correct");
}
const handleAnswer = (option, answerIndex) => {
  clearInterval(timer);
  const isCorrect = currentQuestion.correctAnswer === answerIndex;
  option.classList.add(isCorrect ? 'correct' : 'incorrect');

  !isCorrect ? highlightCorrectAnswer() : correctAnswersCount++;

  // disables other options after one option is selected
  answerOptions.querySelectorAll(".answer-option").forEach(option => option.style.pointerEvents = "none");

  // changes the display of the "Next" button
  nextQuestionBtn.style.visibility = "visible";
}

// renders the question in the quiz
const renderQuestion = () => {
  currentQuestion = getRandomQuestion();
  if (!currentQuestion) return;

  resetTimer();
  startTimer();

  // update UI
  answerOptions.innerHTML = "";
  nextQuestionBtn.style.visibility = "hidden";
  document.querySelector(".quiz-question").textContent = currentQuestion.question;
  questionStatus.innerHTML = `<b>${questionsIndexHistory.length}</b> of <b>${numberOfQuestions}</b> Questions`;

  // create an append answer options, and handle answers using event listeners
  currentQuestion.options.forEach((option, index) => {
    const li = document.createElement("li");
    li.classList.add("answer-option");
    li.textContent = option;
    answerOptions.appendChild(li);
    li.addEventListener("click", () => handleAnswer(li, index));
  }
  );
}

// starts the quiz
const startQuiz = () => {
  configContainer.style.display = "none";
  quizContainer.style.display = "block";

  quizCategory = configContainer.querySelector(".category-option.active").textContent;
  numberOfQuestions = parseInt(configContainer.querySelector(".question-options.active").textContent);

  renderQuestion();

}

// resets the quiz state and goes back to the configuration menu
const resetQuiz = () => {
  resetTimer();
  correctAnswersCount = 0;
  questionsIndexHistory.length = 0;
  configContainer.style.display = "block";
  resultContainer.style.display = "none";
}

document.querySelectorAll(".category-option, .question-options").forEach(option => {
  option.addEventListener("click", () => {
    option.parentNode.querySelector(".active").classList.remove("active");
    option.classList.add("active");
  });
});

const updateUserProgress = () => {
  const formData = new FormData();
  formData.append('correctAnswers', correctAnswersCount);

  fetch('update_progress.php', {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      console.log('Progress updated!');
    } else {
      console.error('Failed to update progress:', data.error);
    }
  })
  .catch(error => {
    console.error('Error:', error);
  });
}


nextQuestionBtn.addEventListener("click", renderQuestion);
document.querySelector(".try-again-btn").addEventListener("click", resetQuiz);
document.querySelector(".start-quiz-btn").addEventListener("click", startQuiz);