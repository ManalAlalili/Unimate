document.addEventListener("DOMContentLoaded", () => {

  const $ = id => document.getElementById(id);
  const form = $("gradeForm");

  let grades = readGrades();
  let editingId = null;

  function readGrades() {
    try {
      return JSON.parse(localStorage.getItem("unimateGrades")) || [];
    } catch {
      return [];
    }
  }

  function saveGrades() {
    localStorage.setItem(
      "unimateGrades",
      JSON.stringify(grades)
    );

    renderGrades();
  }

  function renderGrades() {

    const list = $("gradeList");
    list.replaceChildren();

    const count = grades.length;

    const average = count
      ? grades.reduce(
          (sum, grade) => sum + Number(grade.grade), 0
        ) / count
      : 0;

    const highest = count
      ? Math.max(...grades.map(grade => Number(grade.grade)))
      : 0;

    $("totalCourses").textContent = count;
    $("averageGrade").textContent = average.toFixed(1) + "%";
    $("highestGrade").textContent = highest.toFixed(1) + "%";

    $("progressBar").value = average;
    $("progressText").textContent = average.toFixed(1) + "%";

    if (!count) {
      $("motivationText").textContent =
        "Start by adding your first course!";
    } else if (average >= 90) {
      $("motivationText").textContent =
        "Excellent work — keep it up!";
    } else if (average >= 75) {
      $("motivationText").textContent =
        "Good progress. Keep working toward your goals.";
    } else {
      $("motivationText").textContent =
        "Every improvement counts. Keep practicing!";
    }

    $("emptyMessage").hidden = count > 0;

    grades.forEach(grade => {

      const row = document.createElement("tr");

      const nameCell = document.createElement("td");
      nameCell.textContent = grade.name;

      const gradeCell = document.createElement("td");
      gradeCell.textContent =
        Number(grade.grade).toFixed(2) + "%";

      const actionsCell = document.createElement("td");

      const editButton = document.createElement("button");
      editButton.className = "text-button";
      editButton.textContent = "Edit";

      editButton.onclick = () => startEdit(grade.id);

      const deleteButton = document.createElement("button");
      deleteButton.className = "text-button";
      deleteButton.textContent = "Delete";
      deleteButton.style.marginLeft = "6px";

      deleteButton.onclick = () => {

        if (confirm("Delete this course grade?")) {
          grades = grades.filter(item => item.id !== grade.id);
          saveGrades();
        }

      };

      actionsCell.append(editButton, deleteButton);

      row.append(
        nameCell,
        gradeCell,
        actionsCell
      );

      list.append(row);

    });
  }

  function resetForm() {

    form.reset();
    editingId = null;

    $("gradeFormTitle").textContent = "Add Course Grade";
    $("gradeSubmit").textContent = "Add Course";
    $("gradeCancel").hidden = true;
  }

  function startEdit(id) {

    const grade = grades.find(item => item.id === id);

    if (!grade) return;

    editingId = id;

    $("courseName").value = grade.name;
    $("courseGrade").value = grade.grade;

    $("gradeFormTitle").textContent = "Edit Course Grade";
    $("gradeSubmit").textContent = "Save Changes";
    $("gradeCancel").hidden = false;

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  form.addEventListener("submit", event => {

    event.preventDefault();

    const item = {
      id: editingId || String(Date.now()),
      name: $("courseName").value.trim(),
      grade: Number($("courseGrade").value)
    };

    if (
      !item.name ||
      !Number.isFinite(item.grade) ||
      item.grade < 0 ||
      item.grade > 100
    ) {
      $("message").textContent =
        "Enter a course name and a grade from 0 to 100.";

      return;
    }

    if (editingId) {
      grades = grades.map(grade =>
        grade.id === editingId ? item : grade
      );
    } else {
      grades.push(item);
    }

    saveGrades();
    resetForm();

    $("message").textContent =
      "Grade saved successfully.";
  });

  $("gradeCancel").addEventListener("click", resetForm);

  renderGrades();

}); 
