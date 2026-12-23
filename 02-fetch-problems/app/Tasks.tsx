import TaskCount from "./TaskCount";
import TaskList from "./TaskList";

// Hai component cùng cần danh sách việc.
// Mỗi component tự gọi /api/tasks.
export default function Tasks() {
  return (
    <>
      <TaskCount />
      <TaskList />
    </>
  );
}
