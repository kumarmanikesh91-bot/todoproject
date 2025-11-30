// Select elements
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

// Load saved todos from localStorage
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Render existing todos on page load
todos.forEach(renderTodo);

// Handle form submit (add new task)
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const text = input.value.trim();
  if (text === "") return;

  const newTodo = {
    id: Date.now(),
    text,
    completed: false
  };

  todos.push(newTodo);
  saveTodos();
  renderTodo(newTodo);

  input.value = "";
});

// Render a single todo item
function renderTodo(todo) {
  const li = document.createElement("li");
  li.className = "todo-item";
  li.dataset.id = todo.id;

  const left = document.createElement("div");
  left.className = "todo-left";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "todo-checkbox";
  checkbox.checked = todo.completed;

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = todo.text;
  if (todo.completed) {
    span.classList.add("completed");
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";

  left.appendChild(checkbox);
  left.appendChild(span);

  li.appendChild(left);
  li.appendChild(deleteBtn);

  list.appendChild(li);

  // Toggle complete
  checkbox.addEventListener("change", () => {
    todo.completed = checkbox.checked;
    span.classList.toggle("completed", todo.completed);
    saveTodos();
  });

  // Delete todo
  deleteBtn.addEventListener("click", () => {
    todos = todos.filter((t) => t.id !== todo.id);
    li.remove();
    saveTodos();
  });
}

// Save todos to localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}
