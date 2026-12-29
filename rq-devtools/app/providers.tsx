"use client";

import { QueryClientProvider }
  from "@tanstack/react-query";
import { getQueryClient }
  from "./get-query-client";
// Dòng import viết ở dưới đây

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <QueryClientProvider
      client={getQueryClient()}
    >
      {children}
      {/* Đặt component ở dưới */}
    </QueryClientProvider>
  );
}
