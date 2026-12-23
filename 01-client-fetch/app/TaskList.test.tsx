import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import TaskList from "./TaskList";

// Mỗi test thay fetch bằng một hàm giả (mock),
// nên không cần bật server khi chạy test.
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("hiện Đang tải lúc đầu", () => {
  // API chưa trả lời
  vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
  render(<TaskList />);
  screen.getByText("Đang tải...");
});

test("hiện danh sách khi API trả về", async () => {
  // API trả 200 kèm hai việc
  const fetchMock = vi.fn(async (..._args: unknown[]) =>
    Response.json([
      { id: 1, title: "Việc A" },
      { id: 2, title: "Việc B" },
    ]),
  );
  vi.stubGlobal("fetch", fetchMock);
  // renderToString chỉ render, không chạy effect:
  // API bị gọi ở đây là gọi ngoài useEffect
  renderToString(<TaskList />);
  expect(fetchMock).not.toHaveBeenCalled();
  render(<TaskList />);
  await screen.findByText("Việc A");
  screen.getByText("Việc B");
  expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/tasks");
  // Có mảng [] thì effect chỉ gọi API một lần.
  // Chờ một chút: thiếu [] thì lần gọi thứ hai tới sau khi danh sách hiện
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("hiện thông báo lỗi khi API lỗi", async () => {
  // API trả 500
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: "Lỗi server" }, { status: 500 })));
  render(<TaskList />);
  await screen.findByText("Không tải được danh sách");
});
