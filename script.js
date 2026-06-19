const questions = [

  {
    question: "Which language is used for web styling?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "Python", correct: false },
      { text: "Java", correct: false }
    ]
  },

  {
    question: "Which is used for web interactivity?",
    answers: [
      { text: "JavaScript", correct: true },
      { text: "C++", correct: false },
      { text: "SQL", correct: false },
      { text: "Excel", correct: false }
    ]
  },

  {
    question: "HTML stands for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Text Machine Language", correct: false },
      { text: "Hyper Tool Multi Language", correct: false },
      { text: "None", correct: false }
    ]
  },

  {
    question: "Which tag is used for images in HTML?",
    answers: [
      { text: "&lt;img&gt;", correct: true },
      { text: "&lt;image&gt;", correct: false },
      { text: "&lt;pic&gt;", correct: false },
      { text: "&lt;src&gt;", correct: false }
    ]
  },

  {
    question: "Which property changes text color in CSS?",
    answers: [
      { text: "font-color", correct: false },
      { text: "text-color", correct: false },
      { text: "color", correct: true },
      { text: "background", correct: false }
    ]
  }

];

const questionElement =
document.getElementById("question");

const answerButtons =
document.getElementById("answer-buttons");

const nextButton =
document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

/* Sounds */

const correctSound = new Audio(
"https://www.soundjay.com/buttons/sounds/button-3.mp3"
);

const wrongSound = new Audio(
"https://www.soundjay.com/buttons/sounds/button-10.mp3"
);

function startQuiz(){

  currentQuestionIndex = 0;
  score = 0;

  nextButton.innerHTML = "Next";

  showQuestion();

}

function showQuestion(){

  resetState();

  let currentQuestion =
  questions[currentQuestionIndex];

  questionElement.innerHTML =
  `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

  currentQuestion.answers.forEach(answer => {

    const button =
    document.createElement("button");

    button.innerHTML = answer.text;

    button.classList.add("btn");

    answerButtons.appendChild(button);

    if(answer.correct){
      button.dataset.correct = answer.correct;
    }

    button.addEventListener("click", selectAnswer);

  });

}

function resetState(){

  nextButton.style.display = "none";

  while(answerButtons.firstChild){

    answerButtons.removeChild(
      answerButtons.firstChild
    );

  }

}

function selectAnswer(e){

  const selectedBtn = e.target;

  const isCorrect =
  selectedBtn.dataset.correct === "true";

  if(isCorrect){

    selectedBtn.classList.add("correct");

    correctSound.play();

    score++;

  }
  else{

    selectedBtn.classList.add("wrong");

    wrongSound.play();

  }

  Array.from(answerButtons.children)
  .forEach(button => {

    if(button.dataset.correct === "true"){

      button.classList.add("correct");

    }

    button.disabled = true;

  });

  nextButton.style.display = "block";

}

function showScore(){

  resetState();

  questionElement.innerHTML =
  `🎉 You Scored ${score} out of ${questions.length}!`;

  nextButton.innerHTML = "Play Again";

  nextButton.style.display = "block";

}

function handleNextButton(){

  currentQuestionIndex++;

  if(currentQuestionIndex < questions.length){

    showQuestion();

  }
  else{

    showScore();

  }

}

nextButton.addEventListener("click", () => {

  if(currentQuestionIndex < questions.length){

    handleNextButton();

  }
  else{

    startQuiz();

  }

});

startQuiz();