import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import TaskList from "./TaskList";

const FAILED = "Không tải được danh sách";
const RELOAD_FAILED = "Lần tải gần nhất bị lỗi";
const RELOADING = "Đang tải lại...";
const A = { id: 1, title: "Việc A" };
const B = { id: 2, title: "Việc B" };
const ok = (...tasks: { id: number; title: string }[]) => () => Response.json(tasks);
const broken = () => Response.json({ error: "Server đang lỗi" }, { status: 500 });

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));
const text = () => document.body.textContent;

const fetchMock = vi.fn<() => Promise<Response>>();

// Mở TaskList với API giả. Mỗi request chờ 1 giây như API của bài;
// request thứ nhất dùng answers[0], thứ hai dùng answers[1]..., hết thì lặp lại cái cuối.
async function open(...answers: (() => Response)[]) {
  let count = 0;
  fetchMock.mockReset().mockImplementation(async () => {
    const answer = answers[Math.min(count++, answers.length - 1)]!;
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return answer();
  });
  vi.stubGlobal("fetch", fetchMock);
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={client}>
      <TaskList />
    </QueryClientProvider>,
  );
  expect(text(), "đang tải lần đầu thì phải hiện “Đang tải...”: giữ khối if (isPending) như lúc đầu").toContain("Đang tải...");
  await wait(1100);
  expect(fetchMock, "chưa bấm nút mà đã gọi lại API: viết onClick={() => refetch()}").toHaveBeenCalledTimes(1);
}

// Bấm nút rồi kiểm ngay là API đã được gọi lại
async function press(name: string) {
  const button = screen.queryByRole("button", { name });
  expect(button, `chưa thấy nút “${name}”`).not.toBeNull();
  const before = fetchMock.mock.calls.length;
  fireEvent.click(button!);
  await wait(0);
  expect(fetchMock.mock.calls.length, `bấm “${name}” mà chưa gọi lại API: viết onClick={() => refetch()}`).toBeGreaterThan(before);
}

test("bấm “Tải lại”: danh sách cũ vẫn hiện, rồi việc mới hiện ra", async () => {
  await open(ok(A), ok(A, B));
  expect(text(), "chưa lỗi mà đã hiện “Lần tải gần nhất bị lỗi”: giữ {isError && như lúc đầu").not.toContain(RELOAD_FAILED);
  await press("Tải lại");
  await wait(500);
  expect(text(), "đang tải lại thì danh sách cũ vẫn phải hiện").toContain("Việc A");
  await wait(1000);
  expect(text(), "bấm “Tải lại” mà chưa thấy việc mới: gọi refetch trong onClick").toContain("Việc B");
});

test("đang tải lại: hiện “Đang tải lại...”, xong thì hết", async () => {
  await open(ok(A), ok(A, B));
  expect(text(), "chưa bấm nút thì chưa hiện “Đang tải lại...”").not.toContain("Đang tải lại...");
  await press("Tải lại");
  await wait(500);
  expect(text(), "đang gọi lại API thì phải hiện “Đang tải lại...”: dùng isFetching").toContain("Đang tải lại...");
  await wait(1000);
  expect(text(), "tải xong rồi thì không còn “Đang tải lại...”").not.toContain("Đang tải lại...");
});

test("tải lại bị lỗi: danh sách cũ vẫn hiện, có lời báo", async () => {
  await open(ok(A), broken, ok(A, B));
  await press("Tải lại");
  await wait(1500);
  expect(text(), "tải lại bị lỗi thì vẫn giữ danh sách cũ: giữ if (!data) như lúc đầu").toContain("Việc A");
  expect(text(), "tải lại bị lỗi thì phải có lời báo: giữ khối isError như lúc đầu").toContain(RELOAD_FAILED);
  expect(text(), "tải lại xong, dù bị lỗi, thì không còn “Đang tải lại...”: dòng này chỉ dùng isFetching").not.toContain(RELOADING);
  await press("Tải lại");
  await wait(1500);
  expect(text(), "lần tải sau thành công thì không còn “Lần tải gần nhất bị lỗi”").not.toContain(RELOAD_FAILED);
});

test("lần đầu bị lỗi: bấm “Thử lại” thì hiện danh sách", async () => {
  await open(broken, ok(A));
  expect(text(), "lần đầu lỗi thì phải hiện “Không tải được danh sách”").toContain(FAILED);
  await press("Thử lại");
  await wait(1500);
  expect(text(), "bấm “Thử lại” mà chưa thấy danh sách: gọi refetch trong onClick").toContain("Việc A");
  expect(text(), "có danh sách rồi thì không còn lời báo lỗi").not.toContain(FAILED);
});
