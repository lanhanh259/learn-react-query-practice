/// <reference types="vite/client" />
import { afterEach, expect, test } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import {
  QueryClient,
  useQueryClient,
} from "@tanstack/react-query";
import Providers from "./providers";
import QueryCheck from "./QueryCheck";
// Chữ của hai file, để kiểm cách viết
import providersSource from "./providers.tsx?raw";
import layoutSource from "./layout.tsx?raw";

afterEach(cleanup);

// Component phụ: ghi lại QueryClient mà nó lấy được
function remember(list: QueryClient[]) {
  return function Probe() {
    list.push(useQueryClient());
    return null;
  };
}

test("Providers hiện được component con", () => {
  render(
    <Providers>
      <p>Con</p>
    </Providers>,
  );
  screen.getByText("Con");
});

test("component con lấy được QueryClient", () => {
  render(
    <Providers>
      <QueryCheck />
    </Providers>,
  );
  screen.getByText("React Query đã sẵn sàng ✓");
});

test("render lại vẫn giữ QueryClient cũ", () => {
  // Tạo QueryClient thẳng trong thân hàm thì mỗi lần render ra một cái mới, cache mất
  const clients: QueryClient[] = [];
  const Probe = remember(clients);
  const { rerender } = render(
    <Providers>
      <Probe />
    </Providers>,
  );
  rerender(
    <Providers>
      <Probe />
    </Providers>,
  );
  expect(clients.length).toBeGreaterThanOrEqual(2);
  expect(clients.at(-1), "render lại thì phải dùng lại QueryClient cũ (useState)").toBe(clients[0]);
});

test("providers.tsx là Client Component", () => {
  expect(providersSource.trimStart().startsWith('"use client"'), 'dòng đầu phải là "use client";').toBe(true);
});

test("layout.tsx bọc children bằng Providers", () => {
  expect(layoutSource, "thiếu import Providers").toMatch(/import Providers from "\.\/providers"/);
  expect(layoutSource, "thiếu <Providers>{children}</Providers>").toMatch(/<Providers>\s*\{children\}\s*<\/Providers>/);
});
