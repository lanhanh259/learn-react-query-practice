"use client";

import { useSyncExternalStore }
  from "react";

// Đồ dựng cho bài học: công tắc
// giả làm API hỏng. Chưa cần đọc.
// Tick thì ghi cookie NAME,
// API đọc cookie này ở mỗi request.
const NAME = "api-hong-refetch";
const listeners =
  new Set<() => void>();

function subscribe(
  listener: () => void,
) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function isBroken() {
  return document.cookie
    .includes(`${NAME}=1`);
}

function setBroken(on: boolean) {
  document.cookie = on
    ? `${NAME}=1; path=/`
    : `${NAME}=; path=/; max-age=0`;
  listeners.forEach((l) => l());
}

export default
function BrokenApiSwitch() {
  const broken =
    useSyncExternalStore(
      subscribe,
      isBroken,
      () => false,
    );

  return (
    <label>
      <input
        type="checkbox"
        checked={broken}
        onChange={(e) =>
          setBroken(e.target.checked)
        }
      />
      {" "}API hỏng
    </label>
  );
}
