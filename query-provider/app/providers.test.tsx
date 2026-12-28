import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";

// Trình duyệt dùng lại một QueryClient, nên nạp lại module để mỗi test có cache trống
beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

// Thay fetch bằng hàm giả trả hai việc
function fakeApi() {
  const tasks = [{ id: 1, title: "Việc A" }, { id: 2, title: "Việc B" }];
  const fetchMock = vi.fn(async (..._args: unknown[]) => Response.json(tasks));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

async function waitForText(text: string, hint: string) {
  await waitFor(() => expect(document.body.textContent, hint).toContain(text));
}

test("providers.tsx: component bên trong Providers lấy được dữ liệu", async () => {
  const fetchMock = fakeApi();
  const { default: Providers } = await import("./providers");
  const { default: Home } = await import("./page");
  render(<Providers><Home /></Providers>);
  await waitForText("Có 2 việc", "TaskCount chưa hiện “Có 2 việc”: bọc children trong QueryClientProvider");
  await waitForText("Việc A", "TaskList chưa hiện “Việc A”: bọc children trong QueryClientProvider");
  expect(fetchMock, "cả app dùng một QueryClient thì API chỉ được gọi 1 lần").toHaveBeenCalledTimes(1);
});

test("providers.tsx: render lại vẫn giữ cache", async () => {
  fakeApi();
  const { default: Providers } = await import("./providers");
  const { default: TaskCount } = await import("./TaskCount");
  const { default: TaskList } = await import("./TaskList");
  const { rerender } = render(<Providers><TaskCount /></Providers>);
  await waitForText("Có 2 việc", "TaskCount chưa hiện “Có 2 việc”: bọc children trong QueryClientProvider");
  // TaskList hiện ra sau: cache còn thì có tên việc ngay, không phải chờ
  rerender(<Providers><TaskCount /><TaskList /></Providers>);
  expect(document.body.textContent, "Providers render lại thì cache mất: lấy QueryClient bằng getQueryClient(), không viết new QueryClient() trong Providers").toContain("Việc A");
});
