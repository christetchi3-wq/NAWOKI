const quizData = {
  maths: {
    id: "maths",
    title: "Mathématiques",
    questions: [
      { id: 1, q: "Quelle est la valeur de 3/4 + 1/4 ?", options: ["1/2", "1", "4/8", "2"], answer: 1 },
      { id: 2, q: "Combien font 12 × 8 ?", options: ["84", "96", "104", "88"], answer: 1 }
    ]
  },
  francais: {
    id: "francais",
    title: "Français",
    questions: [
      { id: 1, q: "Quel est le pluriel de « cheval » ?", options: ["chevals", "chevaux", "chevaus", "chevax"], answer: 1 },
      { id: 2, q: "Dans « Il mange une pomme », quel est le verbe ?", options: ["Il", "mange", "une", "pomme"], answer: 1 }
    ]
  },
  histgeo: {
    id: "histgeo",
    title: "Histoire-Géographie",
    questions: [
      { id: 1, q: "Quel est le plus grand continent du monde ?", options: ["Afrique", "Amérique", "Asie", "Europe"], answer: 2 },
      { id: 2, q: "Quelle est la capitale politique de la Côte d'Ivoire ?", options: ["Abidjan", "Bouaké", "Yamoussoukro", "San-Pédro"], answer: 2 }
    ]
  }
};

let currentSubject = null;
let currentIndex = 0;
let score = 0;

const selectionEl = document.getElementById("subject-selection");
const quizBoxEl = document.getElementById("quiz-box");
const resultBoxEl = document.getElementById("result-box");

document.querySelectorAll(".card[data-subject]").forEach((card) => {
  card.addEventListener("click", () => startQuiz(card.dataset.subject));
});
document.getElementById("restart-btn").addEventListener("click", resetQuiz);

function startQuiz(subject) {
  currentSubject = quizData[subject];
  currentIndex = 0;
  score = 0;
  selectionEl.classList.add("hidden");
  resultBoxEl.classList.add("hidden");
  quizBoxEl.classList.remove("hidden");
  document.getElementById("quiz-title").textContent = currentSubject.title;
  showQuestion();
}

function showQuestion() {
  const qData = currentSubject.questions[currentIndex];
  const total = currentSubject.questions.length;
  document.getElementById("question-counter").textContent = `Question ${currentIndex + 1} / ${total}`;
  document.getElementById("progress-fill").style.width = `${(currentIndex / total) * 100}%`;
  document.getElementById("question-text").textContent = qData.q;

  const container = document.getElementById("options-container");
  container.innerHTML = "";

  qData.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(btn, idx, qData.answer));
    container.appendChild(btn);
  });
}

function selectAnswer(btn, selected, correct) {
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((b) => (b.disabled = true));

  if (selected === correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    buttons[correct].classList.add("correct");
  }

  setTimeout(() => {
    currentIndex++;
    if (currentIndex < currentSubject.questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  }, 850);
}

function showResult() {
  quizBoxEl.classList.add("hidden");
  resultBoxEl.classList.remove("hidden");
  const total = currentSubject.questions.length;
  document.getElementById("progress-fill").style.width = "100%";
  document.getElementById("final-score").textContent = `Score : ${score} / ${total}`;

  const payload = {
    matiere: currentSubject.id,
    score,
    total,
    date: new Date().toISOString()
  };
  saveQuizResultLocal(payload);
}

function saveQuizResultLocal(payload) {
  const history = JSON.parse(localStorage.getItem("edusira_quiz_results") || "[]");
  history.push(payload);
  localStorage.setItem("edusira_quiz_results", JSON.stringify(history));
}

function resetQuiz() {
  resultBoxEl.classList.add("hidden");
  selectionEl.classList.remove("hidden");
}