import type { Task } from "./types";

// Gọi GET /api/tasks, trả danh sách
export async function getTasks():
  Promise<Task[]> {
  const res =
    await fetch("/api/tasks");
  // Viết code ở dưới dòng này

  return res.json();
}
