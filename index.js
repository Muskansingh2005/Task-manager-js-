let userInput = document.getElementById("taskInput");
let addTaskBtn = document.querySelector(".add-task");
let list = document.querySelector(".task-list");
let prioritySelect = document.getElementById("priority");
let searchInput = document.getElementById("search");
let searchBtn = document.querySelector(".search-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ADD TASK
addTaskBtn.addEventListener("click", function () {
  let value = userInput.value.trim();
  let priority = prioritySelect.value;

  if (value === "") {
    alert("Please enter a task");
    return;
  }
  tasks.push({
    text: value,
    priority: priority,
    completed: false,
  });

  saveTasks();
  renderTasks();

  userInput.value = "";
  prioritySelect.value = "medium";
});

// RENDER TASKS
function renderTasks(taskArray = tasks) {
  list.innerHTML = "";

  taskArray.forEach((task) => {
    let li = document.createElement("li");
    li.textContent = `${task.text} (${task.priority})`;

    let delBtn = document.createElement("button");
    delBtn.textContent = "❌";

    delBtn.addEventListener("click", function () {
      tasks = tasks.filter((t) => t !== task);
      saveTasks();
      renderTasks();
    });

    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

// SAVE TO LOCAL STORAGE
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// SEARCH (MATCHED TASKS MOVE TO TOP)
function searchTasks() {
  let searchValue = searchInput.value.toLowerCase();

  if (searchValue === "") {
    renderTasks();
    return;
  }

  let matchedTasks = [];
  let otherTasks = [];
  tasks.forEach((task) => {
    if (task.text.toLowerCase().includes(searchValue)) {
      matchedTasks.push(task);
    } else {
      otherTasks.push(task);
    }
  });
 if(matchedTasks.length === 0){
    alert("❌Task not fount");
    return;
 }

  renderTasks([...matchedTasks, ...otherTasks]);
}

// SEARCH EVENTS
searchInput.addEventListener("input", searchTasks);
searchBtn.addEventListener("click", searchTasks);

// INITIAL LOAD
renderTasks();
let themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

document.getElementById("completedtask").addEventListener("click", function(){
  let completedTasks = tasks.filter(task => task.complted == true);
  renderTasks(completedTasks);
});

document.getElementById("Alltask").addEventListener("click", function () {
  renderTasks(tasks);
});