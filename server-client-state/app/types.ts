// Kiểu của một việc API trả về
export type Task = {
  id: number;
  title: string;
  // true: đã xong, false: chưa xong
  done: boolean;
};
