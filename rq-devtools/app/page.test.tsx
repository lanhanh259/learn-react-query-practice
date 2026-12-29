import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import Home from "./page";
import Providers from "./providers";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

// Test này đạt từ đầu. Nó đỏ khi thử xong mà chưa trả lại key trong TaskCount.tsx hoặc địa chỉ trong api.ts
test("TaskCount và TaskList dùng chung một ngăn", async () => {
  const tasks = [{ id: 1, title: "Việc A" }, { id: 2, title: "Việc B" }];
  const fetchMock = vi.fn(async (..._args: unknown[]) => Response.json(tasks));
  vi.stubGlobal("fetch", fetchMock);
  render(<Providers><Home /></Providers>);
  await waitFor(() => expect(document.body.textContent, "trang phải hiện “Có 2 việc”").toContain("Có 2 việc"));
  await waitFor(() => expect(document.body.textContent, "trang phải hiện “Việc A”").toContain("Việc A"));
  expect(fetchMock.mock.calls[0]?.[0], "getTasks phải gọi \"/api/tasks\": sửa lại địa chỉ trong api.ts").toBe("/api/tasks");
  expect(fetchMock, "API phải được gọi 1 lần: đổi queryKey của TaskCount lại thành [\"tasks\"]").toHaveBeenCalledTimes(1);
});
