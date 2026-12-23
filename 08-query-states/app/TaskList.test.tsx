/// <reference types="vite/client" />
import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import TaskList from "./TaskList";
import { getTasks } from "./api";
// Chữ của file TaskList.tsx, để kiểm cách viết
import source from "./TaskList.tsx?raw";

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

// API trả 500 kèm body JSON, như nhiều API thật
function mockServerError() {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json({ error: "Lỗi server" }, { status: 500 })),
  );
}

test("getTasks ném lỗi khi API lỗi", async () => {
  mockServerError();
  await expect(getTasks(), "res.ok là false thì phải throw").rejects.toThrow();
});

test("hiện Đang tải lúc đầu", () => {
  // API chưa trả lời
  vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
  renderWithClient(<TaskList />);
  screen.getByText("Đang tải...");
});

test("hiện danh sách khi API trả về", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () =>
      Response.json([
        { id: 1, title: "Việc A" },
        { id: 2, title: "Việc B" },
      ]),
    ),
  );
  renderWithClient(<TaskList />);
  await screen.findByText("Việc A");
  screen.getByText("Việc B");
});

test("hiện thông báo lỗi khi API lỗi", async () => {
  mockServerError();
  renderWithClient(<TaskList />);
  await screen.findByText("Không tải được danh sách");
  expect(screen.queryByText("Đang tải...")).toBeNull();
});

test("dùng isPending và isError của useQuery", () => {
  expect(source, "thiếu useQuery({ ... })").toContain("useQuery({");
  expect(source, "thiếu isPending").toContain("isPending");
  expect(source, "thiếu isError").toContain("isError");
  expect(source, "không cần tự giữ loading, error bằng useState").not.toContain("useState");
});
