// Quiz data
const quizData = [
    {
        question: "Solve for x: 2x + 5 = 15",
        options: ["x = 5", "x = 10", "x = 7.5", "x = 20"],
        answer: 0
    },
    {
        question: "Simplify: 3(x + 4) - 2x",
        options: ["x + 12", "5x + 4", "x + 4", "3x + 12"],
        answer: 0
    },
    {
        question: "What is the slope of the line y = -2x + 7?",
        options: ["-2", "2", "7", "-7"],
        answer: 0
    },
    {
        question: "Factor: x² - 9",
        options: ["(x+3)(x-3)", "(x-3)²", "(x+3)²", "(x+9)(x-1)"],
        answer: 0
    },
    {
        question: "Solve the system: y = 2x + 1 and y = -x + 7",
        options: ["(2,5)", "(5,2)", "(3,7)", "(1,3)"],
        answer: 0
    }
];

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const questionNumberEl = document.getElementById('question-number');
const scoreEl = document.getElementById('score');
const finalScoreEl = document.getElementById('final-score');

// Quiz state
let currentQuestion = 0;
let score = 0;
let selectedOption = null;

// Initialize the quiz
function initQuiz() {
    currentQuestion = 0;
    score = 0;
    updateScore();
    showQuestion();
}

// Show question
function showQuestion() {
    const question = quizData[currentQuestion];
    questionEl.textContent = question.question;
    
    // Update question number
    questionNumberEl.textContent = `Question ${currentQuestion + 1}/${quizData.length}`;
    
    // Clear previous options
    optionsEl.innerHTML = '';
    
    // Create options
    question.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.classList.add('option');
        optionEl.textContent = option;
        optionEl.addEventListener('click', () => selectOption(optionEl, index));
        optionsEl.appendChild(optionEl);
    });
    
    // Hide next button until an option is selected
    nextBtn.classList.add('hidden');
    selectedOption = null;
}

// Select an option
function selectOption(optionEl, index) {
    // Remove selected class from all options
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Add selected class to clicked option
    optionEl.classList.add('selected');
    selectedOption = index;
    
    // Show next button
    nextBtn.classList.remove('hidden');
    
    // Check if answer is correct
    const isCorrect = index === quizData[currentQuestion].answer;
    
    // Show feedback
    if (isCorrect) {
        optionEl.classList.add('correct');
    } else {
        optionEl.classList.add('wrong');
        // Show correct answer
        document.querySelectorAll('.option')[quizData[currentQuestion].answer].classList.add('correct');
    }
    
    // Disable all options
    document.querySelectorAll('.option').forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
    
    // Update score if correct
    if (isCorrect) {
        score++;
        updateScore();
    }
}

// Update score display
function updateScore() {
    scoreEl.textContent = `Score: ${score}`;
}

// Show next question or results
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < quizData.length) {
        showQuestion();
    } else {
        showResults();
    }
}

// Show results
function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    finalScoreEl.textContent = score;
}

// Event Listeners
startBtn.addEventListener('click', () => {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    initQuiz();
});

nextBtn.addEventListener('click', nextQuestion);

restartBtn.addEventListener('click', () => {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
});

// Start with the first screen
startScreen.classList.remove('hidden');
