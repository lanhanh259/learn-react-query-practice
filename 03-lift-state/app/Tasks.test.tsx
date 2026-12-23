import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import Tasks from "./Tasks";

// Mỗi test thay fetch bằng một hàm giả (mock),
// nên không cần bật server khi chạy test.
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

// API trả 200 kèm hai việc
function mockTwoTasks() {
  const fetchMock = vi.fn(async () =>
    Response.json([
      { id: 1, title: "Việc A" },
      { id: 2, title: "Việc B" },
    ]),
  );
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

test("chỉ hiện một chữ Đang tải lúc đầu", () => {
  // API chưa trả lời
  vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
  render(<Tasks />);
  expect(screen.getAllByText("Đang tải...")).toHaveLength(1);
});

test("hiện số việc và danh sách", async () => {
  mockTwoTasks();
  render(<Tasks />);
  await screen.findByText("Có 2 việc");
  screen.getByText("Việc A");
  screen.getByText("Việc B");
});

test("hai component dùng chung một lần gọi API", async () => {
  // Lần này API trả ba việc: số việc phải đếm từ dữ liệu
  const fetchMock = vi.fn(async () =>
    Response.json([
      { id: 1, title: "Việc A" },
      { id: 2, title: "Việc B" },
      { id: 3, title: "Việc C" },
    ]),
  );
  vi.stubGlobal("fetch", fetchMock);
  render(<Tasks />);
  await screen.findByText("Có 3 việc");
  await screen.findByText("Việc A");
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("báo lỗi một lần khi API lỗi", async () => {
  // API trả 500
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: "Lỗi server" }, { status: 500 })));
  render(<Tasks />);
  const messages = await screen.findAllByText("Không tải được danh sách");
  expect(messages).toHaveLength(1);
  // Lỗi thì không hiện số việc
  expect(screen.queryByText("Có 0 việc")).toBeNull();
});
