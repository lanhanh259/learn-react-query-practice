// @vitest-environment node
import { expect, test } from "vitest";
import { renderToString } from "react-dom/server";

// File này chạy như trên server: Next.js dựng HTML từ layout.tsx

test("layout.tsx: trang nằm trong Providers", async () => {
  const { default: RootLayout } = await import("./layout");
  const { default: Home } = await import("./page");
  const html = renderToString(<RootLayout><Home /></RootLayout>);
  expect(html, "trang phải hiện “Đang tải...” khi chưa có dữ liệu").toContain("Đang tải...");
});

test("trên server, mỗi lần dựng trang có QueryClient riêng", async () => {
  // Tên gói để trong biến: chưa cài gói thì chỉ test này đỏ, không hỏng cả file
  const name = "@tanstack/react-query";
  const { useQueryClient } = await import(/* @vite-ignore */ name);
  const { default: Providers } = await import("./providers");
  const seen: unknown[] = [];
  function Probe() {
    seen.push(useQueryClient());
    return null;
  }
  renderToString(<Providers><Probe /></Providers>);
  renderToString(<Providers><Probe /></Providers>);
  expect(seen[0], "mọi người mở trang đang dùng chung một cache: lấy QueryClient bằng getQueryClient()").not.toBe(seen[1]);
});
