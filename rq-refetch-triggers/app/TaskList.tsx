"use client";

import { useQuery }
  from "@tanstack/react-query";
import { getTasks } from "./api";

export default function TaskList() {
  const {
    isPending,
    isFetching,
    data,
  } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  if (isPending) {
    return <p>Đang tải...</p>;
  }
  if (!data) {
    return (
      <p>
        Không tải được danh sách
      </p>
    );
  }
  return (
    <>
      <p>Có {data.length} việc</p>
      {isFetching && (
        <p>Đang tải lại...</p>
      )}
      <ul>
        {data.map((task) => (
          <li key={task.id}>
            {task.title}
          </li>
        ))}
      </ul>
    </>
  );
}
