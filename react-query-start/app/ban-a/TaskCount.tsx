// Bản A: tự gọi API. Chưa cần đọc.
"use client";

import { useEffect, useState }
  from "react";
import type { Task } from "../types";

export default function TaskCount() {
  const [tasks, setTasks] =
    useState<Task[]>();

  useEffect(() => {
    async function load() {
      const res = await fetch(
        "/api/tasks?ban=a",
      );
      if (!res.ok) return;
      setTasks(await res.json());
    }
    load();
  }, []);

  if (!tasks) {
    return <p>Đang tải...</p>;
  }
  return (
    <p>Có {tasks.length} việc</p>
  );
}
