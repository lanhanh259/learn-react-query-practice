import { expect, test, vi } from "vitest";
import { GET, POST } from "./route";

// Gửi POST /api/tasks với body cho trước
function post(body: unknown) {
  return POST(
    new Request("http://localhost/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );
}

test("GET /api/tasks trả danh sách việc", async () => {
  // Bỏ qua 1 giây chờ cho test chạy nhanh
  vi.useFakeTimers();
  const pending = GET();
  await vi.runAllTimersAsync();
  const res = await pending;
  vi.useRealTimers();

  expect(res.status).toBe(200);
  expect(await res.json()).toContainEqual({ id: 1, title: "Học useEffect", done: true });
});

test("POST /api/tasks: title hợp lệ thì 201, rỗng thì 400", async () => {
  const created = await post({ title: "Học useState" });
  expect(created.status).toBe(201);

  const invalid = await post({ title: "" });
  expect(invalid.status).toBe(400);
});
