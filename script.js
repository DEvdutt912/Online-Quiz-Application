// Questions and answers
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
        question: "Which language is used to style a web page?",
        options: ["Python", "CSS", "C++", "SQL"],
        answer: 1
    },
    {
        question: "Which keyword declares a block-scoped variable in JavaScript?",
        options: ["var only", "define", "let", "int"],
        answer: 2
    },
    {
        question: "Which HTML element is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        question: "Which method displays a message in the browser console?",
        options: ["console.log()", "print()", "echo()", "message()"],
        answer: 0
    }
];

// Get HTML elements
const quizForm = document.getElementById("quizForm");
const questionsContainer = document.getElementById("questionsContainer");
const answeredCount = document.getElementById("answeredCount");
const progressFill = document.getElementById("progressFill");
const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");

// Display questions and options
function displayQuestions() {
    questionsContainer.innerHTML = questions.map((item, index) => `
        <section class="question">
            <p class="q-title">
                <span class="q-number">Q${index + 1}.</span>
                ${item.question}
            </p>
            <div class="options">
                ${item.options.map((option, optionIndex) => `
                    <label class="option">
                        <input type="radio" name="question${index}" value="${optionIndex}">
                        <span>${escapeHTML(option)}</span>
                    </label>
                `).join("")}
            </div>
        </section>
    `).join("");

    updateProgress();
}

// Escape special HTML characters in option text
function escapeHTML(value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
}

// Update answered count and progress bar
function updateProgress() {
    let count = 0;

    questions.forEach((item, index) => {
        if (document.querySelector(`input[name="question${index}"]:checked`)) {
            count++;
        }
    });

    answeredCount.textContent = `${count} of ${questions.length} answered`;
    progressFill.style.width = `${(count / questions.length) * 100}%`;
}

// Detect when an answer is selected
questionsContainer.addEventListener("change", updateProgress);

// Submit and check the quiz
quizForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const answers = questions.map((item, index) => {
        const selected = document.querySelector(`input[name="question${index}"]:checked`);
        return selected ? Number(selected.value) : null;
    });

    const unanswered = answers.filter(answer => answer === null).length;

    if (unanswered > 0) {
        alert(`Please answer all questions. ${unanswered} question(s) remaining.`);
        return;
    }

    let score = 0;

    questions.forEach((item, index) => {
        if (answers[index] === item.answer) {
            score++;
        }
    });

    showResult(score, answers);
});

// Display score and answer review
function showResult(score, answers) {
    document.getElementById("scoreCircle").textContent = `${score}/${questions.length}`;

    let message;

    if (score === questions.length) {
        message = "Perfect score! Excellent work.";
    } else if (score >= 3) {
        message = "Good job! You have a solid understanding.";
    } else {
        message = "Keep practising. Review the answers below and try again.";
    }

    document.getElementById("resultHeading").textContent =
        score >= 3 ? "Well done!" : "Keep learning!";

    document.getElementById("resultMessage").textContent =
        `${message} You scored ${score} out of ${questions.length}.`;

    document.getElementById("review").innerHTML = questions.map((item, index) => {
        const isCorrect = answers[index] === item.answer;

        return `
            <div class="review-item">
                <strong>Q${index + 1}. ${item.question}</strong><br>
                <span class="${isCorrect ? "correct" : "incorrect"}">
                    ${isCorrect ? "Correct" : "Incorrect"}
                </span>
                ${isCorrect ? "" : `
                    <br>Correct answer: ${escapeHTML(item.options[item.answer])}
                `}
            </div>
        `;
    }).join("");

    quizCard.classList.add("hidden");
    resultCard.classList.remove("hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Restart the quiz
document.getElementById("restartButton").addEventListener("click", function() {
    quizForm.reset();

    resultCard.classList.add("hidden");
    quizCard.classList.remove("hidden");

    updateProgress();

    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Start the application
displayQuestions();
