// Global variables
let currentSlide = 1;
let quizData = {
    difficulty: null,
    currentQuestion: 0,
    answers: [],
    score: 0,
    startTime: null,
    questions: []
};

// Sample quiz questions
const sampleQuestions = {
    easy: [
        {
            question: "Résolvez l'équation: 2x + 5 = 15",
            options: ["x = 5", "x = 10", "x = 7.5", "x = 3"],
            correct: 0
        },
        {
            question: "Combien font 3 + 7?",
            options: ["9", "10", "11", "12"],
            correct: 1
        },
        {
            question: "Quelle est la racine carrée de 16?",
            options: ["2", "4", "6", "8"],
            correct: 1
        }
    ],
    medium: [
        {
            question: "Résolvez l'équation: 3x - 7 = 14",
            options: ["x = 5", "x = 6", "x = 7", "x = 8"],
            correct: 2
        },
        {
            question: "Calculez: (2x + 3)(x - 1)",
            options: ["2x² - 2x - 3", "2x² + x - 3", "2x² + x + 3", "2x² - x - 3"],
            correct: 1
        }
    ],
    hard: [
        {
            question: "Résolvez l'équation quadratique: x² - 5x + 6 = 0",
            options: ["x = 1, x = 6", "x = 2, x = 3", "x = -2, x = -3", "x = 0, x = 5"],
            correct: 1
        },
        {
            question: "Calculez la dérivée de f(x) = 3x² + 2x - 1",
            options: ["f'(x) = 6x + 2", "f'(x) = 3x + 2", "f'(x) = 6x", "f'(x) = 3x² + 2"],
            correct: 0
        }
    ]
};

// Onboarding functions
function nextSlide() {
    if (currentSlide < 3) {
        document.getElementById(`slide${currentSlide}`).classList.remove('active');
        currentSlide++;
        document.getElementById(`slide${currentSlide}`).classList.add('active');
        updateIndicators();
    }
}

function goToSlide(slideNumber) {
    document.getElementById(`slide${currentSlide}`).classList.remove('active');
    currentSlide = slideNumber;
    document.getElementById(`slide${currentSlide}`).classList.add('active');
    updateIndicators();
}

function updateIndicators() {
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        if (index + 1 === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

function goToLogin() {
    window.location.href = 'login.html';
}

// Login functions
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (email && password) {
        // Simulate login success
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('email', email);
        window.location.href = 'home.html';
    } else {
        alert('Veuillez remplir tous les champs');
    }
}

function showSignup() {
    // For now, just show an alert
    alert('Page d\'inscription à implémenter');
}

// Navigation functions
function goToHome() {
    window.location.href = 'home.html';
}

function goToCourses() {
    window.location.href = 'course-summary.html';
}

function goToQuiz() {
    window.location.href = 'quiz.html';
}

function goToProfile() {
    window.location.href = 'profile.html';
}

function goBack() {
    window.history.back();
}

// Home functions
function goToCourse(courseId) {
    localStorage.setItem('currentCourse', courseId);
    window.location.href = 'course-summary.html';
}

function analyzeFile() {
    const fileInput = document.getElementById('ai-file-input');
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        alert(`Analyse du fichier "${file.name}" en cours...\n\nCeci est une simulation - dans une vraie application, le fichier serait envoyé à une IA pour analyse.`);
    } else {
        alert('Veuillez d\'abord sélectionner un fichier');
    }
}

// Course summary functions
function toggleBookmark() {
    const bookmarkBtn = document.querySelector('.bookmark-btn');
    if (bookmarkBtn.textContent === '🔖') {
        bookmarkBtn.textContent = '🔒';
        alert('Cours ajouté aux favoris!');
    } else {
        bookmarkBtn.textContent = '🔖';
        alert('Cours retiré des favoris');
    }
}

function startQuiz() {
    window.location.href = 'quiz.html';
}

// Quiz functions
function startQuiz(difficulty) {
    quizData.difficulty = difficulty;
    quizData.currentQuestion = 0;
    quizData.answers = [];
    quizData.score = 0;
    quizData.startTime = new Date();
    
    // Load questions based on difficulty
    quizData.questions = sampleQuestions[difficulty] || sampleQuestions.easy;
    
    // Hide difficulty selection and show questions
    document.getElementById('difficulty-selection').style.display = 'none';
    document.getElementById('quiz-questions').style.display = 'block';
    
    // Update quiz info
    document.getElementById('total-questions').textContent = quizData.questions.length;
    
    // Start timer
    startTimer();
    
    // Load first question
    loadQuestion();
}

