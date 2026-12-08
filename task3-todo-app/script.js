var tasks = [];
var listEl = document.getElementById("list");
var inputEl = document.getElementById("taskInput");
var emptyEl = document.getElementById("empty");

function render() {
  listEl.innerHTML = "";
  tasks.forEach(function (t) {
    var li = document.createElement("li");
    if (t.done) li.className = "done";

    var span = document.createElement("span");
    span.textContent = t.text;
    span.onclick = function () { tasks = toggleTask(tasks, t.id); render(); };

    var del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = function () { tasks = deleteTask(tasks, t.id); render(); };

    li.appendChild(span);
    li.appendChild(del);
    listEl.appendChild(li);
  });
  emptyEl.style.display = tasks.length ? "none" : "block";
}

function handleAdd() {
  tasks = addTask(tasks, inputEl.value);
  inputEl.value = "";
  render();
}

document.getElementById("addBtn").addEventListener("click", handleAdd);
inputEl.addEventListener("keydown", function (e) { if (e.key === "Enter") handleAdd(); });
render();
