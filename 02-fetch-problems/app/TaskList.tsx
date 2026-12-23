"use client";

import { useEffect, useState }
  from "react";
import type { Task } from "./types";

export default function TaskList() {
  const [tasks, setTasks] =
    useState<Task[]>([]);
  const [loading, setLoading] =
    useState(true);
  const [error, setError] =
    useState(false);
  useEffect(() => {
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
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>
          {task.title}
        </li>
      ))}
    </ul>
  );
}
