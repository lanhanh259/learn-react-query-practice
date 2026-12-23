import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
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
  const fetchMock = vi.fn(async () =>
    Response.json([
      { id: 1, title: "Việc A" },
      { id: 2, title: "Việc B" },
    ]),
  );
  vi.stubGlobal("fetch", fetchMock);
  render(<TaskList />);
  await screen.findByText("Việc A");
  screen.getByText("Việc B");
  expect(fetchMock).toHaveBeenCalledWith("/api/tasks");
  // Có mảng [] thì effect chỉ gọi API một lần
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("hiện thông báo lỗi khi API lỗi", async () => {
  // API trả 500
  vi.stubGlobal("fetch", vi.fn(async () => new Response(null, { status: 500 })));
  render(<TaskList />);
  await screen.findByText("Không tải được danh sách");
});
