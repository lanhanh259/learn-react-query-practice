"use client";

import { useEffect, useState }
  from "react";
import type { Task } from "./types";

export default function TaskCount() {
  const [tasks, setTasks] =
    useState<Task[]>([]);
  const [loading, setLoading] =
    useState(true);
  useEffect(() => {
    async function load() {
      const res =
        await fetch("/api/tasks");
      if (res.ok) {
        setTasks(await res.json());
      }
      setLoading(false);
    }
    load();
  }, []);
  if (loading) {
    return <p>Đang tải...</p>;
  }
  return (
    <p>Có {tasks.length} việc</p>
  );
}
