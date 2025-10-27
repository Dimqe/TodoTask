function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value;

  if (taskText.trim() === "") {
    alert("Будь ласка, введіть завдання!");
    return;
  }

  const li = document.createElement("li");

  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;

  const buttonsContainer = document.createElement("div");

  const completeButton = document.createElement("button");
  completeButton.textContent = "✓";

  completeButton.onclick = function () {
    taskSpan.classList.toggle("completed");
  };

  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove";
  removeButton.classList.add("remove-btn");

  removeButton.onclick = function () {
    li.remove();
  };

  buttonsContainer.appendChild(completeButton);
  buttonsContainer.appendChild(removeButton);

  li.appendChild(taskSpan);
  li.appendChild(buttonsContainer);

  const taskList = document.getElementById("taskList");
  taskList.appendChild(li);

  taskInput.value = "";
}
