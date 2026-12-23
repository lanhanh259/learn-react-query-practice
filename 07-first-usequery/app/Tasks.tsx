import TaskCount from "./TaskCount";
import TaskList from "./TaskList";

// Hai component cùng cần danh sách
export default function Tasks() {
  return (
    <>
      <TaskCount />
      <TaskList />
    </>
  );
}
