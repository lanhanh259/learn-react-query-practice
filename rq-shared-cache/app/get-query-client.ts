import { QueryClient }
  from "@tanstack/react-query";

let browserClient:
  QueryClient | undefined;

// Server: tạo mới mỗi lần gọi.
// Trình duyệt: dùng lại một cái.
export function getQueryClient() {
  if (
    typeof window === "undefined"
  ) {
    return new QueryClient();
  }
  browserClient ??=
    new QueryClient();
  return browserClient;
}
