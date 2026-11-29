
// =====================================
// UNIMATE - DASHBOARD JAVASCRIPT
// =====================================


// 1. PERSONALIZED WELCOME AND LIVE DATE

const welcomeMessage = document.getElementById("welcome-message");
const currentDate = document.getElementById("current-date");

const studentName = localStorage.getItem("studentName") || "Student";

if (welcomeMessage) {
    welcomeMessage.textContent = `Welcome, ${studentName}!`;
}

if (currentDate) {
    const today = new Date();

    currentDate.textContent = today.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}


// 2. MOTIVATIONAL QUOTES

const quotes = [
    "Believe in yourself and keep going!",
    "Your future is created by what you do today.",
    "Small progress is still progress.",
    "Success starts with showing up.",
    "Dream big, study hard, and achieve more!",
    "Every study session brings you closer to your goals."
];

const quoteButton = document.getElementById("quote-button");
const quoteText = document.getElementById("quote-text");

if (quoteButton && quoteText) {
    quoteButton.addEventListener("click", function () {

        const randomIndex = Math.floor(Math.random() * quotes.length);

        quoteText.textContent = quotes[randomIndex];

    });
}


// 3. STUDENT POINTS AND STUDY PROGRESS

let points = Number(localStorage.getItem("studentPoints")) || 250;
let progress = Number(localStorage.getItem("studyProgress")) || 60;
let completedSessions = Number(localStorage.getItem("completedSessions")) || 0;

const pointsDisplay = document.getElementById("points");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const progressContainer = document.getElementById("progress-container");

function updateDashboard() {

    if (pointsDisplay) {
        pointsDisplay.textContent = points;
    }

    if (progressText) {
        progressText.textContent = progress + "%";
    }

    if (progressFill) {
        progressFill.style.width = progress + "%";
    }

    if (progressContainer) {
        progressContainer.setAttribute("aria-valuenow", progress);
    }

    localStorage.setItem("studentPoints", points);
    localStorage.setItem("studyProgress", progress);
    localStorage.setItem("completedSessions", completedSessions);

}

updateDashboard();


// 4. COMPLETE A STUDY SESSION BUTTON

const progressSection = document.querySelector(".progress-section");

if (progressSection) {

    const studyButton = document.createElement("button");

    studyButton.textContent = "Complete a Study Session +20 XP";
    studyButton.className = "study-button";
    studyButton.type = "button";

    progressSection.appendChild(studyButton);

    studyButton.addEventListener("click", function () {

        points += 20;
        progress = Math.min(progress + 10, 100);
        completedSessions++;

        updateDashboard();
        updateBadges();

        alert("Great job! You earned 20 XP. Keep going!");

    });

}


// 5. ACHIEVEMENT BADGES

const badgeCount = document.getElementById("badge-count");

function updateBadges() {

    let unlockedBadges = 3;

    if (completedSessions >= 1) {
        unlockedBadges = 4;
    }

    if (completedSessions >= 3) {
        unlockedBadges = 5;
    }

    if (completedSessions >= 5) {
        unlockedBadges = 6;
    }

    if (badgeCount) {
        badgeCount.textContent = unlockedBadges;
    }

}

updateBadges();


// 6. PERSONALIZED GREETING HELPER

function changeStudentName(name) {

    const cleanName = name.trim();

    if (cleanName.length === 0) {
        alert("Please enter a valid name.");
        return;
    }

    localStorage.setItem("studentName", cleanName);

    if (welcomeMessage) {
        welcomeMessage.textContent = `Welcome, ${cleanName}!`;
    }

}
