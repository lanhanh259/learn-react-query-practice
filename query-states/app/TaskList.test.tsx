import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import TaskList from "./TaskList";

const LOADING = "Đang tải...";
const FAILED = "Không tải được danh sách";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

// Thay fetch bằng hàm giả, rồi hiện TaskList với cache trống, không tự gọi lại khi lỗi
function renderTaskList(answer: () => Promise<Response>) {
  vi.stubGlobal("fetch", vi.fn(answer));
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={client}>
      <TaskList />
    </QueryClientProvider>,
  );
}

const screenText = () => document.body.textContent;

test("API chưa trả lời: hiện Đang tải...", () => {
  renderTaskList(() => new Promise(() => {}));
  expect(screenText(), "API chưa trả lời thì phải hiện “Đang tải...”").toContain(LOADING);
  expect(screenText(), "API chưa trả lời mà đã báo lỗi: chỉ báo lỗi khi isError là true").not.toContain(FAILED);
});

test("API trả danh sách: hiện tên từng việc", async () => {
  renderTaskList(async () => Response.json([{ id: 1, title: "Việc A" }, { id: 2, title: "Việc B" }]));
  await waitFor(() => expect(screenText(), "API đã trả danh sách mà chưa thấy “Việc A”").toContain("Việc A"));
  expect(screenText(), "chưa thấy “Việc B”: hiện đủ mọi việc trong data").toContain("Việc B");
  expect(screenText(), "có danh sách rồi thì không còn “Đang tải...”").not.toContain(LOADING);
  expect(screenText(), "có danh sách rồi thì không báo lỗi").not.toContain(FAILED);

  // Đổi dữ liệu API trả về, để bắt trường hợp gõ sẵn tên việc
  cleanup();
  renderTaskList(async () => Response.json([{ id: 3, title: "Việc C" }]));
  await waitFor(() => expect(screenText(), "API trả “Việc C” mà màn hình không có: hiện title lấy từ data, đừng gõ sẵn tên việc").toContain("Việc C"));
});

test("API lỗi: hiện Không tải được danh sách", async () => {
  renderTaskList(async () => Response.json({ error: "Lỗi server" }, { status: 500 }));
  await waitFor(() => expect(screenText(), "API lỗi thì phải hiện “Không tải được danh sách”: kiểm isError").toContain(FAILED));
  expect(screenText(), "đã báo lỗi thì không còn “Đang tải...”").not.toContain(LOADING);
});
