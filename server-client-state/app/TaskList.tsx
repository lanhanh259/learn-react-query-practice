"use client";

import { useState } from "react";
import { getOpenTasks }
  from "./getOpenTasks";
import type { Task } from "./types";

export default function TaskList({
  tasks,
}: {
  tasks: Task[];
}) {
  const [hideDone, setHideDone] =
    useState(false);
  const [shown, setShown] =
    useState(tasks);

  function onTick(checked: boolean) {
    setShown(
      checked
        ? getOpenTasks(tasks)
        : tasks,
    );
    setHideDone(checked);
  }

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={hideDone}
          onChange={(e) =>
            onTick(e.target.checked)
          }
        />
        Ẩn việc đã xong
      </label>
      <ul>
        {shown.map((task) => (
          <li key={task.id}>
            {task.title}
            {task.done && " ✓"}
          </li>
        ))}
      </ul>
    </>
  );
}
