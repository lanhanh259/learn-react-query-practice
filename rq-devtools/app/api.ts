import type { Task } from "./types";

// Gọi GET /api/tasks, trả danh sách
export async function getTasks():
  Promise<Task[]> {
  const res =
    await fetch("/api/tasks");
  if (!res.ok) {
    throw new Error("Lỗi tải việc");
  }
  return res.json();
}
