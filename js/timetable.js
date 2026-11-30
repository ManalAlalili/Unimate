document.addEventListener("DOMContentLoaded", () => {

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday"
  ];

  const $ = id => document.getElementById(id);

  const form = $("classForm");
  const message = $("message");

  let classes = readClasses();
  let editingId = null;

  function readClasses() {
    try {
      return JSON.parse(localStorage.getItem("unimateTimetable")) || [];
    } catch {
      return [];
    }
  }

  function saveClasses() {
    localStorage.setItem(
      "unimateTimetable",
      JSON.stringify(classes)
    );

    renderClasses();
  }

  function renderClasses() {

    days.forEach(day => {
      $(day).replaceChildren();
    });

    classes
      .slice()
      .sort((a, b) => a.start.localeCompare(b.start))
      .forEach(item => {

        const host = $(item.day);

        if (!host) return;

        const card = document.createElement("article");
        card.className = "class-card";

        const name = document.createElement("strong");
        name.textContent = item.course;

        const time = document.createElement("small");
        time.textContent = `${item.start} – ${item.end}`;

        const room = document.createElement("small");
        room.textContent = item.classroom
          ? `Room: ${item.classroom}`
          : "Room not specified";

        const actions = document.createElement("div");
        actions.className = "item-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.onclick = () => startEdit(item.id);

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.className = "danger";

        deleteButton.onclick = () => {
          if (confirm("Delete this class?")) {
            classes = classes.filter(c => c.id !== item.id);
            saveClasses();
          }
        };

        actions.append(editButton, deleteButton);
        card.append(name, time, room, actions);
        host.append(card);
      });

    days.forEach(day => {
      if (!$(day).children.length) {
        const empty = document.createElement("p");
        empty.className = "empty";
        empty.textContent = "No classes";
        $(day).append(empty);
      }
    });
  }

  function resetForm() {
    form.reset();
    editingId = null;

    $("formTitle").textContent = "Add New Class";
    $("submitBtn").textContent = "Add Class";
    $("cancelBtn").hidden = true;
  }

  function startEdit(id) {

    const item = classes.find(c => c.id === id);

    if (!item) return;

    editingId = id;

    $("course").value = item.course;
    $("day").value = item.day;
    $("startTime").value = item.start;
    $("endTime").value = item.end;
    $("classroom").value = item.classroom;

    $("formTitle").textContent = "Edit Class";
    $("submitBtn").textContent = "Save Changes";
    $("cancelBtn").hidden = false;

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  form.addEventListener("submit", event => {

    event.preventDefault();

    const item = {
      id: editingId || String(Date.now()),
      course: $("course").value.trim(),
      day: $("day").value,
      start: $("startTime").value,
      end: $("endTime").value,
      classroom: $("classroom").value.trim()
    };

    if (item.end <= item.start) {
      message.textContent = "End time must be later than start time.";
      message.style.color = "var(--red)";
      return;
    }

    const conflict = classes.some(c =>
      c.id !== editingId &&
      c.day === item.day &&
      item.start < c.end &&
      item.end > c.start
    );

    if (conflict) {
      message.textContent =
        "This class overlaps with another class on the same day.";

      message.style.color = "var(--red)";
      return;
    }

    if (editingId) {
      classes = classes.map(c =>
        c.id === editingId ? item : c
      );
    } else {
      classes.push(item);
    }

    saveClasses();
    resetForm();

    message.textContent = "Class saved successfully.";
    message.style.color = "var(--green)";
  });

  $("cancelBtn").addEventListener("click", resetForm);

  $("clearSchedule").addEventListener("click", () => {

    if (
      classes.length &&
      confirm("Clear your entire timetable?")
    ) {
      classes = [];
      saveClasses();
      resetForm();
    }

  });

  renderClasses();

});
 
