import { expect, test, vi } from "vitest";
import { GET } from "./route";

function request(headers = {}) {
  return new Request("http://localhost/api/tasks", { headers });
}

test("GET /api/tasks trả danh sách việc", async () => {
  // Bỏ qua 1 giây chờ cho test chạy nhanh
  vi.useFakeTimers();
  const pending = GET(request());
  await vi.runAllTimersAsync();
  const res = await pending;
  vi.useRealTimers();

  expect(res.status).toBe(200);
  expect(await res.json()).toContainEqual({ id: 1, title: "Học useQuery" });
});

test("GET /api/tasks trả 500 khi bật công tắc “API hỏng”", async () => {
  const res = await GET(request({ cookie: "api-hong=1" }));
  expect(res.status).toBe(500);
  expect(await res.json()).toEqual({ error: "Server đang lỗi" });
});
