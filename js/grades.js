// Grade Tracker: Manage subjects, calculate grades, and save academic progress

const gradeForm = document.getElementById("gradeForm");
const subjectInput = document.getElementById("subjectName");
const gradeInput = document.getElementById("gradeValue");
const gradeCancel = document.getElementById("gradeCancel");
const gradeSubmit = document.getElementById("gradeSubmit");

let grades = [];
let editingGradeId = null;

try {
    grades = JSON.parse(localStorage.getItem("unimateGrades") || "[]");
    if (!Array.isArray(grades)) grades = [];
} catch {
    grades = [];
}

function saveGrades() {
    localStorage.setItem("unimateGrades", JSON.stringify(grades));
}

gradeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = subjectInput.value.trim();
    const value = Number(gradeInput.value);

    if (!name || !Number.isFinite(value) || value < 0 || value > 100) {
        alert("Please enter a subject and a grade between 0 and 100.");
        return;
    }

    const duplicate = grades.some(g =>
        g.name.toLowerCase() === name.toLowerCase() &&
        g.id !== editingGradeId
    );

    if (duplicate) {
        alert("This subject already exists.");
        return;
    }

    if (editingGradeId !== null) {
        const index = grades.findIndex(g => g.id === editingGradeId);
        grades[index].name = name;
        grades[index].value = value;
    } else {
        grades.push({
            id: Date.now(),
            name,
            value
        });
    }

    saveGrades();
    gradeForm.reset();
    editingGradeId = null;
    gradeSubmit.textContent = "Add Grade";
    gradeCancel.hidden = true;
    displayGrades();
});

function editGrade(id) {
    const grade = grades.find(g => g.id === id);
    if (!grade) return;

    editingGradeId = id;
    subjectInput.value = grade.name;
    gradeInput.value = grade.value;
    gradeSubmit.textContent = "Update Grade";
    gradeCancel.hidden = false;

    window.scrollTo({top: 0, behavior: "smooth"});
}

function deleteGrade(id) {
    if (!confirm("Are you sure you want to delete this grade?")) return;

    grades = grades.filter(g => g.id !== id);
    saveGrades();
    displayGrades();
}

function displayGrades() {
    const container = document.getElementById("gradesContainer");
    container.innerHTML = "";

    const count = grades.length;
    const average = count ?
        grades.reduce((sum, g) => sum + g.value, 0) / count : 0;

    const best = count ?
        Math.max(...grades.map(g => g.value)) : 0;

    document.getElementById("subjectCount").textContent = count;
    document.getElementById("averageGrade").textContent =
        average.toFixed(1) + "%";
    document.getElementById("bestGrade").textContent =
        best.toFixed(1) + "%";

    if (count === 0) {
        container.textContent = "No grades added yet. Start tracking! 📚";
        return;
    }

    grades.forEach(grade => {
        const card = document.createElement("div");
        card.className = "grade-item";

        const title = document.createElement("h3");
        title.textContent = "📘 " + grade.name;

        const value = document.createElement("p");
        value.textContent = grade.value.toFixed(1) + "%";

        const bar = document.createElement("div");
        bar.className = "grade-bar";

        const fill = document.createElement("div");
        fill.className = "grade-bar-fill";
        fill.style.width = grade.value + "%";

        bar.appendChild(fill);

        const status = document.createElement("p");
        status.textContent =
            grade.value >= 90 ? "🌟 Excellent" :
            grade.value >= 80 ? "👏 Very Good" :
            grade.value >= 70 ? "👍 Good" :
            grade.value >= 60 ? "💪 Keep Improving" :
            "📖 More Practice Needed";

        const edit = document.createElement("button");
        edit.textContent = "✏️ Edit";
        edit.addEventListener("click", () => editGrade(grade.id));

        const remove = document.createElement("button");
        remove.className = "delete-grade";
        remove.textContent = "🗑️ Delete";
        remove.addEventListener("click", () => deleteGrade(grade.id));

        card.append(title, value, bar, status, edit, remove);
        container.appendChild(card);
    });
}

gradeCancel.addEventListener("click", function() {
    gradeForm.reset();
    editingGradeId = null;
    gradeSubmit.textContent = "Add Grade";
    gradeCancel.hidden = true;
});

displayGrades();
