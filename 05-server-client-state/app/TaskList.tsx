"use client";

import { useState } from "react";
import type { Task } from "./types";
import { getOpenTasks } from "./getOpenTasks";

// Lời giải bài 4: ô tick, chữ, dấu ✓.
export default function TaskList({
  tasks,
}: {
  tasks: Task[];
}) {
  const [hideDone, setHideDone] =
    useState(false);
  // Viết code ở dưới dòng này

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={hideDone}
          onChange={(e) =>
            setHideDone(
              e.target.checked,
            )
          }
        />
        Ẩn việc đã xong
      </label>
      <p>
        {hideDone
          ? "Đang ẩn việc đã xong"
          : "Đang hiện mọi việc"}
      </p>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title}
            {task.done && " ✓"}
          </li>
        ))}
      </ul>
    </>
  );
}
