
const taskForm = document.getElementById("taskForm");
const taskName = document.getElementById("taskName");
const taskCourse = document.getElementById("taskCourse");
const taskDeadline = document.getElementById("taskDeadline");
const taskPriority = document.getElementById("taskPriority");
const taskNotes = document.getElementById("taskNotes");
const taskCancel = document.getElementById("taskCancel");
const taskSubmit = document.getElementById("taskSubmit");

let tasks = [];
let editingTaskId = null;

try {
    tasks = JSON.parse(localStorage.getItem("unimateTasks") || "[]");
    if (!Array.isArray(tasks)) tasks = [];
} catch {
    tasks = [];
}

const today = new Date();
const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

document.getElementById("taskToday").textContent =
    "📅 " + today.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

function saveTasks() {
    localStorage.setItem("unimateTasks", JSON.stringify(tasks));
}

function isOverdue(task) {
    return !task.completed && task.deadline < todayString;
}

function updateStatistics() {
    const completed = tasks.filter(t => t.completed).length;
    const pending = tasks.length - completed;
    const overdue = tasks.filter(isOverdue).length;
    const percentage = tasks.length ?
        Math.round(completed / tasks.length * 100) : 0;

    document.getElementById("taskTotal").textContent = tasks.length;
    document.getElementById("taskPending").textContent = pending;
    document.getElementById("taskCompleted").textContent = completed;
    document.getElementById("taskOverdue").textContent = overdue;

    document.getElementById("taskPercentage").textContent = percentage + "%";

    document.getElementById("taskProgressCircle").style.background =
        `conic-gradient(#625cf0 ${percentage}%, #e8e7fa ${percentage}%)`;

    document.getElementById("taskProgressText").textContent =
        tasks.length ?
        `${completed} out of ${tasks.length} tasks completed. Keep going! 🎉` :
        "Complete your first task to get started!";
}

function showMessage(text) {
    document.getElementById("taskMessage").textContent = text;
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (taskDeadline.value < todayString) {
        showMessage("⚠️ Please choose today or a future deadline.");
        return;
    }

    const task = {
        id: editingTaskId || Date.now(),
        name: taskName.value.trim(),
        course: taskCourse.value.trim(),
        deadline: taskDeadline.value,
        priority: taskPriority.value,
        notes: taskNotes.value.trim(),
        completed: editingTaskId ?
            tasks.find(t => t.id === editingTaskId).completed : false
    };

    if (editingTaskId) {
        const index = tasks.findIndex(t => t.id === editingTaskId);
        tasks[index] = task;
        showMessage("✅ Task updated successfully!");
    } else {
        tasks.push(task);
        showMessage("🎉 Task added successfully!");
    }

    saveTasks();
    taskForm.reset();
    editingTaskId = null;
    taskSubmit.textContent = "➕ Add Task";
    taskCancel.hidden = true;
    document.getElementById("taskFormTitle").textContent = "➕ Create a New Task";

    displayTasks();
});

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    editingTaskId = id;
    taskName.value = task.name;
    taskCourse.value = task.course;
    taskDeadline.value = task.deadline;
    taskPriority.value = task.priority;
    taskNotes.value = task.notes;

    taskSubmit.textContent = "💾 Update Task";
    taskCancel.hidden = false;
    document.getElementById("taskFormTitle").textContent = "✏️ Edit Task";

    window.scrollTo({top: 0, behavior: "smooth"});
}

function deleteTask(id) {
    if (!confirm("Delete this task?")) return;

    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    displayTasks();
    showMessage("🗑️ Task deleted.");
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    task.completed = !task.completed;
    saveTasks();
    displayTasks();

    showMessage(task.completed ?
        "🎉 Great job! Task completed!" :
        "Task moved back to pending.");
}

function displayTaskCard(task) {
    const card = document.createElement("div");
    card.className = "task-item" + (task.completed ? " completed" : "");

    const title = document.createElement("h4");
    title.textContent = "📝 " + task.name;

    const course = document.createElement("p");
    course.textContent = "📚 " + task.course;

    const deadline = document.createElement("p");
    deadline.textContent = "📅 Deadline: " + task.deadline;

    const priority = document.createElement("p");
    priority.className = "priority-" + task.priority.toLowerCase();
    priority.textContent = "⚡ Priority: " + task.priority;

    const notes = document.createElement("p");
    notes.textContent = task.notes ? "💬 " + task.notes : "";

    const complete = document.createElement("button");
    complete.className = "complete-task";
    complete.textContent = task.completed ? "↩ Undo" : "✅ Complete";
    complete.addEventListener("click", () => toggleTask(task.id));

    const edit = document.createElement("button");
    edit.textContent = "✏️ Edit";
    edit.addEventListener("click", () => editTask(task.id));

    const remove = document.createElement("button");
    remove.className = "delete-task";
    remove.textContent = "🗑️ Delete";
    remove.addEventListener("click", () => deleteTask(task.id));

    card.append(title, course, deadline, priority, notes, complete, edit, remove);
    return card;
}

function displayTasks() {
    const pendingList = document.getElementById("pendingTaskList");
    const completedList = document.getElementById("completedTaskList");

    pendingList.innerHTML = "";
    completedList.innerHTML = "";

    const search = document.getElementById("taskSearch").value.toLowerCase();
    const filter = document.getElementById("taskFilter").value;
    const sort = document.getElementById("taskSort").value;

    let filtered = tasks.filter(t =>
        t.name.toLowerCase().includes(search) ||
        t.course.toLowerCase().includes(search)
    );

    if (filter === "pending") filtered = filtered.filter(t => !t.completed);
    if (filter === "completed") filtered = filtered.filter(t => t.completed);
    if (filter === "overdue") filtered = filtered.filter(isOverdue);

    const priorityOrder = {High: 1, Medium: 2, Low: 3};

    filtered.sort((a, b) => {
        if (sort === "priority") {
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        if (sort === "newest") return b.id - a.id;
        return a.deadline.localeCompare(b.deadline);
    });

    filtered.forEach(task => {
        const card = displayTaskCard(task);
        if (task.completed) {
            completedList.appendChild(card);
        } else {
            pendingList.appendChild(card);
        }
    });

    if (!pendingList.children.length) {
        pendingList.textContent = "No pending tasks. 🎉";
    }

    if (!completedList.children.length) {
        completedList.textContent = "No completed tasks yet. 💪";
    }

    updateStatistics();
}

["taskSearch", "taskFilter", "taskSort"].forEach(id => {
    document.getElementById(id).addEventListener("input", displayTasks);
    document.getElementById(id).addEventListener("change", displayTasks);
});

taskCancel.addEventListener("click", function() {
    taskForm.reset();
    editingTaskId = null;
    taskSubmit.textContent = "➕ Add Task";
    taskCancel.hidden = true;
    document.getElementById("taskFormTitle").textContent = "➕ Create a New Task";
});

displayTasks(); 
