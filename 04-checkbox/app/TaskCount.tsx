import type { Task } from "./types";

export default function TaskCount({
  tasks,
}: {
  tasks: Task[];
}) {
  return (
    <p>Có {tasks.length} việc</p>
  );
}
