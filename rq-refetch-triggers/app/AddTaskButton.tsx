"use client";

import { useState } from "react";

// Đồ dựng cho bài học: đóng vai
// một người khác thêm việc.
// Không tải lại danh sách nào.
// "?nguoi-khac" để khỏi đếm nhầm.
export default
function AddTaskButton() {
  const [added, setAdded] =
    useState("");

  async function add() {
    const time = new Date()
      .toLocaleTimeString("vi-VN");
    const title =
      `Việc mới lúc ${time}`;
    const res = await fetch(
      "/api/tasks?nguoi-khac",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(
          { title },
        ),
      },
    );
    if (res.ok) setAdded(title);
  }

  return (
    <div>
      <button onClick={add}>
        Giả làm người khác thêm việc
      </button>
      {added && (
        <p>
          Server vừa có thêm: {added}
        </p>
      )}
    </div>
  );
}
