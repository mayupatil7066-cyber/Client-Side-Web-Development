const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

document.getElementById("addTask").addEventListener("click", function () {
  const task = taskInput.value.trim();
  if (task === "") {
    alert("Please enter a task.");
    return;
  }

  const item = document.createElement("li");
  const taskText = document.createElement("span");
  taskText.textContent = task; // textContent safely displays user-entered text.
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", function () {
    item.remove();
  });

  item.append(taskText, deleteButton);
  taskList.appendChild(item);
  taskInput.value = "";
  taskInput.focus();
});
