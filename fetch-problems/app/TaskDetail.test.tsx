import { StrictMode } from "react";
import { act, cleanup, render, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, expect, test, vi } from "vitest";
import TaskDetail from "./TaskDetail";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const text = () => document.body.textContent;

// fetch giả: test tự quyết lúc nào API trả lời, và trả lời việc nào trước
function setup() {
  const waiting: { url: string; answer: (res: Response) => void }[] = [];
  vi.stubGlobal("fetch", vi.fn((url: string) => new Promise<Response>((answer) => waiting.push({ url, answer }))));
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const page = (id: number) => (
    <StrictMode>
      <QueryClientProvider client={client}>
        <TaskDetail id={id} />
      </QueryClientProvider>
    </StrictMode>
  );
  const { rerender } = render(page(1));
  const count = (id: number) => waiting.filter((w) => w.url === `/api/tasks/${id}`).length;
  return {
    count,
    // Đổi việc đang chọn
    choose: (id: number) => { rerender(page(id)); },
    // API trả lời mọi request của việc này
    reply: async (id: number, make: () => Response) => {
      await waitFor(() => expect(count(id), `chọn việc số ${id} mà không thấy request /api/tasks/${id}: queryKey và getTask đều cần id`).toBeGreaterThan(0));
      await act(async () => {
        for (const w of waiting) if (w.url === `/api/tasks/${id}`) w.answer(make());
        await new Promise((resolve) => setTimeout(resolve, 20));
      });
    },
  };
}

const ok = (id: number, title: string) => () => Response.json({ id, title });

test("mở trang: Đang tải, rồi tên việc, chỉ 1 request", async () => {
  const api = setup();
  expect(text(), "API chưa trả lời thì phải hiện “Đang tải...”").toContain("Đang tải...");
  await api.reply(1, ok(1, "Việc A"));
  expect(text(), "API đã trả lời thì phải hiện tên việc").toContain("Việc A");
  expect(api.count(1), "mở trang phải chỉ có 1 request: để useQuery gọi API, bỏ useEffect").toBe(1);
});

test("bấm việc 1 rồi việc 2, việc 1 trả lời sau: vẫn hiện việc 2", async () => {
  const api = setup();
  api.choose(2);
  await api.reply(2, ok(2, "Việc B"));
  expect(text(), "đang chọn việc 2 thì phải hiện việc 2: đặt id vào queryKey").toContain("Việc B");
  await api.reply(1, ok(1, "Việc A"));
  expect(text(), "việc 1 trả lời muộn đã đè lên việc 2").toContain("Việc B");
  expect(text(), "việc 1 trả lời muộn đã đè lên việc 2").not.toContain("Việc A");
});

test("API lỗi: hiện Không tải được việc", async () => {
  const api = setup();
  await api.reply(1, () => Response.json({ error: "Lỗi server" }, { status: 500 }));
  expect(text(), "API lỗi thì phải hiện “Không tải được việc”: kiểm isError").toContain("Không tải được việc");
});
