"use client";

import { useQueryClient }
  from "@tanstack/react-query";

// Lấy QueryClient từ Provider.
// Chưa có Provider thì báo lỗi.
export default function Check() {
  useQueryClient();
  return (
    <p>React Query đã sẵn sàng ✓</p>
  );
}
