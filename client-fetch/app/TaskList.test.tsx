import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import TaskList from "./TaskList";

// Mỗi test thay fetch bằng một hàm giả (mock),
// nên không cần bật server khi chạy test.
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const text = () => document.body.textContent;

test("API chưa trả lời: hiện Đang tải...", () => {
  vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
  render(<TaskList />);
  expect(text(), "API chưa trả lời thì phải hiện “Đang tải...”").toContain("Đang tải...");
});

test("API trả danh sách: hiện tên từng việc, chỉ gọi API 1 lần", async () => {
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
  expect(fetchMock, "API bị gọi ngay lúc render: đưa lời gọi load() vào trong useEffect").not.toHaveBeenCalled();
  render(<TaskList />);
  await waitFor(() => expect(text(), "chưa thấy tên việc: effect đã gọi load() chưa?").toContain("Việc A"));
  expect(text(), "hiện đủ mọi việc API trả về").toContain("Việc B");
  expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/tasks");
  // Thiếu [] thì lần gọi thứ hai tới sau khi danh sách hiện, nên chờ một chút
  await new Promise((resolve) => setTimeout(resolve, 50));
  expect(fetchMock, "API bị gọi nhiều lần: thêm [] làm tham số thứ hai của useEffect").toHaveBeenCalledTimes(1);
});

test("API lỗi: hiện Không tải được danh sách", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: "Lỗi server" }, { status: 500 })));
  render(<TaskList />);
  await waitFor(() => expect(text(), "API lỗi mà chưa thấy lời báo lỗi: effect đã gọi load() chưa?").toContain("Không tải được danh sách"));
});
