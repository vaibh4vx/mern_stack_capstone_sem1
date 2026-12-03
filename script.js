
// --------------------------------------
// QUIZ QUESTIONS
// Each question has 4 options and 1 answer
// --------------------------------------

const quizData = {

    html: [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Transfer Markup Language",
                "Home Tool Markup Language"
            ],
            answer: 0
        },
        {
            question: "Which tag is used to create a hyperlink?",
            options: ["<link>", "<a>", "<href>", "<url>"],
            answer: 1
        },
        {
            question: "Which HTML tag is used for the largest heading?",
            options: ["<heading>", "<h6>", "<h1>", "<head>"],
            answer: 2
        },
        {
            question: "Which tag is used to insert an image?",
            options: ["<picture>", "<image>", "<src>", "<img>"],
            answer: 3
        },
        {
            question: "Which attribute specifies the destination of a link?",
            options: ["src", "href", "link", "target"],
            answer: 1
        },
        {
            question: "Which tag is used to create an unordered list?",
            options: ["<ol>", "<li>", "<ul>", "<list>"],
            answer: 2
        },
        {
            question: "Which HTML tag creates a paragraph?",
            options: ["<p>", "<para>", "<text>", "<pg>"],
            answer: 0
        },
        {
            question: "Which tag is used to create a table row?",
            options: ["<td>", "<th>", "<table>", "<tr>"],
            answer: 3
        },
        {
            question: "Which attribute provides alternative text for an image?",
            options: ["title", "alt", "name", "description"],
            answer: 1
        },
        {
            question: "Which declaration defines an HTML5 document?",
            options: [
                "<html5>",
                "<doctype html>",
                "<!DOCTYPE html>",
                "<document>"
            ],
            answer: 2
        }
    ],

    css: [
        {
            question: "What does CSS stand for?",
            options: [
                "Computer Style Sheets",
                "Creative Style System",
                "Cascading Style Sheets",
                "Colorful Style Sheets"
            ],
            answer: 2
        },
        {
            question: "Which property changes the text colour?",
            options: ["font-color", "text-color", "color", "background"],
            answer: 2
        },
        {
            question: "Which symbol is used to select an element by its ID?",
            options: [".", "#", "*", "&"],
            answer: 1
        },
        {
            question: "Which property controls the space outside an element?",
            options: ["padding", "spacing", "border", "margin"],
            answer: 3
        },
        {
            question: "Which CSS property changes the background colour?",
            options: ["background-color", "color", "bg-color", "background-style"],
            answer: 0
        },
        {
            question: "Which display property creates a flexible layout?",
            options: ["block", "inline", "flex", "static"],
            answer: 2
        },
        {
            question: "Which property makes text bold?",
            options: ["font-style", "font-weight", "text-bold", "font-size"],
            answer: 1
        },
        {
            question: "Which unit is relative to the root element's font size?",
            options: ["px", "vh", "vw", "rem"],
            answer: 3
        },
        {
            question: "Which property rounds the corners of an element?",
            options: ["border-radius", "corner-style", "border-shape", "radius"],
            answer: 0
        },
        {
            question: "Which CSS rule is commonly used for responsive design?",
            options: ["@font-face", "@import", "@media", "@keyframes"],
            answer: 2
        }
    ],

    javascript: [
        {
            question: "Which keyword declares a block-scoped variable that can be reassigned?",
            options: ["var", "let", "const", "static"],
            answer: 1
        },
        {
            question: "Which symbol is used for strict equality?",
            options: ["=", "==", "===", "!="],
            answer: 2
        },
        {
            question: "Which method displays a message in the browser console?",
            options: ["console.log()", "print()", "display()", "message()"],
            answer: 0
        },
        {
            question: "Which method adds an element to the end of an array?",
            options: ["pop()", "shift()", "unshift()", "push()"],
            answer: 3
        },
        {
            question: "Which keyword is used to define a function?",
            options: ["method", "function", "define", "func"],
            answer: 1
        },
        {
            question: "Which data type represents true or false?",
            options: ["String", "Number", "Boolean", "Array"],
            answer: 2
        },
        {
            question: "Which method converts a JSON string into a JavaScript object?",
            options: [
                "JSON.parse()",
                "JSON.stringify()",
                "JSON.convert()",
                "JSON.object()"
            ],
            answer: 0
        },
        {
            question: "Which operator is used for logical AND?",
            options: ["||", "!", "&&", "&"],
            answer: 2
        },
        {
            question: "Which method selects an HTML element by its ID?",
            options: [
                "document.getElement()",
                "document.getElementById()",
                "document.selectId()",
                "document.find()"
            ],
            answer: 1
        },
        {
            question: "What is the result of typeof 25?",
            options: ["string", "boolean", "object", "number"],
            answer: 3
        }
    ]
};


