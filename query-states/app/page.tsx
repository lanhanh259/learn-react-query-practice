import ApiSwitch from "./ApiSwitch";
import TaskList from "./TaskList";

export default function Home() {
  return (
    <main>
      <h1>Việc cần làm</h1>
      <ApiSwitch />
      <TaskList />
    </main>
  );
}
