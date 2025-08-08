document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todo-form");
  const taskInput = document.getElementById("task-input");
  const dateInput = document.getElementById("date-input");
  const taskBody = document.getElementById("task-body");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const task = taskInput.value.trim();
    const dueDate = dateInput.value;

    if (!task || !dueDate) {
      alert("Tugas dan tanggal harus diisi!");
      return;
    }

    const newRow = document.createElement("tr");

    const taskCell = document.createElement("td");
    taskCell.textContent = task;

    const dateCell = document.createElement("td");
    dateCell.textContent = formatDate(dueDate);

    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => {
      taskBody.removeChild(newRow);
    });

    actionCell.appendChild(deleteBtn);

    newRow.appendChild(taskCell);
    newRow.appendChild(dateCell);
    newRow.appendChild(actionCell);

    taskBody.appendChild(newRow);

    // Kosongkan input
    taskInput.value = "";
    dateInput.value = "";
  });

  function formatDate(dateStr) {
    const dateObj = new Date(dateStr);
    return ${dateObj.getDate()}-${dateObj.getMonth() + 1}-${dateObj.getFullYear()};
  }
});