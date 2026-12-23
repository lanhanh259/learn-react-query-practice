/// <reference types="vite/client" />
import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import Tasks from "./Tasks";
import TaskList from "./TaskList";
import TaskCount from "./TaskCount";
// Chữ của hai file, để kiểm cách viết
import listSource from "./TaskList.tsx?raw";
import countSource from "./TaskCount.tsx?raw";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

// Mỗi test một QueryClient mới (cache trống), không thử lại khi lỗi
function renderWithClient(ui: React.ReactNode) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={client}>{ui}</QueryClientProvider>,
  );
}

// Thay fetch bằng hàm giả: API trả 200 kèm hai việc
function mockTwoTasks() {
  const fetchMock = vi.fn(async (..._args: unknown[]) =>
    Response.json([
      { id: 1, title: "Việc A" },
      { id: 2, title: "Việc B" },
    ]),
  );
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

test("TaskList: hiện Đang tải, rồi hiện danh sách", async () => {
  const fetchMock = mockTwoTasks();
  renderWithClient(<TaskList />);
  screen.getByText("Đang tải...");
  await screen.findByText("Việc A");
  screen.getByText("Việc B");
  expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/tasks");
});

test("TaskCount: hiện số việc", async () => {
  mockTwoTasks();
  renderWithClient(<TaskCount />);
  await screen.findByText("Có 2 việc");
});

test("hai component cùng queryKey thì chỉ gọi API một lần", async () => {
  const fetchMock = mockTwoTasks();
  renderWithClient(<Tasks />);
  await screen.findByText("Có 2 việc");
  await screen.findByText("Việc A");
  expect(
    fetchMock,
    "gọi API đúng 1 lần: hai useQuery cùng queryKey [\"tasks\"], queryFn là getTasks (không có ())",
  ).toHaveBeenCalledTimes(1);
});

test("dùng useQuery, không tự gọi API bằng useEffect", () => {
  for (const source of [listSource, countSource]) {
    expect(source, "thiếu useQuery({ ... })").toContain("useQuery({");
    expect(source, "không cần useEffect: useQuery gọi API giúp bạn").not.toContain("useEffect");
    expect(source, "queryFn nhận tên hàm: viết getTasks, không có ()").not.toContain("getTasks()");
  }
});
