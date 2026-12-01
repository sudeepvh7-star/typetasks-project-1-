export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
}

export function addTask(tasks: Task[], title: string, status: TaskStatus = "todo"): Task[] {
  const newTask: Task = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    title,
    status,
  };
  return [...tasks, newTask];
}

export function advanceTask(tasks: Task[], id: string): Task[] {
  return tasks.map((task) => {
    if (task.id !== id) return task;
    const nextStatus: TaskStatus =
      task.status === "todo"
        ? "in-progress"
        : task.status === "in-progress"
        ? "done"
        : "done";
    return { ...task, status: nextStatus };
  });
}

export function deleteTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((task) => task.id !== id);
}

export function filterByStatus(tasks: Task[], status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}
