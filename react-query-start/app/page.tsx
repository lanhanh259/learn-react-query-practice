import AddTaskButton
  from "./AddTaskButton";
import CountA
  from "./ban-a/TaskCount";
import ListA
  from "./ban-a/TaskList";
import CountB
  from "./ban-b/TaskCount";
import ListB
  from "./ban-b/TaskList";

// Hai cột đặt cạnh nhau,
// màn hẹp thì tự xuống hàng
const columns = {
  display: "flex",
  flexWrap: "wrap",
  gap: 48,
} as const;

export default function Home() {
  return (
    <main>
      <h1>Việc cần làm</h1>
      <AddTaskButton />
      <div style={columns}>
        <section>
          <h2>Bản A: tự gọi API</h2>
          <CountA />
          <ListA />
        </section>
        <section>
          <h2>Bản B: React Query</h2>
          <CountB />
          <ListB />
        </section>
      </div>
    </main>
  );
}
