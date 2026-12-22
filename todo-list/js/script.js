const STORAGE_KEY = "todo-tasks";
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const counter = document.getElementById("counter");
const errorBox = document.getElementById("form-error");
const emptyMessage = document.getElementById("empty");
const filterButtons = document.querySelectorAll("[data-filter]");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function render() {
  list.textContent = "";
  const visible = tasks.filter((task) =>
    currentFilter === "all" || (currentFilter === "done") === task.done
  );

  visible.forEach((task) => {
    const item = document.createElement("li");
    item.dataset.id = task.id;
    item.classList.toggle("done", task.done);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = "task-" + task.id;
    checkbox.checked = task.done;

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = task.text; // textContent évite d'injecter du HTML

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete";
    remove.textContent = "✕";
    remove.setAttribute("aria-label", "Supprimer la tâche " + task.text);

    item.append(checkbox, label, remove);
    list.append(item);
  });

  const remaining = tasks.filter((task) => !task.done).length;
  counter.textContent = remaining + (remaining > 1 ? " tâches restantes" : " tâche restante");
  emptyMessage.hidden = visible.length > 0;
  filterButtons.forEach((button) =>
    button.classList.toggle("active", button.dataset.filter === currentFilter)
  );
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // la touche Entrée déclenche aussi ce submit
  const text = input.value.trim();
  if (text === "") {
    errorBox.textContent = "Écrivez une tâche avant de l'ajouter.";
    return;
  }
  errorBox.textContent = "";
  tasks.push({ id: Date.now(), text, done: false });
  input.value = "";
  saveTasks();
  render();
});

list.addEventListener("click", (event) => {
  const id = Number(event.target.closest("li")?.dataset.id);
  if (event.target.classList.contains("delete")) {
    tasks = tasks.filter((task) => task.id !== id);
  } else if (event.target.type === "checkbox") {
    const task = tasks.find((t) => t.id === id);
    task.done = event.target.checked;
  } else {
    return;
  }
  saveTasks();
  render();
});

filterButtons.forEach((button) =>
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  })
);

render();
