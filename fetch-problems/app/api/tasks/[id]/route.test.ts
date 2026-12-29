import { expect, test, vi } from "vitest";
import { GET } from "./route";

// Gửi GET /api/tasks/<id>, bỏ qua thời gian chờ
async function get(id: string) {
  vi.useFakeTimers();
  const pending = GET(new Request(`http://localhost/api/tasks/${id}`), { params: Promise.resolve({ id }) });
  await vi.runAllTimersAsync();
  vi.useRealTimers();
  return pending;
}

test("GET /api/tasks/1 trả đúng việc; id sai thì 400, không có thì 404", async () => {
  expect(await (await get("1")).json()).toEqual({ id: 1, title: "Học useEffect" });
  expect((await get("abc")).status).toBe(400);
  expect((await get("99")).status).toBe(404);
});
