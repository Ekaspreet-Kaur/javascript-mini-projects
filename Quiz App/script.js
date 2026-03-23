const questions = [
  {
    question: "Your phone switches from WiFi to 4G while watching YouTube. What happens?",
    answers: [
      { text: "A. Video stops and restarts from beginning", correct: false },
      { text: "B. Video quality automatically adjusts and continues", correct: true },
      { text: "C. Phone restarts", correct: false },
      { text: "D. Internet disconnects permanently", correct: false }
    ]
  },
  {
    question: "Which data structure works on the principle of FIFO (First In First Out)?",
    answers: [
      { text: "A. Stack", correct: false },
      { text: "B. Queue", correct: true },
      { text: "C. Tree", correct: false },
      { text: "D. Graph", correct: false }
    ]
  },
  {
    question: "What does HTTP stand for?",
    answers: [
      { text: "A. Hyper Transfer Text Protocol", correct: false },
      { text: "B. Hyper Text Transmission Process", correct: false },
      { text: "C. Hyper Text Transfer Protocol", correct: true },
      { text: "D. High Text Transfer Protocol", correct: false }
    ]
  },
  {
    question: "Which of the following is a non-volatile memory?",
    answers: [
      { text: "A. RAM", correct: false },
      { text: "B. Cache", correct: false },
      { text: "C. Register", correct: false },
      { text: "D. Hard Disk", correct: true }
    ]
  },
  {
    question: "What happens when you type a website URL and press Enter?",
    answers: [
      { text: "A. Browser directly opens the website", correct: false },
      { text: "B. DNS translates domain name to IP address", correct: true },
      { text: "C. Website downloads automatically", correct: false },
      { text: "D. Server stores your IP address", correct: false }
    ]
  },
  {
    question: "Which sorting algorithm has the best average-case time complexity?",
    answers: [
      { text: "A. Bubble Sort", correct: false },
      { text: "B. Selection Sort", correct: false },
      { text: "C. Quick Sort", correct: true },
      { text: "D. Insertion Sort", correct: false }
    ]
  },
  {
    question: "What is the main purpose of an operating system?",
    answers: [
      { text: "A. To run only applications", correct: false },
      { text: "B. To manage hardware and software resources", correct: true },
      { text: "C. To browse the internet", correct: false },
      { text: "D. To store files permanently", correct: false }
    ]
  },
  {
    question: "Which of the following is NOT an OOP concept?",
    answers: [
      { text: "A. Encapsulation", correct: false },
      { text: "B. Polymorphism", correct: false },
      { text: "C. Compilation", correct: true },
      { text: "D. Inheritance", correct: false }
    ]
  },
  {
    question: "In networking, what does IP stand for?",
    answers: [
      { text: "A. Internet Process", correct: false },
      { text: "B. Internet Protocol", correct: true },
      { text: "C. Internal Program", correct: false },
      { text: "D. Information Path", correct: false }
    ]
  },
  {
    question: "Which language is mainly used for system programming?",
    answers: [
      { text: "A. Python", correct: false },
      { text: "B. JavaScript", correct: false },
      { text: "C. C", correct: true },
      { text: "D. HTML", correct: false }
    ]
  }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}
function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
});
}
function resetState() {
  nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true"; 
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  }
    else {
    selectedBtn.classList.add("incorrect");
  } 
  Array.from(answerButtons.children).forEach((button)   => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}
function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    } else{
        showScore();
    }
};


nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    } else{
        startQuiz();
    }
})

startQuiz();