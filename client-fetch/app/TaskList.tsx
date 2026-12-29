"use client";

import { useEffect, useState }
  from "react";

// Kiểu của một việc API trả về
type Task = {
  id: number;
  title: string;
};

export default function TaskList() {
  const [tasks, setTasks] =
    useState<Task[]>([]);
  const [loading, setLoading] =
    useState(true);
  const [error, setError] =
    useState(false);

  // Mở useEffect ở dưới dòng này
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
  // Gọi load, đóng useEffect ở đây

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
