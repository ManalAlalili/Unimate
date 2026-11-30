document.addEventListener("DOMContentLoaded", () => {

  function getData(key) {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  }

  const tasks = getData("unimateTasks");
  const classes = getData("unimateTimetable");
  const grades = getData("unimateGrades");

  const completed = tasks.filter(task => task.completed).length;

  const average = grades.length
    ? grades.reduce((sum, grade) => sum + Number(grade.grade), 0) / grades.length
    : null;

  const dateElement = document.getElementById("dashboardDate");

  if (dateElement) {
    dateElement.textContent = new Date().toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  document.getElementById("dashboardTaskCount").textContent =
    `${tasks.length} task${tasks.length === 1 ? "" : "s"}`;

  document.getElementById("dashboardCompleted").textContent = completed;
  document.getElementById("dashboardClasses").textContent = classes.length;
  document.getElementById("dashboardCourses").textContent = grades.length;

  document.getElementById("dashboardAverage").textContent =
    average === null ? "No grades yet" : `${average.toFixed(1)}% average`;

}); 
