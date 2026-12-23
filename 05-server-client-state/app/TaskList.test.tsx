/// <reference types="vite/client" />
import { afterEach, expect, test } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import TaskList from "./TaskList";
// Chữ của file TaskList.tsx, để kiểm cách viết
import source from "./TaskList.tsx?raw";

afterEach(cleanup);

// Dữ liệu từ server: một việc chưa xong, một việc đã xong
const tasks = [
  { id: 1, title: "Việc A", done: false },
  { id: 2, title: "Việc B", done: true },
];

test("lúc đầu ô chưa tick, hiện đủ việc", () => {
  render(<TaskList tasks={tasks} />);
  const box = screen.getByLabelText<HTMLInputElement>("Ẩn việc đã xong");
  expect(box.checked).toBe(false);
  screen.getByText(/Việc A/);
  screen.getByText(/Việc B/);
});

test("tick ô thì ẩn việc đã xong", () => {
  render(<TaskList tasks={tasks} />);
  fireEvent.click(screen.getByLabelText("Ẩn việc đã xong"));
  screen.getByText(/Việc A/);
  expect(screen.queryByText(/Việc B/)).toBeNull();
});

test("server có dữ liệu mới thì danh sách đổi theo", () => {
  const { rerender } = render(<TaskList tasks={tasks} />);
  fireEvent.click(screen.getByLabelText("Ẩn việc đã xong"));
  // Bấm "Tải lại": component cha truyền danh sách mới vào
  const newTasks = [...tasks, { id: 3, title: "Việc C", done: false }];
  rerender(<TaskList tasks={newTasks} />);
  screen.getByText(/Việc C/);
  // Bộ lọc là client state: vẫn giữ sau khi dữ liệu đổi
  expect(screen.queryByText(/Việc B/)).toBeNull();
});

test("không tạo state cho danh sách", () => {
  // Chỉ một useState (ô tick), không dùng useEffect
  expect(source.match(/useState\(/g), "chỉ được một useState: ô tick").toHaveLength(1);
  expect(source, "không cần useEffect: danh sách tính khi render").not.toContain("useEffect");
});
