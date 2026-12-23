"use client";

import { useEffect, useState }
  from "react";
import TaskCount from "./TaskCount";
import TaskList from "./TaskList";
import type { Task } from "./types";

// Lời giải bài 3: gọi API một lần ở cha.
export default function Tasks() {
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
    <>
      <TaskCount tasks={tasks} />
      <TaskList tasks={tasks} />
    </>
  );
}
