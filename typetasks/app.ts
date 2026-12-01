import {
  Task,
  TaskStatus,
  addTask,
  advanceTask,
  deleteTask,
  filterByStatus,
} from "./model.js";

let tasks: Task[] = [
  { id: "1", title: "Design the Task model", status: "done" },
  { id: "2", title: "Write the typed operations", status: "in-progress" },
  { id: "3", title: "Build the UI and deploy", status: "todo" },
];

let filter: "all" | TaskStatus = "all";

const titleInput = document.getElementById("title") as HTMLInputElement;
const statusSelect = document.getElementById("status") as HTMLSelectElement;
const addBtn = document.getElementById("add") as HTMLButtonElement;
const chipsEl = document.getElementById("chips") as HTMLDivElement;
const listEl = document.getElementById("list") as HTMLUListElement;
const summaryEl = document.getElementById("summary") as HTMLParagraphElement;

const FILTER_OPTIONS: Array<"all" | TaskStatus> = [
  "all",
  "todo",
  "in-progress",
  "done",
];

function renderChips(): void {
  chipsEl.innerHTML = "";
  for (const option of FILTER_OPTIONS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = filter === option ? "chip active" : "chip";
    btn.textContent =
      option === "all"
        ? "All"
        : option === "todo"
        ? "To Do"
        : option === "in-progress"
        ? "In Progress"
        : "Done";
    btn.onclick = () => {
      filter = option;
      render();
    };
    chipsEl.appendChild(btn);
  }
}

function renderSummary(): void {
  const todoCount = filterByStatus(tasks, "todo").length;
  const inProgressCount = filterByStatus(tasks, "in-progress").length;
  const doneCount = filterByStatus(tasks, "done").length;
  summaryEl.textContent = `${todoCount} to do · ${inProgressCount} in progress · ${doneCount} done`;
}

function renderTask(task: Task): HTMLLIElement {
  const li = document.createElement("li");
  li.className = `task status-${task.status}`;

  const titleSpan = document.createElement("span");
  titleSpan.className = "task-title";
  titleSpan.textContent = task.title;

  const badge = document.createElement("span");
  badge.className = `badge badge-${task.status}`;
  badge.textContent = task.status;

  const advanceBtn = document.createElement("button");
  advanceBtn.type = "button";
  advanceBtn.className = "btn-advance";
  if (task.status === "done") {
    advanceBtn.textContent = "Completed";
    advanceBtn.disabled = true;
  } else {
    advanceBtn.textContent = "Advance →";
    advanceBtn.onclick = () => {
      tasks = advanceTask(tasks, task.id);
      render();
    };
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn-delete";
  deleteBtn.textContent = "✕";
  deleteBtn.setAttribute("aria-label", `Delete ${task.title}`);
  deleteBtn.onclick = () => {
    tasks = deleteTask(tasks, task.id);
    render();
  };

  li.appendChild(titleSpan);
  li.appendChild(badge);
  li.appendChild(advanceBtn);
  li.appendChild(deleteBtn);

  return li;
}

function render(): void {
  renderSummary();
  renderChips();

  const shown: Task[] =
    filter === "all" ? tasks : filterByStatus(tasks, filter);

  listEl.innerHTML = "";

  if (shown.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "No tasks in this view.";
    listEl.appendChild(empty);
    return;
  }

  for (const task of shown) {
    listEl.appendChild(renderTask(task));
  }
}

function handleAdd(): void {
  const title = titleInput.value.trim();
  if (!title) return;
  const initialStatus = statusSelect.value as TaskStatus;
  tasks = addTask(tasks, title, initialStatus);
  titleInput.value = "";
  render();
}

addBtn.onclick = handleAdd;
titleInput.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "Enter") {
    handleAdd();
  }
});

render();
