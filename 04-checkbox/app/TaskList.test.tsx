/// <reference types="vite/client" />
import { afterEach, expect, test } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import TaskList from "./TaskList";
// Chữ của file TaskList.tsx, để kiểm cách viết
import source from "./TaskList.tsx?raw";

afterEach(cleanup);

const tasks = [
  { id: 1, title: "Việc A", done: true },
  { id: 2, title: "Việc B", done: false },
];

// Bài này chưa lọc: lúc nào danh sách cũng đủ việc.
// Dùng /.../ để vẫn tìm thấy khi sau tên việc có thêm chữ.
function expectAllTasks() {
  screen.getByText(/Việc A/);
  screen.getByText(/Việc B/);
}

// Tìm ô tick qua chữ trong <label>
function getBox() {
  return screen.getByRole<HTMLInputElement>("checkbox", { name: "Ẩn việc đã xong" });
}

test("lúc đầu ô chưa tick, chữ là Đang hiện mọi việc", () => {
  render(<TaskList tasks={tasks} />);
  expect(getBox().checked, "lúc đầu ô phải chưa tick: useState(false)").toBe(false);
  screen.getByText("Đang hiện mọi việc");
  expect(screen.queryByText("Đang ẩn việc đã xong")).toBeNull();
  expectAllTasks();
});

test("tick ô thì ô có dấu tick và chữ đổi", () => {
  render(<TaskList tasks={tasks} />);
  fireEvent.click(getBox());
  expect(getBox().checked, "bấm ô thì ô phải được tick").toBe(true);
  screen.getByText("Đang ẩn việc đã xong");
  expect(screen.queryByText("Đang hiện mọi việc")).toBeNull();
  expectAllTasks();
});

test("bỏ tick thì chữ về như lúc đầu, danh sách vẫn đủ", () => {
  render(<TaskList tasks={tasks} />);
  fireEvent.click(getBox());
  fireEvent.click(getBox());
  expect(getBox().checked, "bấm lần hai thì ô phải bỏ tick").toBe(false);
  screen.getByText("Đang hiện mọi việc");
  expectAllTasks();
});

test("ô tick có kiểm soát: checked lấy từ state", () => {
  // Bỏ comment trước khi đọc chữ
  const code = source.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
  expect(code, "thiếu checked={...}: ô tick phải hiện theo state").toMatch(/\bchecked=\{(?!\s*(true|false)\s*\})/);
  expect(code, "thiếu onChange: bấm ô phải đổi state").toMatch(/onChange=\{/);
});
