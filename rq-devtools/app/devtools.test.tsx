import { createRequire } from "node:module";
import { afterEach, expect, test, vi } from "vitest";
import { renderToString } from "react-dom/server";
import { type QueryClient, useQueryClient } from "@tanstack/react-query";

// Khi chạy test, ReactQueryDevtools thật không hiện gì.
// Thay nó bằng component giả, ghi lại QueryClient mà nó nhận được
const seen = vi.hoisted(() => ({ devtools: [] as unknown[], app: [] as unknown[] }));

// Giống bản thật: có prop client thì dùng client đó, không thì lấy từ Provider
function FakeDevtools({ client }: { client?: QueryClient }) {
  try {
    seen.devtools.push(useQueryClient(client));
  } catch {
    seen.devtools.push("nằm ngoài QueryClientProvider");
  }
  return null;
}

vi.mock("@tanstack/react-query-devtools", () => ({
  ReactQueryDevtools: FakeDevtools,
  ReactQueryDevtoolsPanel: () => null,
}));

function AppProbe() {
  seen.app.push(useQueryClient());
  return null;
}

afterEach(() => {
  vi.unstubAllEnvs();
});

test("ReactQueryDevtools xem đúng cache của app", async () => {
  // Giống lúc chạy npm run dev, để cách viết có điều kiện NODE_ENV cũng đạt
  vi.stubEnv("NODE_ENV", "development");
  const { default: RootLayout } = await import("./layout");
  renderToString(<RootLayout><AppProbe /></RootLayout>);

  expect(seen.devtools.length, "chưa thấy <ReactQueryDevtools /> trong providers.tsx").toBeGreaterThan(0);
  expect(seen.devtools[0], "bảng đang xem cache khác cache của app: đặt <ReactQueryDevtools /> bên trong QueryClientProvider, không truyền client").toBe(seen.app[0]);
  const find = () => createRequire(import.meta.url).resolve("@tanstack/react-query-devtools");
  expect(find, "chưa cài gói: npm i @tanstack/react-query-devtools").not.toThrow();
});
