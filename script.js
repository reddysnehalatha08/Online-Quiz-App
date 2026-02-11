const quiz = [
    {
      question: "What is JavaScript?",
      options: ["Programming Language", "Operating System", "Browser", "Database"],
      answer: 0
    },
    {
      question: "Which keyword declares a variable?",
      options: ["int", "var", "string", "float"],
      answer: 1
    },
    {
      question: "Which symbol is used for comments?",
      options: ["##", "//", "**", "<!>"],
      answer: 1
    }
  ];

  let current = 0;
  let selectedOption = null;
  let answers = new Array(quiz.length).fill(null);
  let score = 0;

  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const progressEl = document.getElementById("progress");
  const resultEl = document.getElementById("result");

  const prevBtn = document.getElementById("prevBtn");
  const submitBtn = document.getElementById("submitBtn");
  const nextBtn = document.getElementById("nextBtn");

  function loadQuestion() {
    const q = quiz[current];
    questionEl.textContent = q.question;
    progressEl.textContent = `Question ${current + 1} of ${quiz.length}`;

    optionsEl.innerHTML = "";
    selectedOption = answers[current];

    q.options.forEach((option, index) => {
      const li = document.createElement("li");
      li.textContent = `${String.fromCharCode(97 + index)}. ${option}`;

      if (selectedOption === index) {
        li.classList.add("selected");
      }

      li.onclick = () => selectOption(index);
      optionsEl.appendChild(li);
    });

    prevBtn.disabled = current === 0;
    nextBtn.disabled = true;
  }

  function selectOption(index) {
    selectedOption = index;
    answers[current] = index;

    document.querySelectorAll(".options li").forEach(li => {
      li.classList.remove("selected");
    });

    optionsEl.children[index].classList.add("selected");
  }

  submitBtn.onclick = () => {
    if (selectedOption === null) return;
    nextBtn.disabled = false;
  };

  nextBtn.onclick = () => {
    current++;
    if (current < quiz.length) {
      loadQuestion();
    } else {
      showResult();
    }
  };

  prevBtn.onclick = () => {
    current--;
    loadQuestion();
  };

  function showResult() {
    document.querySelector(".quiz-container").innerHTML =
      `<h1>Online Quiz</h1>
       <p class="result">Your Score: ${calculateScore()} / ${quiz.length}</p>`;
  }

  function calculateScore() {
    let s = 0;
    answers.forEach((ans, i) => {
      if (ans === quiz[i].answer) s++;
    });
    return s;
  }

  loadQuestion();