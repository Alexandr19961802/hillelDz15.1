const form = document.querySelector(".todoForm");
const input = document.querySelector(".input");
const list = document.querySelector(".todo");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
tasks = tasks.map((t) => (typeof t === "string" ? { text: t, done: false } : t));

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    checkbox.onchange = () => {
      tasks[index].done = checkbox.checked;
      save();
      render();
    };

    const span = document.createElement("span");
    span.textContent = " " + task.text + " ";

    if (task.done) {
      span.style.textDecoration = "line-through";
      span.style.opacity = "0.6";
    }

    const del = document.createElement("button");
    del.textContent = "Удалить";
    del.type = "button";
    del.style.backgroundColor = "aqua";

    del.onclick = () => {
      tasks.splice(index, 1);
      save();
      render();
    };

    li.append(checkbox, span, del);
    list.append(li);
  });
}

function validate() {
  const text = input.value.trim();

  input.setCustomValidity("");

  const isDuplicate = tasks.some(
    (task) => task.text.toLowerCase() === text.toLowerCase()
  );

  if (isDuplicate) {
    input.setCustomValidity("Такое задание уже есть");
  }
}

input.addEventListener("input", validate);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  validate();

  if (!input.checkValidity()) {
    input.reportValidity();
    return;
  }

  tasks.push({ text: input.value.trim(), done: false });
  input.value = "";

  save();
  render();
});

render();
