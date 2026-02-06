const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoDate = document.getElementById("todo-date");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all-btn");
const filterBtn = document.getElementById("filter-btn");

let todos = [];
let isFiltered = false;

// View Controller
function updateView() {
  if (isFiltered) {
    const sorted = [...todos].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );
    renderTodos(sorted);
  } else {
    renderTodos(todos);
  }
}

// Add TODO
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (todoInput.value.trim() === "" || todoDate.value === "") {
    alert("Please fill in both task and date");
    return;
  }

  todos.push({
    task: todoInput.value.trim(),
    date: todoDate.value
  });

  todoInput.value = "";
  todoDate.value = "";

  updateView();
});

// Render TODOS
function renderTodos(data) {
  todoList.innerHTML = "";

  if (data.length === 0) {
    todoList.innerHTML = `
      <tr>
        <td colspan="3" class="empty">No task found</td>
      </tr>
    `;
    return;
  }

  data.forEach((todo) => {
    const tr = document.createElement("tr");

    const taskTd = document.createElement("td");
    taskTd.textContent = todo.task;

    const dateTd = document.createElement("td");
    dateTd.textContent = todo.date;

    const actionTd = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";

    // delete berdasarkan reference object
    deleteBtn.addEventListener("click", () => {
      todos = todos.filter(t => t !== todo);
      updateView();
    });

    actionTd.appendChild(deleteBtn);
    tr.appendChild(taskTd);
    tr.appendChild(dateTd);
    tr.appendChild(actionTd);

    todoList.appendChild(tr);
  });
}

// Delete All
deleteAllBtn.addEventListener("click", () => {
  if (todos.length === 0) return;
  todos = [];
  updateView();
});

// Filter By Date
filterBtn.addEventListener("click", () => {
  isFiltered = !isFiltered;

  filterBtn.textContent = isFiltered
    ? "Clear Filter"
    : "Filter by date";

  updateView();
});