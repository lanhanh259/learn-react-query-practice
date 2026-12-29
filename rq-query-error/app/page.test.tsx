import { Component, type ReactNode } from "react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { act, cleanup, render } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "./page";
import { getTasks } from "./api";

const twoTasks = [
  { id: 1, title: "Việc A" },
  { id: 2, title: "Việc B" },
];
const ok = () => Response.json(twoTasks);
// API lỗi vẫn trả JSON, như API của bài
const broken = (status = 500) => () => Response.json({ error: "Server đang lỗi" }, { status });

beforeEach(() => {
  vi.useFakeTimers();
  // React in cả trang chữ khi component bị lỗi, tắt đi cho dễ đọc kết quả
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

// Thay fetch bằng hàm giả: request thứ nhất dùng answers[0], thứ hai dùng answers[1]...
// Hết danh sách thì lặp lại câu trả lời cuối
function mockApi(...answers: (() => Response)[]) {
  let count = 0;
  const fetchMock = vi.fn(async (..._args: unknown[]) => {
    const answer = answers[Math.min(count++, answers.length - 1)] ?? ok;
    return answer();
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

// Giống app/error.tsx: trang bị lỗi thì hiện chữ thay thế
class Boundary extends Component<{ children: ReactNode }, { message?: string }> {
  state: { message?: string } = {};
  static getDerivedStateFromError(error: Error) {
    return { message: error.message };
  }
  render() {
    return this.state.message ? <p>Trang bị hỏng: {this.state.message}</p> : this.props.children;
  }
}

function renderHome() {
  render(
    <Boundary>
      <QueryClientProvider client={new QueryClient()}>
        <Home />
      </QueryClientProvider>
    </Boundary>,
  );
}

const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));
const screenText = () => document.body.textContent;

test("getTasks trả danh sách khi API chạy tốt", async () => {
  const fetchMock = mockApi(ok);
  const result = await getTasks().catch(() => "throw");
  expect(result, "API trả 200 thì getTasks phải trả danh sách: xem lại dấu ! trong if (!res.ok)").toEqual(twoTasks);
  expect(fetchMock.mock.calls[0]?.[0], "getTasks phải gọi \"/api/tasks\"").toBe("/api/tasks");
});

test("getTasks throw khi API lỗi", async () => {
  for (const status of [500, 503, 404]) {
    mockApi(broken(status));
    const result = await getTasks().then(
      (value) => `trả về ${JSON.stringify(value)}`,
      () => "throw",
    );
    expect(result, `API trả ${status} thì getTasks phải throw: kiểm res.ok trước dòng return`).toBe("throw");
  }
});

test("API lỗi mãi: gọi 4 lần, rồi hiện “Không tải được danh sách”", async () => {
  const fetchMock = mockApi(broken());
  renderHome();
  await wait(500);
  expect(screenText(), "API lỗi mà getTasks không throw, nên isError không bật").not.toContain("Trang bị hỏng");
  expect(screenText(), "đang gọi lại thì trang còn hiện “Đang tải...”: giữ TaskList.tsx như cũ, và getTasks phải throw khi API lỗi").toContain("Đang tải...");
  await wait(8000);
  expect(screenText()).toContain("Không tải được danh sách");
  expect(fetchMock, "1 lần đầu và 3 lần gọi lại").toHaveBeenCalledTimes(4);
});

test("request đầu lỗi, request sau thành công: trang hiện danh sách", async () => {
  mockApi(broken(), ok);
  renderHome();
  await wait(500);
  expect(screenText(), "React Query chưa gọi lại: getTasks phải throw khi API lỗi, và giữ TaskList.tsx như cũ").toContain("Đang tải...");
  await wait(1500);
  expect(screenText(), "lần gọi lại đã thành công mà trang chưa hiện danh sách").toContain("Việc B");
});
