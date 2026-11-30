
/*
    Name: Sara Alyassi
    Student ID: U23100998
*/

// ======================================
// UNIMATE TIMETABLE JAVASCRIPT
// ======================================

const form = document.getElementById("classForm");
const courseInput = document.getElementById("course");
const dayInput = document.getElementById("day");
const startInput = document.getElementById("startTime");
const endInput = document.getElementById("endTime");
const classroomInput = document.getElementById("classroom");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

let classes = [];

try {
    classes = JSON.parse(localStorage.getItem("timetableClasses") || "[]");
    if (!Array.isArray(classes)) classes = [];
} catch {
    classes = [];
}

let editingId = null;

function saveData() {
    localStorage.setItem("timetableClasses", JSON.stringify(classes));
}

function showMessage(text, color = "#dc6262") {
    message.textContent = text;
    message.style.color = color;
}

function validateInputs() {
    if (endInput.value <= startInput.value) {
        showMessage("⚠️ End time must be after start time.");
        return false;
    }

    const conflict = classes.some(item =>
        item.day === dayInput.value &&
        item.id !== editingId &&
        startInput.value < item.endTime &&
        endInput.value > item.startTime
    );

    if (conflict) {
        showMessage("⚠️ You already have a class at this time!");
        return false;
    }

    return true;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!validateInputs()) return;

    const classData = {
        id: editingId || Date.now(),
        course: courseInput.value.trim(),
        day: dayInput.value,
        startTime: startInput.value,
        endTime: endInput.value,
        classroom: classroomInput.value.trim()
    };

    if (editingId !== null) {
        const index = classes.findIndex(item => item.id === editingId);

        if (index === -1) return;

        classes[index] = classData;
        showMessage("✅ Class updated successfully!", "green");
    } else {
        classes.push(classData);
        showMessage("✅ Class added successfully!", "green");
    }

    saveData();
    displayTimetable();
    resetForm();
});

function displayTimetable() {
    days.forEach(day => {
        const container = document.getElementById(day);
        container.innerHTML = "";

        const dayClasses = classes
            .filter(item => item.day === day)
            .sort((a, b) => a.startTime.localeCompare(b.startTime));

        if (dayClasses.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty";
            empty.textContent = "No classes yet 📚";
            container.appendChild(empty);
        }

        dayClasses.forEach(item => {
            const card = document.createElement("div");
            card.className = "class-card";

            const title = document.createElement("h4");
            title.textContent = "📘 " + item.course;

            const time = document.createElement("p");
            time.textContent = `🕒 ${item.startTime} - ${item.endTime}`;

            const room = document.createElement("p");
            room.textContent = `📍 ${item.classroom || "Not specified"}`;

            const buttons = document.createElement("div");
            buttons.className = "card-buttons";

            const editBtn = document.createElement("button");
            editBtn.textContent = "✏️ Edit";
            editBtn.className = "edit-btn";
            editBtn.addEventListener("click", () => editClass(item.id));

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "🗑️ Delete";
            deleteBtn.className = "delete-btn";
            deleteBtn.addEventListener("click", () => deleteClass(item.id));

            buttons.append(editBtn, deleteBtn);
            card.append(title, time, room, buttons);
            container.appendChild(card);
        });
    });
}

function editClass(id) {
    const item = classes.find(c => c.id === id);
    if (!item) return;

    editingId = id;

    courseInput.value = item.course;
    dayInput.value = item.day;
    startInput.value = item.startTime;
    endInput.value = item.endTime;
    classroomInput.value = item.classroom;

    submitBtn.textContent = "💾 Update Class";
    formTitle.textContent = "✏️ Edit Class";
    cancelBtn.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteClass(id) {
    if (!confirm("Are you sure you want to delete this class?")) return;

    classes = classes.filter(item => item.id !== id);

    if (editingId === id) resetForm();

    saveData();
    displayTimetable();
    showMessage("🗑️ Class deleted successfully!", "green");
}

function resetForm() {
    form.reset();
    editingId = null;
    submitBtn.textContent = "➕ Add Class";
    formTitle.textContent = "➕ Add New Class";
    cancelBtn.hidden = true;
}

cancelBtn.addEventListener("click", resetForm);

displayTimetable(); 