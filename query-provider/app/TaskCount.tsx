"use client";

import { useQuery }
  from "@tanstack/react-query";
import { getTasks } from "./api";

export default function TaskCount() {
  const { data } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  if (!data) {
    return <p>Đang tải...</p>;
  }
  return (
    <p>Có {data.length} việc</p>
  );
}
