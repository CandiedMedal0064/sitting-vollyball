const quizQuestions = [
  {
    question: "Berapa jumlah pemain setiap tim yang berada di lapangan dalam sitting volleyball?",
    options: [
      "4 pemain",
      "5 pemain",
      "6 pemain",
      "7 pemain"
    ],
    answer: 2,
    explanation:
      "Setiap tim terdiri dari enam pemain yang berada di lapangan selama pertandingan."
  },
  {
    question: "Berapa ukuran lapangan sitting volleyball?",
    options: [
      "18 × 9 meter",
      "10 × 6 meter",
      "12 × 8 meter",
      "20 × 10 meter"
    ],
    answer: 1,
    explanation:
      "Lapangan sitting volleyball berukuran 10 meter panjang dan 6 meter lebar."
  },
  {
    question: "Apa ketentuan utama posisi tubuh pemain saat memainkan bola?",
    options: [
      "Pemain harus selalu berdiri",
      "Pemain harus selalu menggunakan kedua tangan",
      "Pemain harus mempertahankan kontak bagian tubuh antara bokong dan bahu dengan lantai sesuai ketentuan",
      "Pemain tidak boleh bergerak di lantai"
    ],
    answer: 2,
    explanation:
      "Aturan sitting volleyball mengharuskan pemain mempertahankan kontak bagian tubuh antara bokong dan bahu dengan lantai saat memainkan bola, dengan pengecualian tertentu dalam peraturan resmi."
  }
];

const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const quizProgress = document.getElementById("quizProgress");
const quizProgressBar = document.getElementById("quizProgressBar");
const nextQuestionButton = document.getElementById("nextQuestion");
const quizContent = document.getElementById("quizContent");
const quizResult = document.getElementById("quizResult");
const quizFinalScore = document.getElementById("quizFinalScore");
const quizFinalMessage = document.getElementById("quizFinalMessage");
const restartQuizButton = document.getElementById("restartQuiz");

let currentQuestion = 0;
let quizScore = 0;
let hasAnswered = false;

function showQuestion() {
  const question = quizQuestions[currentQuestion];

  hasAnswered = false;
  quizQuestion.textContent = question.question;
  quizOptions.innerHTML = "";
  quizFeedback.textContent = "";
  nextQuestionButton.hidden = true;

  quizProgress.textContent =
    `Pertanyaan ${currentQuestion + 1} dari ${quizQuestions.length}`;

  quizProgressBar.style.width =
    `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "quiz-option";
    button.textContent = option;

    button.addEventListener("click", () => {
      checkAnswer(index);
    });

    quizOptions.appendChild(button);
  });
}

function checkAnswer(selectedIndex) {
  if (hasAnswered) return;

  hasAnswered = true;

  const question = quizQuestions[currentQuestion];
  const optionButtons = quizOptions.querySelectorAll(".quiz-option");

  optionButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && selectedIndex !== question.answer) {
      button.classList.add("incorrect");
    }
  });

  if (selectedIndex === question.answer) {
    quizScore++;
    quizFeedback.textContent = `Benar! ${question.explanation}`;
  } else {
    quizFeedback.textContent =
      `Belum tepat. Jawaban yang benar: ${question.options[question.answer]}. ${question.explanation}`;
  }

  nextQuestionButton.hidden = false;

  if (currentQuestion === quizQuestions.length - 1) {
    nextQuestionButton.textContent = "Lihat Hasil";
  } else {
    nextQuestionButton.textContent = "Pertanyaan Berikutnya";
  }
}

function showQuizResult() {
  quizContent.hidden = true;
  quizResult.hidden = false;

  quizFinalScore.textContent =
    `Skor kamu: ${quizScore} dari ${quizQuestions.length}`;

  if (quizScore === 3) {
    quizFinalMessage.textContent =
      "Sangat baik! Kamu memahami dasar-dasar sitting volleyball.";
  } else if (quizScore === 2) {
    quizFinalMessage.textContent =
      "Cukup baik. Pelajari kembali materi yang belum kamu kuasai.";
  } else {
    quizFinalMessage.textContent =
      "Terus belajar. Coba pelajari kembali materi dan ulangi kuis.";
  }
}

function restartQuiz() {
  currentQuestion = 0;
  quizScore = 0;

  quizContent.hidden = false;
  quizResult.hidden = true;

  nextQuestionButton.textContent = "Pertanyaan Berikutnya";
  showQuestion();
}

if (
  quizQuestion &&
  quizOptions &&
  quizFeedback &&
  quizProgress &&
  quizProgressBar &&
  nextQuestionButton &&
  quizContent &&
  quizResult &&
  quizFinalScore &&
  quizFinalMessage &&
  restartQuizButton
) {
  showQuestion();

  nextQuestionButton.addEventListener("click", () => {
    if (currentQuestion < quizQuestions.length - 1) {
      currentQuestion++;
      showQuestion();
    } else {
      showQuizResult();
    }
  });

  restartQuizButton.addEventListener("click", restartQuiz);
}