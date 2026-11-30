
// ======================================
// UNIMATE DASHBOARD JAVASCRIPT
// ======================================

const quotes = [
    "Small steps every day lead to big achievements. 💜",
    "Believe in yourself and your abilities. 🌟",
    "Your future is created by what you do today. 🎓",
    "Don't stop until you are proud. 🏆",
    "Success starts with consistency. 🔥",
    "Every expert was once a beginner. 📚",
    "You are capable of amazing things. ✨"
];

const quoteText = document.getElementById("quote-text");
const quoteButton = document.getElementById("quote-button");

quoteButton.addEventListener("click", function () {
    const currentQuote = quoteText.textContent;
    let newQuote;

    do {
        newQuote = quotes[Math.floor(Math.random() * quotes.length)];
    } while (newQuote === currentQuote);

    quoteText.textContent = newQuote;
});

// Display current date
document.getElementById("current-date").textContent =
    new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

// Weekly progress
const progressButton = document.getElementById("progress-button");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");

let progress = Number(localStorage.getItem("weeklyProgress")) || 0;

function updateProgress() {
    progressFill.style.width = progress + "%";
    progressText.textContent = progress + "%";
    localStorage.setItem("weeklyProgress", progress);
}

progressButton.addEventListener("click", function () {
    progress = Math.min(progress + 10, 100);
    updateProgress();

    if (progress === 100) {
        alert("Amazing! You completed your weekly progress goal! 🏆");
    }
});

updateProgress();

// Display saved timetable classes
function showUpcomingClasses() {
    const container = document.getElementById("upcomingClasses");
    const classes = JSON.parse(
        localStorage.getItem("timetableClasses") || "[]"
    );

    container.innerHTML = "";

    if (classes.length === 0) {
        container.textContent = "No classes added yet. 📅";
        return;
    }

    classes.slice(0, 4).forEach(item => {
        const p = document.createElement("p");
        p.textContent =
            `${item.course} - ${item.day}, ${item.startTime}`;
        container.appendChild(p);
    });
}

// Display saved tasks
function showUpcomingDeadlines() {
    const container = document.getElementById("upcomingDeadlines");
    const tasks = JSON.parse(
        localStorage.getItem("unimateTasks") || "[]"
    );

    container.innerHTML = "";

    const pending = tasks
        .filter(task => !task.completed)
        .sort((a, b) => a.deadline.localeCompare(b.deadline))
        .slice(0, 4);

    if (pending.length === 0) {
        container.textContent = "No pending deadlines. 🎉";
        return;
    }

    pending.forEach(task => {
        const p = document.createElement("p");
        p.textContent = `${task.name} - ${task.deadline}`;
        container.appendChild(p);
    });
}

showUpcomingClasses();
showUpcomingDeadlines();