function loadQuestion() {
    const question = quizData.questions[quizData.currentQuestion];
    
    // Update question counter
    document.getElementById('current-question').textContent = quizData.currentQuestion + 1;
    
    // Update progress bar
    const progress = ((quizData.currentQuestion + 1) / quizData.questions.length) * 100;
    document.getElementById('quiz-progress').style.width = progress + '%';
    
    // Update question text
    document.getElementById('question-text').textContent = question.question;
    
    // Update answer options
    const optionsContainer = document.getElementById('answer-options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'answer-option';
        optionElement.onclick = () => selectAnswer(index);
        optionElement.innerHTML = `
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span class="option-text">${option}</span>
        `;
        optionsContainer.appendChild(optionElement);
    });
    
    // Reset submit button
    document.getElementById('submit-btn').disabled = true;
    quizData.selectedAnswer = null;
}

function selectAnswer(index) {
    // Remove previous selection
    document.querySelectorAll('.answer-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Add selection to clicked option
    document.querySelectorAll('.answer-option')[index].classList.add('selected');
    
    // Enable submit button
    document.getElementById('submit-btn').disabled = false;
    quizData.selectedAnswer = index;
}

function submitAnswer() {
    if (quizData.selectedAnswer === null) return;
    
    const question = quizData.questions[quizData.currentQuestion];
    const isCorrect = quizData.selectedAnswer === question.correct;
    
    // Store answer
    quizData.answers.push({
        question: question.question,
        selected: quizData.selectedAnswer,
        correct: question.correct,
        isCorrect: isCorrect
    });
    
    // Update score
    if (isCorrect) {
        quizData.score++;
    }
    
    // Update score display
    document.getElementById('current-score').textContent = quizData.score;
    
    // Move to next question or finish quiz
    quizData.currentQuestion++;
    
    if (quizData.currentQuestion < quizData.questions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function skipQuestion() {
    // Store as incorrect
    const question = quizData.questions[quizData.currentQuestion];
    quizData.answers.push({
        question: question.question,
        selected: null,
        correct: question.correct,
        isCorrect: false
    });
    
    // Move to next question
    quizData.currentQuestion++;
    
    if (quizData.currentQuestion < quizData.questions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    // Stop timer
    stopTimer();
    
    // Calculate results
    const totalTime = Math.floor((new Date() - quizData.startTime) / 1000);
    const accuracy = Math.round((quizData.score / quizData.questions.length) * 100);
    
    // Hide questions and show completion
    document.getElementById('quiz-questions').style.display = 'none';
    document.getElementById('quiz-completed').style.display = 'block';
    
    // Update completion screen
    document.getElementById('final-score').textContent = accuracy + '%';
    document.getElementById('correct-answers').textContent = quizData.score;
    document.getElementById('time-taken').textContent = formatTime(totalTime);
    document.getElementById('accuracy').textContent = accuracy + '%';
    
    // Update performance message
    let message = '';
    if (accuracy >= 90) {
        message = 'Excellent travail! Tu es un vrai champion!';
    } else if (accuracy >= 70) {
        message = 'Bon travail! Continue comme ça!';
    } else if (accuracy >= 50) {
        message = 'Pas mal! Tu peux faire mieux!';
    } else {
        message = 'Continue à t\'entraîner, tu vas progresser!';
    }
    document.getElementById('performance-message').textContent = message;
    
    // Save results to localStorage
    localStorage.setItem('lastQuizResults', JSON.stringify({
        score: accuracy,
        correctAnswers: quizData.score,
        totalQuestions: quizData.questions.length,
        time: totalTime,
        difficulty: quizData.difficulty,
        date: new Date().toISOString()
    }));
}

function reviewAnswers() {
    // For now, just show an alert
    alert('Page de révision des réponses à implémenter');
}

function goToResults() {
    window.location.href = 'results.html';
}

function startNewQuiz() {
    window.location.href = 'quiz.html';
}

function startDifficultQuiz() {
    window.location.href = 'quiz.html';
}

// Timer functions
let timerInterval;

function startTimer() {
    let seconds = 0;
    timerInterval = setInterval(() => {
        seconds++;
        document.querySelector('.timer').textContent = formatTime(seconds);
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Results functions
function shareResults() {
    const results = localStorage.getItem('lastQuizResults');
    if (results) {
        const data = JSON.parse(results);
        const shareText = `Je viens de scorer ${data.score}% au quiz Cervelo! 🧠✨`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Cervelo Quiz Results',
                text: shareText
            });
        } else {
            // Fallback - copy to clipboard
            navigator.clipboard.writeText(shareText);
            alert('Résultats copiés dans le presse-papiers!');
        }
    }
}

function goToLesson(topic) {
    alert(`Redirection vers la leçon sur ${topic}...`);
}

// Profile functions
function changeAvatar() {
    alert('Fonction de changement d\'avatar à implémenter');
}

function openSettings() {
    alert('Page des paramètres à implémenter');
}

function editProfile() {
    alert('Page de modification du profil à implémenter');
}

function changePassword() {
    alert('Page de changement de mot de passe à implémenter');
}

function notifications() {
    alert('Page des notifications à implémenter');
}

function logout() {
    if (confirm('Es-tu sûr de vouloir te déconnecter?')) {
        localStorage.removeItem('loggedIn');
        localStorage.removeItem('email');
        window.location.href = 'login.html';
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const loggedIn = localStorage.getItem('loggedIn');
    const currentPage = window.location.pathname.split('/').pop();
    
    // Redirect to login if not logged in and not on login/onboarding pages
    if (!loggedIn && currentPage !== 'index.html' && currentPage !== 'login.html') {
        window.location.href = 'login.html';
        return;
    }
    
    // Load user data on profile page
    if (currentPage === 'profile.html') {
        const email = localStorage.getItem('email');
        if (email) {
            document.getElementById('student-email').textContent = email;
        }
    }
    
    // Load results on results page
    if (currentPage === 'results.html') {
        loadResults();
    }
    
    // File input change handler
    const fileInput = document.getElementById('ai-file-input');
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const fileName = e.target.files[0]?.name || '';
            const uploadText = document.querySelector('.upload-text');
            if (uploadText && fileName) {
                uploadText.textContent = fileName;
            }
        });
    }
});

function loadResults() {
    const results = localStorage.getItem('lastQuizResults');
    if (results) {
        const data = JSON.parse(results);
        
        // Update score percentage
        document.getElementById('score-percentage').textContent = data.score + '%';
        
        // Update statistics
        document.getElementById('correct-count').textContent = data.correctAnswers;
        document.getElementById('incorrect-count').textContent = data.totalQuestions - data.correctAnswers;
        document.getElementById('time-spent').textContent = formatTime(data.time);
        document.getElementById('accuracy-rate').textContent = data.score + '%';
        
        // Update performance message
        let message = '';
        if (data.score >= 90) {
            message = 'Excellent travail! Tu maîtrises parfaitement ce sujet!';
        } else if (data.score >= 70) {
            message = 'Bon travail! Continue comme ça!';
        } else if (data.score >= 50) {
            message = 'Pas mal! Tu peux faire mieux!';
        } else {
            message = 'Continue à t\'entraîner, tu vas progresser!';
        }
        document.querySelector('.score-details p').textContent = message;
    }
}

// Utility functions
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.round(current);
    }, 16);
}

// Add smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add touch feedback for mobile
document.addEventListener('touchstart', function(e) {
    if (e.target.closest('button, .course-card, .answer-option, .nav-item')) {
        e.target.closest('button, .course-card, .answer-option, .nav-item').classList.add('touch-feedback');
    }
});

document.addEventListener('touchend', function(e) {
    if (e.target.closest('button, .course-card, .answer-option, .nav-item')) {
        setTimeout(() => {
            e.target.closest('button, .course-card, .answer-option, .nav-item').classList.remove('touch-feedback');
        }, 150);
    }
});

// Prevent zoom on double tap for mobile
let lastTouchEnd = 0;
document.addEventListener('touchend', function(e) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);
