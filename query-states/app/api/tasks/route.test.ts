import { expect, test, vi } from "vitest";
import { GET, PUT } from "./route";

// Bỏ qua 1 giây chờ cho test chạy nhanh
async function getNow() {
  vi.useFakeTimers();
  const pending = GET();
  await vi.runAllTimersAsync();
  const res = await pending;
  vi.useRealTimers();
  return res;
}

function put(body: unknown) {
  return PUT(
    new Request("http://localhost/api/tasks", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );
}

test("GET /api/tasks trả danh sách việc", async () => {
  const res = await getNow();
  expect(res.status).toBe(200);
  expect(await res.json()).toContainEqual({ id: 1, title: "Học useQuery" });
});

test("PUT /api/tasks: làm API hỏng thì GET trả 500, sửa lại thì 200, body sai thì 400", async () => {
  await put({ broken: true });
  expect((await getNow()).status).toBe(500);
  await put({ broken: false });
  expect((await getNow()).status).toBe(200);
  expect((await put({ broken: "có" })).status).toBe(400);
});
