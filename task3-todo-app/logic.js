// Simple To-Do logic (used by the app and by tests.html)
function addTask(list, text) {
  text = (text || "").trim();
  if (text === "") return list;            // empty task is not allowed
  return list.concat([{ id: Date.now() + Math.random(), text: text, done: false }]);
}

function toggleTask(list, id) {
  return list.map(function (t) {
    return t.id === id ? { id: t.id, text: t.text, done: !t.done } : t;
  });
}

function deleteTask(list, id) {
  return list.filter(function (t) { return t.id !== id; });
}
