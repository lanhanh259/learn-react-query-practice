// Danh sách việc, lưu trong bộ nhớ
const tasks = [
  { id: 1, title: "Học useQuery" },
  { id: 2, title: "Học fetch" },
];

// Chờ 1 giây trước khi trả lời,
// để kịp thấy chữ "Đang tải..."
function wait() {
  return new Promise((resolve) =>
    setTimeout(resolve, 1000),
  );
}

// GET /api/tasks: trả danh sách việc.
// Công tắc "API hỏng" đang bật
// thì trả 500 ngay, không chờ.
export async function GET(
  req: Request,
) {
  const cookie =
    req.headers.get("cookie") ?? "";
  if (cookie.includes("api-hong=1")) {
    return Response.json(
      { error: "Server đang lỗi" },
      { status: 500 },
    );
  }
  await wait();
  return Response.json(tasks);
}
