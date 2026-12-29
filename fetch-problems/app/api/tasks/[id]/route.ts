import { z } from "zod";

// Danh sách việc. Việc số 1 cố ý
// trả lời chậm hơn việc số 2.
const tasks = [
  { id: 1, title: "Học useEffect", wait: 3000 },
  { id: 2, title: "Học useQuery", wait: 1000 },
];

// id trên đường dẫn phải là số nguyên dương
const Id = z.coerce.number().int().positive();

function sleep(ms: number) {
  return new Promise((resolve) =>
    setTimeout(resolve, ms),
  );
}

// GET /api/tasks/1: trả một việc
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const result = Id.safeParse((await params).id);
  if (!result.success) {
    return Response.json({ error: "id phải là số nguyên dương" }, { status: 400 });
  }
  const task = tasks.find((t) => t.id === result.data);
  if (!task) {
    return Response.json({ error: "Không tìm thấy việc" }, { status: 404 });
  }
  await sleep(task.wait);
  return Response.json({ id: task.id, title: task.title });
}
