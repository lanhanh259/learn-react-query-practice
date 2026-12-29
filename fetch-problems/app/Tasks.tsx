"use client";

import { useState } from "react";
import TaskDetail
  from "./TaskDetail";

export default function Tasks() {
  const [id, setId] = useState(1);
  return (
    <>
      <button onClick={() => setId(1)}>
        Việc số 1
      </button>
      <button onClick={() => setId(2)}>
        Việc số 2
      </button>
      <p>Đang chọn: việc số {id}</p>
      <TaskDetail id={id} />
    </>
  );
}
