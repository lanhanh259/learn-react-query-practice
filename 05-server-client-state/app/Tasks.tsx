"use client";

import { useEffect, useState }
  from "react";
import TaskList from "./TaskList";
import type { Task } from "./types";

export default function Tasks() {
  const [tasks, setTasks] =
    useState<Task[]>([]);
  const [loading, setLoading] =
    useState(true);
  const [error, setError] =
    useState(false);

  // Gọi API, ghi kết quả vào state.
  // Chạy lúc mới hiện và khi bấm nút.
  async function load() {
    const res =
      await fetch("/api/tasks");
    if (res.ok) {
      setTasks(await res.json());
    } else {
      setError(true);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return <p>Đang tải...</p>;
  }
  if (error) {
    return (
      <p>Không tải được danh sách</p>
    );
  }
  return (
    <>
      <button onClick={load}>
        Tải lại
      </button>
      <TaskList tasks={tasks} />
    </>
  );
}
