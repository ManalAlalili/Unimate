document.addEventListener("DOMContentLoaded", () => {

  const $ = id => document.getElementById(id);
  const form = $("taskForm");

  let tasks = readTasks();
  let editingId = null;

  function readTasks() {
    try {
      return JSON.parse(localStorage.getItem("unimateTasks")) || [];
    } catch {
      return [];
    }
  }

  function saveTasks() {
    localStorage.setItem(
      "unimateTasks",
      JSON.stringify(tasks)
    );

    renderTasks();
  }

  function today() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function isOverdue(task) {
    return !task.completed && task.deadline < today();
  }

  function renderTasks() {

    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.length - completed;
    const overdue = tasks.filter(isOverdue).length;

    $("taskTotal").textContent = tasks.length;
    $("taskPending").textContent = pending;
    $("taskCompleted").textContent = completed;
    $("taskOverdue").textContent = overdue;

    const percentage = tasks.length
      ? Math.round((completed / tasks.length) * 100)
      : 0;

    $("taskPercentage").textContent = percentage + "%";

    $("taskProgressCircle").style.background =
      `conic-gradient(var(--purple) ${percentage * 3.6}deg, #ece9f4 0deg)`;

    $("taskProgressText").textContent = tasks.length
      ? `${completed} of ${tasks.length} tasks completed.`
      : "Complete your first task to get started!";

    $("taskToday").textContent =
      new Date().toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });

    let filtered = tasks.filter(task => {

      const searchText =
        `${task.name} ${task.course} ${task.notes}`.toLowerCase();

      return searchText.includes(
        $("taskSearch").value.toLowerCase()
      );
    });

    const filter = $("taskFilter").value;

    if (filter === "pending") {
      filtered = filtered.filter(task => !task.completed);
    }

    if (filter === "completed") {
      filtered = filtered.filter(task => task.completed);
    }

    if (filter === "overdue") {
      filtered = filtered.filter(isOverdue);
    }

    const sort = $("taskSort").value;

    if (sort === "deadline") {
      filtered.sort((a, b) =>
        a.deadline.localeCompare(b.deadline)
      );
    }

    if (sort === "newest") {
      filtered.sort((a, b) => b.created - a.created);
    }

    if (sort === "priority") {
      const rank = {
        High: 0,
        Medium: 1,
        Low: 2
      };

      filtered.sort((a, b) =>
        rank[a.priority] - rank[b.priority]
      );
    }

    const pendingList = $("pendingTaskList");
    const completedList = $("completedTaskList");

    pendingList.replaceChildren();
    completedList.replaceChildren();

    filtered.forEach(task => {

      const card = document.createElement("article");
      card.className = "task-item";

      if (task.completed) {
        card.classList.add("done");
      }

      const info = document.createElement("div");

      const title = document.createElement("h4");
      title.textContent = task.name;

      const meta = document.createElement("p");

      meta.textContent =
        `${task.course} · Due ${task.deadline} · ${task.priority} priority` +
        (isOverdue(task) ? " · OVERDUE" : "");

      const notes = document.createElement("p");
      notes.textContent = task.notes || "";

      info.append(title, meta, notes);

      const actions = document.createElement("div");
      actions.className = "item-actions";

      const toggleButton = document.createElement("button");

      toggleButton.textContent =
        task.completed ? "Undo" : "Complete";

      toggleButton.onclick = () => {
        task.completed = !task.completed;
        saveTasks();
      };

      const editButton = document.createElement("button");
      editButton.textContent = "Edit";
      editButton.onclick = () => startEdit(task.id);

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";
      deleteButton.className = "danger";

      deleteButton.onclick = () => {
        if (confirm("Delete this task?")) {
          tasks = tasks.filter(item => item.id !== task.id);
          saveTasks();
        }
      };

      actions.append(
        toggleButton,
        editButton,
        deleteButton
      );

      card.append(info, actions);

      if (task.completed) {
        completedList.append(card);
      } else {
        pendingList.append(card);
      }

    });

    if (!pendingList.children.length) {
      pendingList.innerHTML =
        '<p class="muted">No pending tasks.</p>';
    }

    if (!completedList.children.length) {
      completedList.innerHTML =
        '<p class="muted">No completed tasks.</p>';
    }
  }

  function resetForm() {
    form.reset();
    editingId = null;

    $("taskFormTitle").textContent = "Create a New Task";
    $("taskSubmit").textContent = "+ Add Task";
    $("taskCancel").hidden = true;
  }

  function startEdit(id) {

    const task = tasks.find(item => item.id === id);

    if (!task) return;

    editingId = id;

    $("taskName").value = task.name;
    $("taskCourse").value = task.course;
    $("taskDeadline").value = task.deadline;
    $("taskPriority").value = task.priority;
    $("taskNotes").value = task.notes;

    $("taskFormTitle").textContent = "Edit Task";
    $("taskSubmit").textContent = "Save Changes";
    $("taskCancel").hidden = false;

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  form.addEventListener("submit", event => {

    event.preventDefault();

    const oldTask = tasks.find(item => item.id === editingId);

    const task = {
      id: editingId || String(Date.now()),
      name: $("taskName").value.trim(),
      course: $("taskCourse").value.trim(),
      deadline: $("taskDeadline").value,
      priority: $("taskPriority").value,
      notes: $("taskNotes").value.trim(),
      completed: oldTask ? oldTask.completed : false,
      created: oldTask ? oldTask.created : Date.now()
    };

    if (editingId) {
      tasks = tasks.map(item =>
        item.id === editingId ? task : item
      );
    } else {
      tasks.push(task);
    }

    saveTasks();
    resetForm();

    $("taskMessage").textContent =
      "Task saved successfully.";
  });

  $("taskCancel").addEventListener("click", resetForm);

  ["taskSearch", "taskFilter", "taskSort"].forEach(id => {
    $(id).addEventListener("input", renderTasks);
    $(id).addEventListener("change", renderTasks);
  });

  renderTasks();

}); 
