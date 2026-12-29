"use client";

import { useQuery }
  from "@tanstack/react-query";
import { getTasks } from "./api";

export default function TaskList() {
  const { isPending, isError, data } =
    useQuery({
      queryKey: ["tasks"],
      queryFn: getTasks,
    });

  if (isPending) {
    return <p>Đang tải...</p>;
  }
  if (isError) {
    return (
      <p>Không tải được danh sách</p>
    );
  }
  return (
    <ul>
      {data.map((task) => (
        <li key={task.id}>
          {task.title}
        </li>
      ))}
    </ul>
  );
}
