import { expect, test, vi } from "vitest";
import { GET, POST } from "./route";

const url = "http://localhost/api/tasks";

// Gọi GET, bỏ qua 1 giây chờ cho test chạy nhanh
async function get(cookie = "") {
  vi.useFakeTimers();
  const pending = GET(new Request(url, { headers: { "x-test": "1", cookie } }));
  await vi.runAllTimersAsync();
  vi.useRealTimers();
  return pending;
}

function post(body: unknown) {
  return POST(new Request(url, { method: "POST", body: JSON.stringify(body) }));
}

test("GET /api/tasks trả danh sách việc, ô “API hỏng” đang tick thì trả 500", async () => {
  const res = await get();
  expect(res.status).toBe(200);
  expect(await res.json()).toContainEqual({ id: 1, title: "Học useQuery" });
  expect((await get("api-hong-refetch=1")).status).toBe(500);
});

test("POST /api/tasks: title hợp lệ thì 201, rỗng thì 400", async () => {
  expect((await post({ title: "Học refetch" })).status).toBe(201);
  expect((await post({ title: "" })).status).toBe(400);
});
