const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAll");
const checkbox = document.getElementById("checkbox");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let darkMode = JSON.parse(localStorage.getItem("darkMode")) || false;

// --- Modo Escuro/Claro ---
function toggleTheme() {
  document.body.classList.toggle("dark", checkbox.checked);
  localStorage.setItem("darkMode", checkbox.checked);
}

// Carrega tema salvo
if (darkMode) {
  checkbox.checked = true;
  document.body.classList.add("dark");
}

checkbox.addEventListener("change", toggleTheme);

// --- Tarefas ---
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.completed) li.classList.add("completed");

    li.addEventListener("click", () => toggleComplete(index));

    const del = document.createElement("button");
    del.textContent = "X";
    del.classList.add("delete-btn");
    del.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteTask(index);
    });

    li.appendChild(del);
    taskList.appendChild(li);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return alert("Digite uma tarefa!");
  tasks.push({ text, completed: false });
  taskInput.value = "";
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function clearAll() {
  if (confirm("Tem certeza que deseja limpar tudo?")) {
    tasks = [];
    renderTasks();
  }
}

addBtn.addEventListener("click", addTask);
clearAllBtn.addEventListener("click", clearAll);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

// Inicializa
renderTasks();
