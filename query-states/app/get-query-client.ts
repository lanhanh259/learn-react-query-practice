import { QueryClient }
  from "@tanstack/react-query";

// retry: false: gọi lỗi thì báo
// lỗi luôn, không tự gọi lại
function createClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });
}

let browserClient:
  QueryClient | undefined;

// Server: tạo mới mỗi lần gọi.
// Trình duyệt: dùng lại một cái.
export function getQueryClient() {
  if (
    typeof window === "undefined"
  ) {
    return createClient();
  }
  browserClient ??= createClient();
  return browserClient;
}
