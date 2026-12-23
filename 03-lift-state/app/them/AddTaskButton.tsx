"use client";

import { useState } from "react";

// Bấm nút: gửi POST /api/tasks để thêm một việc mới vào server.
// Tên việc kèm giờ bấm, ví dụ "Việc mới lúc 10:21:05", để hai lần thêm không trùng tên.
export default function AddTaskButton() {
  const [lastTitle, setLastTitle] = useState("");

  async function add() {
    const title = `Việc mới lúc ${new Date().toLocaleTimeString("vi-VN")}`;
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    if (res.ok) {
      setLastTitle(title);
    }
  }

  return (
    <>
      <button onClick={add}>Thêm một việc</button>
      {lastTitle && <p>Đã thêm: {lastTitle}</p>}
    </>
  );
}
