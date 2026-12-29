"use client";

import { useEffect, useState }
  from "react";
import { getTask } from "./api";
import type { Task } from "./types";

export default function TaskDetail({
  id,
}: {
  id: number;
}) {
  const [task, setTask] =
    useState<Task>();

  useEffect(() => {
    async function load() {
      setTask(await getTask(id));
    }
    load();
  }, [id]);

  if (!task) {
    return <p>Đang tải...</p>;
  }
  return <p>Tên: {task.title}</p>;
}
