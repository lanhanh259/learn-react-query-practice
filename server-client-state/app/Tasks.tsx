"use client";

import { useQuery }
  from "@tanstack/react-query";
import { getTasks } from "./api";
import TaskList from "./TaskList";

export default function Tasks() {
  // refetch: hàm gọi lại API
  const {
    isPending,
    isError,
    data,
    refetch,
  } = useQuery({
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
    <>
      <button onClick={() => refetch()}>
        Tải lại
      </button>
      <p>
        Server trả về {data.length} việc
      </p>
      <TaskList tasks={data} />
    </>
  );
}
