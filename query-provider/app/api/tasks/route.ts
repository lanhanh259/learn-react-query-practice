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

// GET /api/tasks: trả danh sách việc
export async function GET() {
  await wait();
  return Response.json(tasks);
}
