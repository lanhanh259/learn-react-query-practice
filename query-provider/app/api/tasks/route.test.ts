import { expect, test, vi } from "vitest";
import { GET } from "./route";

test("GET /api/tasks trả danh sách việc", async () => {
  // Bỏ qua 1 giây chờ cho test chạy nhanh
  vi.useFakeTimers();
  const pending = GET();
  await vi.runAllTimersAsync();
  const res = await pending;
  vi.useRealTimers();

  expect(res.status).toBe(200);
  expect(await res.json()).toContainEqual({ id: 1, title: "Học useQuery" });
});
