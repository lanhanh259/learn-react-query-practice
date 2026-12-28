import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "./page";
import TaskCount from "./TaskCount";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

// Chờ tới khi thấy chữ, không thấy thì báo lời nhắc
async function waitForText(text: string, hint: string) {
  await waitFor(() => expect(document.body.textContent, hint).toContain(text));
}

// Thay fetch bằng hàm giả trả `count` việc, rồi hiện ui với cache trống
function renderWithApi(ui: React.ReactNode, count: number) {
  const tasks = Array.from({ length: count }, (_, i) => ({ id: i + 1, title: `Việc ${i + 1}` }));
  const fetchMock = vi.fn(async (..._args: unknown[]) => Response.json(tasks));
  vi.stubGlobal("fetch", fetchMock);
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
  return fetchMock;
}

test("TaskCount hiện Đang tải, rồi hiện số việc", async () => {
  renderWithApi(<TaskCount />, 3);
  expect(screen.queryByText("Đang tải..."), "lúc chưa có data, TaskCount phải hiện đúng chữ “Đang tải...”").not.toBeNull();
  await waitForText("Có 3 việc", "API trả 3 việc mà chưa thấy “Có 3 việc”: kiểm queryFn: getTasks (không có ()), rồi hiện data.length");
});

test("TaskCount và TaskList cùng hiện, API chỉ được gọi 1 lần", async () => {
  const fetchMock = renderWithApi(<Home />, 2);
  await waitForText("Có 2 việc", "chưa thấy “Có 2 việc”: TaskCount lấy danh sách bằng useQuery rồi hiện data.length");
  await waitForText("Việc 1", "chưa thấy “Việc 1” của TaskList: TaskCount phải dùng queryFn: getTasks cho key [\"tasks\"]");
  expect(fetchMock, "gọi API đúng 1 lần: TaskCount dùng cùng queryKey [\"tasks\"] với TaskList, queryFn là getTasks (không có ())").toHaveBeenCalledTimes(1);
});