// --------------------------------------
// QUIZ VARIABLES
// --------------------------------------

let currentCategory = "";
let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;


// --------------------------------------
// SCREEN NAVIGATION
// --------------------------------------

function showScreen(screenId) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(function(screen) {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


function showHome() {
    showScreen("home-screen");
}


function showCategories() {
    showScreen("category-screen");
}


// --------------------------------------
// START QUIZ
// --------------------------------------

function startQuiz(category) {

    currentCategory = category;
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;

    showScreen("quiz-screen");

    document.getElementById("quiz-category-label").textContent =
        category.toUpperCase() + " QUIZ";

    loadQuestion();
}


// --------------------------------------
// LOAD QUESTION
// --------------------------------------

function loadQuestion() {

    const questions = quizData[currentCategory];
    const question = questions[currentQuestion];

    selectedAnswer = null;

    const questionNumber = currentQuestion + 1;
    const progress = (questionNumber / questions.length) * 100;

    document.getElementById("question-number").textContent =
        "QUESTION " + String(questionNumber).padStart(2, "0") +
        " OF " + questions.length;

    document.getElementById("progress-percent").textContent =
        Math.round(progress) + "%";

    document.getElementById("progress-bar").style.width =
        progress + "%";

    document.getElementById("question-text").textContent =
        question.question;

    document.getElementById("selection-message").textContent =
        "Select an answer to continue.";

    document.getElementById("next-btn").disabled = true;

    const optionsContainer =
        document.getElementById("options-container");

    optionsContainer.innerHTML = "";

    const letters = ["A", "B", "C", "D"];

    question.options.forEach(function(option, index) {

        const button = document.createElement("button");

        button.className = "option";

        button.innerHTML = `
            <span class="option-letter">${letters[index]}</span>
            <span>${escapeHTML(option)}</span>
        `;

        button.addEventListener("click", function() {
            selectAnswer(index);
        });

        optionsContainer.appendChild(button);
    });

}


// --------------------------------------
// ESCAPE HTML SPECIAL CHARACTERS
// --------------------------------------

function escapeHTML(text) {

    return text.replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


// --------------------------------------
// SELECT ANSWER
// --------------------------------------

function selectAnswer(index) {

    selectedAnswer = index;

    const options = document.querySelectorAll(".option");

    options.forEach(function(option) {
        option.classList.remove("selected");
    });

    options[index].classList.add("selected");

    document.getElementById("selection-message").textContent =
        "Answer selected. Ready to continue?";

    document.getElementById("next-btn").disabled = false;
}


// --------------------------------------
// NEXT QUESTION
// --------------------------------------

function nextQuestion() {

    if (selectedAnswer === null) {
        return;
    }

    const questions = quizData[currentCategory];

    const correctAnswer = questions[currentQuestion].answer;

    if (selectedAnswer === correctAnswer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResults();

    }
}


// --------------------------------------
// SHOW FINAL RESULTS
// --------------------------------------

function showResults() {

    showScreen("result-screen");

    const totalQuestions = quizData[currentCategory].length;

    const percentage = Math.round(
        (score / totalQuestions) * 100
    );

    document.getElementById("final-score").textContent =
        score + "/" + totalQuestions;

    document.getElementById("score-percentage").textContent =
        percentage + "% correct answers";

    document.getElementById("score-fill").style.width =
        percentage + "%";

    let heading = "";
    let description = "";

    if (percentage === 100) {

        heading = "Perfect score!";
        description = "Excellent work. You got every question right.";

    } else if (percentage >= 70) {

        heading = "Great work!";
        description = "You have a good understanding of this topic. Keep practising.";

    } else if (percentage >= 40) {

        heading = "Good attempt!";
        description = "You're getting there. A little more practice will help.";

    } else {

        heading = "Keep learning!";
        description = "Don't worry about the score. Every attempt helps you improve.";

    }

    document.getElementById("result-heading").textContent = heading;

    document.getElementById("result-description").textContent =
        description;
}


// --------------------------------------
// RESTART QUIZ
// --------------------------------------

function restartQuiz() {

    startQuiz(currentCategory);

}
