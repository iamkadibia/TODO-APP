"use strict";

// DOM elements
const taskInput = document.getElementById("text-input");
const btnAddTask = document.getElementById("add-button");
const todoList = document.getElementById("todo-list");

// Load task from local storage or start with an empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// let taskId = 0;

function renderTasks() {
  todoList.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task";
    li.dataset.id = task.id;

    li.innerHTML = `
    <input type="checkbox" id="todo-${task.id}" ${task.completed ? 'checked' : ''} />
    
    <label class="custom-checkbox" for="todo-${task.id}">
    <svg
    xmlns="http://www.w3.org/2000/svg"
    height="24px"
    viewBox="0 -960 960 960"
        width="24px"
        fill="transparent"
        >
        <path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" />
        </svg>
        </label>
        
        <label class="todo-text" for="todo-${task.id}">
        ${task.text}
      </label>
      
      <button class="del-btn">
        <svg
        xmlns="http://www.w3.org/2000/svg"
        height="24px"
        viewBox="0 -960 960 960"
        width="24px"
        fill="var(--secondary-color)"
        >
        <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
        />
        </svg>
        </button>
        `;

    todoList.appendChild(li);
  });
}

// Save task
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// addTask
function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText) {
    alert("You must enter a task");
    return;
  }

  const task = {
    id: Date.now(),
    text: taskText,
    completed: false
  };

  tasks.push(task);
  saveTasks();
  renderTasks();
  
  taskInput.value = "";
}

// Remove task
function removeTask(e) {
  if (!e.target.closest('.del-btn')) return;

  const li = e.target.closest("li");
  const id = Number(li.dataset.id);

  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

todoList.addEventListener('change', function(e) {
  if (e.target.type === 'checkbox') {
    const id = Number(e.target.closest('li').dataset.id);
    const task = tasks.find(t => t.id === id);

    if (task) {
      task.completed = e.target.checked;
      saveTasks();
    }
  }
})

btnAddTask.addEventListener('click', addTask);
todoList.addEventListener('click', removeTask);
taskInput.addEventListener('keydown', function (e) {
  if (e.key === "Enter" && !e.shiftKey) {
    addTask()
    e.preventDefault();
  }
})

renderTasks();