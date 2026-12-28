// Bản B: React Query.
// Bài “useQuery đầu tiên” sẽ dạy.
import type { Task } from "../types";

export async function getTasks():
  Promise<Task[]> {
  const res = await fetch(
    "/api/tasks?ban=b",
  );
  if (!res.ok) {
    throw new Error("Lỗi tải việc");
  }
  return res.json();
}
