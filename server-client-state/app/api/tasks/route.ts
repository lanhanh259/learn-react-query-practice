import { z } from "zod";

// Danh sách việc, lưu trong bộ nhớ.
// Tắt server là mất việc mới thêm.
const tasks = [
  {
    id: 1,
    title: "Học useQuery",
    done: true,
  },
  {
    id: 2,
    title: "Học fetch",
    done: false,
  },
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

// Khuôn của body khi thêm việc
const NewTask = z.object({
  title: z.string().trim().min(1),
});

// POST /api/tasks: thêm một việc
export async function POST(req: Request) {
  const body: unknown = await req
    .json()
    .catch(() => null);
  const result = NewTask.safeParse(body);
  if (!result.success) {
    return Response.json(
      { error: "title là bắt buộc" },
      { status: 400 },
    );
  }
  const task = {
    id: tasks.length + 1,
    title: result.data.title,
    done: false,
  };
  tasks.push(task);
  return Response.json(task, { status: 201 });
}
