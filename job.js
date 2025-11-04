const quizData = [
    {
        question: "What was the original name of Kota Kinabalu?",
        choices: ["Deasoka", "Singgah Mata", "Api-Api", "All of the above"],
        answer: 3,
    },
    {
        question: "Why was Jesselton renamed Kota Kinabalu in 1967?",
        choices: [
            "To honor a local leader",
            "To reflect the city’s modernization",
            "To align with Malaysia’s independence",
            "To honor Mount Kinabalu",
        ],
        answer: 3,
    },
    {
        question: "When did Kota Kinabalu officially gain recognition as Malaysia's sixth city?",
        choices: ["1954", "1967", "1984", "2000"],
        answer: 3,
    },
    {
        question: "What led to Jesselton replacing Sandakan as Sabah's capital after World War II?",
        choices: [
            "Its larger population",
            "Its strategic location and rebuilt infrastructure",
            "Its better agricultural resources",
            "Its historical significance",
        ],
        answer: 1,
    },
    {
        question: "Which of the following shopping malls is the largest in East Malaysia?",
        choices: ["Suria Sabah", "One Borneo Shopping Mall", "Imago Mall", "Centre Point Sabah"],
        answer: 1,
    },
    {
        question: "What type of market is the Gaya Street Sunday Market?",
        choices: [
            "Wholesale market for farmers",
            "Cultural and small-scale entrepreneurship hub",
            "Luxury goods market",
            "Government-run produce market",
        ],
        answer: 1,
    },
    {
        question: "What is the strategic advantage of Kota Kinabalu's location?",
        choices: [
            "It is near Mount Kinabalu",
            "It provides easy access to the South China Sea",
            "It has the largest population in Malaysia",
            "It is the oldest city in Sabah",
        ],
        answer: 1,
    },
    {
        question: "Which infrastructure development significantly boosted Kota Kinabalu’s economy?",
        choices: [
            "Railways",
            "International airports and ports",
            "Stadiums and theme parks",
            "Historical museums",
        ],
        answer: 1,
    },
    {
        question: "Which market supports fishermen, farmers, and artisans in Kota Kinabalu?",
        choices: [
            "Suria Sabah Shopping Mall",
            "FAMA State Farmers’ Market",
            "Kota Kinabalu Central Market",
            "Gaya Street Sunday Market",
        ],
        answer: 2,
    },
    {
        question: "What does the Sabah Foundation Building (Wisma Yayasan Sabah) symbolize?",
        choices: [
            "Cultural heritage",
            "Economic independence",
            "Progress and employment growth",
            "Tourism development",
        ],
        answer: 2,
    },
];

const questionEl = document.querySelector(".question");
const choicesEl = document.querySelector(".choices");
const nextBtn = document.getElementById("next");
const resultEl = document.getElementById("result");

let currentQuestionIndex = 0;
let score = 0;

function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;
    choicesEl.innerHTML = "";
    currentQuestion.choices.forEach((choice, index) => {
        const li = document.createElement("li");
        li.textContent = choice;
        li.dataset.index = index;
        li.addEventListener("click", () => checkAnswer(index, li));
        choicesEl.appendChild(li);
    });
}

function checkAnswer(selectedIndex, selectedEl) {
    const correctIndex = quizData[currentQuestionIndex].answer;
    const choices = choicesEl.children;

    Array.from(choices).forEach((choice, index) => {
        choice.removeEventListener("click", () => checkAnswer(index, choice));
        if (index === correctIndex) {
            choice.classList.add("correct");
        }
    });

    if (selectedIndex === correctIndex) {
        selectedEl.classList.add("correct");
        score++;
    } else {
        selectedEl.classList.add("wrong");
    }

    nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
        nextBtn.style.display = "none";
    } else {
        questionEl.textContent = "Quiz Completed!";
        choicesEl.innerHTML = "";
        resultEl.textContent = `You get ${score} out of ${quizData.length}`;
        nextBtn.style.display = "none";
    }
});

loadQuestion();