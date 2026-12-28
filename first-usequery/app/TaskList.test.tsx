import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import TaskList from "./TaskList";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const twoTasks = [
  { id: 1, title: "Việc A" },
  { id: 2, title: "Việc B" },
];

// Thay fetch bằng hàm giả trả `tasks`, rồi hiện TaskList với cache trống
function renderTaskList(tasks = twoTasks) {
  const fetchMock = vi.fn(async (..._args: unknown[]) => Response.json(tasks));
  vi.stubGlobal("fetch", fetchMock);
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={client}>
      <TaskList />
    </QueryClientProvider>,
  );
  return { client, fetchMock };
}

test("TaskList lấy danh sách qua useQuery, key [\"tasks\"]", async () => {
  const { client, fetchMock } = renderTaskList();
  await waitFor(() =>
    expect(client.getQueryData(["tasks"]), "cache chưa có danh sách ở key [\"tasks\"]: xem lại queryKey, và viết queryFn: getTasks (không có ())").toEqual(twoTasks),
  );
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/tasks");
});

test("TaskList hiện Đang tải, rồi hiện danh sách", async () => {
  renderTaskList();
  expect(screen.queryByText("Đang tải..."), "lúc chưa có data, màn hình phải hiện đúng chữ “Đang tải...”").not.toBeNull();
  await waitFor(() =>
    expect(document.body.textContent, "API đã trả lời mà chưa thấy “Việc A”: kiểm queryFn: getTasks, rồi hiện title của từng việc trong data").toContain("Việc A"),
  );
  expect(document.body.textContent, "chưa thấy “Việc B”: hiện đủ mọi việc trong data bằng data.map").toContain("Việc B");
  expect(screen.queryByText("Đang tải..."), "có data rồi thì không còn hiện “Đang tải...”").toBeNull();
  expect(document.body.textContent, "màn hình đang hiện cả JSON: chỉ hiện title của từng việc").not.toContain('"title"');
  expect(document.body.innerHTML, "hai việc đang dính liền nhau: hiện mỗi việc trong một <li>").not.toContain("Việc AViệc B");

  // Đổi dữ liệu API trả về, để bắt trường hợp gõ sẵn tên việc
  cleanup();
  renderTaskList([{ id: 3, title: "Việc C" }]);
  await waitFor(() =>
    expect(document.body.textContent, "API trả “Việc C” mà màn hình không có: hiện title lấy từ data, đừng gõ sẵn tên việc").toContain("Việc C"),
  );
});
