import { z } from "zod";

// Danh sách việc, lưu trong bộ nhớ
const tasks = [
  { id: 1, title: "Học useQuery" },
  { id: 2, title: "Học fetch" },
];

// Đồ dựng cho bài học: true thì GET
// trả 500. Tắt server là về false.
let broken = false;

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
  if (broken) {
    return Response.json(
      { error: "API đang hỏng" },
      { status: 500 },
    );
  }
  return Response.json(tasks);
}

// Khuôn của body khi bật, tắt lỗi
const Switch = z.object({
  broken: z.boolean(),
});

// PUT /api/tasks: bật, tắt lỗi
export async function PUT(req: Request) {
  const body: unknown = await req
    .json()
    .catch(() => null);
  const result = Switch.safeParse(body);
  if (!result.success) {
    return Response.json(
      { error: "broken là true/false" },
      { status: 400 },
    );
  }
  broken = result.data.broken;
  return Response.json({ broken });
}
