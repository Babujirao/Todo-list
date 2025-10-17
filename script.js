const addBtn = document.getElementById("add-btn");
const taskInput = document.getElementById("task-input");
const timeInput = document.getElementById("time-input");
const taskList = document.getElementById("task-list");

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();
  const taskTime = timeInput.value;

  if (taskText === "") return alert("Enter a task!");

  const li = document.createElement("li");

  const taskInfo = document.createElement("div");
  taskInfo.className = "task-info";
  const spanTask = document.createElement("span");
  spanTask.textContent = taskText;
  const spanTime = document.createElement("small");
  spanTime.textContent = taskTime ? `⏰ ${taskTime}` : "";

  taskInfo.appendChild(spanTask);
  taskInfo.appendChild(spanTime);

  li.appendChild(taskInfo);

  li.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") {
      li.classList.toggle("completed");
    }
  });

  const btnContainer = document.createElement("div");
  btnContainer.className = "task-buttons";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit-btn";
  editBtn.addEventListener("click", () => editTask(li, spanTask, spanTime));

  const delBtn = document.createElement("button");
  delBtn.textContent = "Del";
  delBtn.className = "delete-btn";
  delBtn.addEventListener("click", () => li.remove());

  btnContainer.appendChild(editBtn);
  btnContainer.appendChild(delBtn);
  li.appendChild(btnContainer);

  taskList.appendChild(li);

  taskInput.value = "";
  timeInput.value = "";
}

function editTask(li, spanTask, spanTime) {
  const newTask = prompt("Edit task:", spanTask.textContent);
  const newTime = prompt("Edit time (HH:MM):", spanTime.textContent.replace("⏰ ", ""));

  if (newTask !== null) spanTask.textContent = newTask;
  if (newTime !== null && newTime !== "") spanTime.textContent = `⏰ ${newTime}`;
}

