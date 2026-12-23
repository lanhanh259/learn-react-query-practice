"use client";

import { useState } from "react";
import type { Task } from "./types";

export default function TaskList({
  tasks,
}: {
  tasks: Task[];
}) {
  // Viết code ở dưới dòng này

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
