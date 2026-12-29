import { Profiler } from "react";
import { afterEach, expect, test } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import TaskList from "./TaskList";

afterEach(cleanup);

// Danh sách server trả về: một việc chưa xong, một việc đã xong
const tasks = [
  { id: 1, title: "Việc A", done: false },
  { id: 2, title: "Việc B", done: true },
];
// Sau khi bấm "Tải lại": thêm một việc chưa xong, một việc đã xong
const newTasks = [
  ...tasks,
  { id: 3, title: "Việc C", done: false },
  { id: 4, title: "Việc D", done: true },
];

const list = () => document.querySelector("ul")?.textContent;
const box = () => screen.getByLabelText<HTMLInputElement>("Ẩn việc đã xong");

test("mới mở: ô chưa tick, hiện đủ việc", () => {
  render(<TaskList tasks={tasks} />);
  expect(box().checked, "lúc đầu ô phải chưa tick").toBe(false);
  expect(list(), "chưa tick thì phải hiện đủ việc").toContain("Việc A");
  expect(list(), "chưa tick thì phải hiện cả việc đã xong").toContain("Việc B");
});

test("tick ô thì ẩn việc đã xong, bỏ tick thì hiện lại", () => {
  render(<TaskList tasks={tasks} />);
  fireEvent.click(box());
  expect(box().checked, "bấm vào ô thì ô phải được tick").toBe(true);
  expect(list(), "tick ô thì việc chưa xong vẫn phải hiện").toContain("Việc A");
  expect(list(), "tick ô thì phải ẩn việc đã xong").not.toContain("Việc B");
  fireEvent.click(box());
  expect(list(), "bỏ tick thì phải hiện lại việc đã xong").toContain("Việc B");
});

test("tải lại xong có việc mới, ô chưa tick: hiện việc mới", () => {
  let commits = 0;
  const page = (data: typeof tasks) => (
    <Profiler id="list" onRender={() => { commits += 1; }}>
      <TaskList tasks={data} />
    </Profiler>
  );
  const { rerender } = render(page(tasks));
  commits = 0;
  rerender(page(newTasks));
  expect(list(), "tasks có việc mới mà danh sách chưa hiện: tính shown khi render, đừng cất vào useState").toContain("Việc C");
  // Bản chép được sửa lại sau khi render thì màn hình có lúc hiện danh sách cũ
  expect(commits, "danh sách còn nằm trong state và được sửa lại sau khi render: tính shown khi render").toBe(1);
});

test("tải lại xong có việc mới, ô đang tick: hiện việc mới chưa xong, ô vẫn tick", () => {
  const { rerender } = render(<TaskList tasks={tasks} />);
  fireEvent.click(box());
  rerender(<TaskList tasks={newTasks} />);
  expect(list(), "tasks có việc mới mà danh sách chưa hiện: tính shown khi render, đừng cất vào useState").toContain("Việc C");
  expect(list(), "ô đang tick thì việc mới đã xong phải bị ẩn").not.toContain("Việc D");
  expect(box().checked, "danh sách mới về thì ô vẫn phải tick").toBe(true);
});
