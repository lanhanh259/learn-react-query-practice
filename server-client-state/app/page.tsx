import AddTaskButton
  from "./AddTaskButton";
import Tasks from "./Tasks";

export default function Home() {
  return (
    <main>
      <h1>Việc cần làm</h1>
      <AddTaskButton />
      <Tasks />
    </main>
  );
}
