import type { Task } from "./types";

// Trả về mảng mới, chỉ gồm
// việc chưa xong
export function getOpenTasks(
  tasks: Task[],
) {
  return tasks.filter(
    (task) => !task.done,
  );
}
