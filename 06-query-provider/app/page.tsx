import QueryCheck from "./QueryCheck";
import TaskList from "./TaskList";

export default function Home() {
  return (
    <main>
      <h1>Việc cần làm</h1>
      <QueryCheck />
      <TaskList />
    </main>
  );
}
