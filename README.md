# learn-react-query-practice

Code thực hành của khoá React Query trên trang học. Mỗi bài một thư mục, tên thư mục là id của bài. Mỗi thư mục là một project Next.js có sẵn API `/api/tasks`. Thư mục của một bài không có lời giải bài đó, nhưng có thể chứa lời giải bài trước.

| Thư mục | Bài |
|---|---|
| `react-query-start/` | React Query là gì (bài quan sát, không có bộ chấm) |
| `first-usequery/` | useQuery đầu tiên |
| `rq-shared-cache/` | Hai component, một lần gọi |
| `query-provider/` | Cài React Query vào Next.js |
| `rq-devtools/` | Nhìn vào cache bằng Devtools |
| `query-states/` | Đang tải, lỗi, có dữ liệu |
| `rq-query-error/` | Báo lỗi cho React Query |
| `server-client-state/` | Server state và client state |
| `rq-refetch/` | Nút Tải lại |
| `rq-refetch-triggers/` | Khi nào tự tải lại (bài quan sát, không có bộ chấm) |
| `client-fetch/` | Đọc code cũ: gọi API bằng useEffect (đọc thêm) |
| `fetch-problems/` | Đổi useEffect sang useQuery (đọc thêm) |

## Lấy code

```bash
git clone https://github.com/lanhanh259/learn-react-query-practice.git
```

Khi có bài mới, gõ trong thư mục `learn-react-query-practice`:

```bash
git pull
```

## Chạy một bài

Cần Node.js 24.15 trở lên. Ví dụ với bài “useQuery đầu tiên”; bài khác thì đổi tên thư mục ở lệnh `cd`.

```bash
cd first-usequery
npm install
npm test          # chấm bài
npm run dev       # mở http://localhost:3001
```

## Tên thư mục đã đổi

Thư mục trước đây có số ở đầu, nay đã xoá. Nếu bạn từng làm trong một thư mục cũ, tìm tên mới ở bảng dưới.

| Tên cũ | Tên mới |
|---|---|
| `01-client-fetch` | `client-fetch` |
| `02-fetch-problems` | `fetch-problems` |
| `05-server-client-state` | `server-client-state` |
| `06-query-provider` | `query-provider` |
| `07-first-usequery` | `first-usequery` |
| `08-query-states` | `query-states` |
