"use client";

// Đồ dựng cho bài học: bật, tắt lỗi
// của API rồi tải lại trang.
async function setBroken(
  broken: boolean,
) {
  await fetch("/api/tasks", {
    method: "PUT",
    headers: {
      "Content-Type":
        "application/json",
    },
    body: JSON.stringify({ broken }),
  });
  window.location.reload();
}

export default function ApiSwitch() {
  return (
    <p>
      <button
        onClick={() => setBroken(true)}
      >
        Làm API hỏng
      </button>{" "}
      <button
        onClick={() => setBroken(false)}
      >
        Sửa API
      </button>
    </p>
  );
}
