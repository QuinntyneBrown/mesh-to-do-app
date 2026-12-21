const $ = (selector) => document.querySelector(selector);
const input = $("#new");
const filters = [...document.querySelectorAll("[aria-pressed]")];
const key = "mesh.tasks.v1";
let tasks = [];
let view = "All";
let writable = true;

function warn() {
  writable = false;
  $("#warning").hidden = false;
  $("#warning").textContent =
    "Storage unavailable or invalid. Changes will last only until you reload.";
  $("footer").textContent = "Session only";
}

try {
  tasks = restore(localStorage.getItem(key));
} catch {
  warn();
}
$("time").textContent = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
});

function save(next) {
  tasks = next;
  if (writable) {
    try {
      localStorage.setItem(key, JSON.stringify(tasks));
    } catch {
      warn();
    }
  }
  render();
}

function render() {
  const done = tasks.filter((t) => t.done).length;
  const left = tasks.length - done;
  $("#status").textContent = tasks.length
    ? left
      ? left + (left === 1 ? " task left" : " tasks left")
      : "All caught up!"
    : "Start with one small step.";
  $("#progress").textContent = done + " / " + tasks.length;
  $("#progress").style.setProperty(
    "--angle",
    (tasks.length ? (360 * done) / tasks.length : 0) + "deg",
  );
  $("#clear").hidden = !done;
  filters.forEach((b) =>
    b.setAttribute("aria-pressed", b.textContent === view),
  );
  const shown = tasks.filter(
    (t) => view === "All" || t.done === (view === "Completed"),
  );
  $("#empty").hidden = !!shown.length;
  $("#empty h2").textContent = !tasks.length
    ? "A fresh start"
    : view === "Active"
      ? "All done"
      : "No completed tasks";
  $("#empty p").textContent = !tasks.length
    ? "Add your first task above."
    : view === "Active"
      ? "Enjoy the rest of your day."
      : "Check off a task to see it here.";
  $("ul").replaceChildren(
    ...shown.map((t, i) => {
      const row = document.createElement("li");
      const label = document.createElement("label");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = t.done;
      const text = document.createElement("span");
      text.textContent = t.text;
      label.append(box, text);
      const del = document.createElement("button");
      del.setAttribute("aria-label", "Delete " + t.text);
      del.innerHTML =
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></svg>';
      function refocus(selector) {
        const controls = document.querySelectorAll("li " + selector);
        (controls[i] || controls[i - 1] || input).focus();
      }
      box.onchange = () => {
        save(toggle(tasks, t.id));
        refocus("input");
      };
      del.onclick = () => {
        save(remove(tasks, t.id));
        refocus("button");
      };
      row.append(label, del);
      return row;
    }),
  );
}

$("form").onsubmit = (e) => {
  e.preventDefault();
  if (input.value.trim()) {
    view = "All";
    save(add(tasks, input.value));
  }
  input.value = "";
  input.focus();
};
filters.forEach(
  (b) =>
    (b.onclick = () => {
      view = b.textContent;
      render();
    }),
);
$("#clear").onclick = () => {
  save(tasks.filter((t) => !t.done));
  input.focus();
};
render();
