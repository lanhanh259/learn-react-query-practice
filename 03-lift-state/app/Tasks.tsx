"use client";

import { useEffect, useState }
  from "react";
import TaskCount from "./TaskCount";
import TaskList from "./TaskList";
import type { Task } from "./types";

export default function Tasks() {
  // Viết code ở dưới dòng này

  return (
    <>
      <TaskCount />
      <TaskList />
    </>
  );
}
