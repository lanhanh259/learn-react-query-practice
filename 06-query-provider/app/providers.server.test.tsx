// @vitest-environment node
import { expect, test } from "vitest";
import { renderToString } from "react-dom/server";
import {
  QueryClient,
  useQueryClient,
} from "@tanstack/react-query";
import Providers from "./providers";

// Test này chạy như trên server: mỗi request dựng app một lần.
// Trên trình duyệt chỉ có một người dùng, dùng chung một QueryClient không sao;
// trên server thì mỗi lần dựng phải có QueryClient riêng.
test("trên server, hai lần dựng Providers có hai QueryClient riêng", () => {
  const seen: QueryClient[] = [];
  function Probe() {
    seen.push(useQueryClient());
    return null;
  }
  renderToString(
    <Providers>
      <Probe />
    </Providers>,
  );
  renderToString(
    <Providers>
      <Probe />
    </Providers>,
  );
  expect(
    seen[0],
    "tạo QueryClient ở đầu file thì trên server mọi người dùng chung một cache",
  ).not.toBe(seen[1]);
});
