export function add(tasks, text) {
  text = text.trim();
  return text
    ? [...tasks, { id: crypto.randomUUID(), text, done: false }]
    : [...tasks];
}

export function toggle(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task,
  );
}

export function remove(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function restore(raw) {
  const list = JSON.parse(raw ?? "[]");
  if (
    !Array.isArray(list) ||
    !list.every(
      (t) =>
        t &&
        typeof t.id === "string" &&
        typeof t.text === "string" &&
        t.text.trim() &&
        typeof t.done === "boolean",
    ) ||
    new Set(list.map((t) => t.id)).size !== list.length
  )
    throw Error("Invalid task data");
  return list;
}
