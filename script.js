localStorage.removeItem("tasks");   // clears old overdue tasks once

let tasks = [
  { text: "Complete DBMS assignment", done: false, due: "2026-05-30T18:00" },
  { text: "Client meeting", done: false, due: "2026-05-01T15:00" },
  { text: "Gym workout", done: false, due: "2026-05-02T06:00" },
  { text: "Doctor appointment", done: false, due: "2026-05-03T11:00" },
  { text: "Submit project report", done: false, due: "2026-05-05T23:59" }
];

let filter = "all";

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  let text = document.getElementById("task-input").value;
  let due = document.getElementById("due-input").value;

  if (!text) return;

  tasks.unshift({
    text: text,
    done: false,
    due: due
  });

  save();
  render();
}

function formatDate(dateStr) {
  let d = new Date(dateStr);
  return d.toLocaleString();
}

function isOverdue(task) {
  return task.due && !task.done && new Date(task.due) < new Date();
}

function toggleTask(i) {
  tasks[i].done = !tasks[i].done;
  save();
  render();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  save();
  render();
}

function setFilter(f, btn) {
  filter = f;
  document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  render();
}

function render() {
  let list = document.getElementById("task-list");
  list.innerHTML = "";

  let filtered = tasks.filter(t => {
    if (filter === "done") return t.done;
    if (filter === "pending") return !t.done;
    if (filter === "overdue") return isOverdue(t);
    return true;
  });

  filtered.forEach((t, i) => {
    let div = document.createElement("div");

    div.className = "task " +
      (t.done ? "done " : "") +
      (isOverdue(t) ? "overdue" : "");

    div.innerHTML = `
      <div onclick="toggleTask(${i})">
        <strong>${t.text}</strong><br>
        <small>⏰ ${formatDate(t.due)}</small>
      </div>
      <button class="del" onclick="deleteTask(${i})">X</button>
    `;

    list.appendChild(div);
  });
}
render();