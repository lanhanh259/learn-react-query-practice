import type { Task } from "./types";

// Gọi GET /api/tasks/1 (hoặc 2...),
// trả về một việc
export async function getTask(
  id: number,
): Promise<Task> {
  const res =
    await fetch(`/api/tasks/${id}`);
  if (!res.ok) {
    throw new Error("Lỗi tải việc");
  }
  return res.json();
}
