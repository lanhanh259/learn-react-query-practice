# learn-react-query-practice

Code thực hành của khoá React Query trên trang học. Mỗi bài một thư mục. Mỗi thư mục là một project Next.js có sẵn API `/api/tasks`. Thư mục của một bài không có lời giải bài đó, nhưng có thể chứa lời giải bài trước.

| Thư mục | Bài |
|---|---|
| `react-query-start/` | React Query là gì (bài quan sát, không có bộ chấm) |
| `first-usequery/` | useQuery đầu tiên |
| `rq-shared-cache/` | Hai component, một lần gọi |
| `query-provider/` | Cài React Query vào Next.js |
| `rq-devtools/` | Nhìn vào cache bằng Devtools |
| `01-client-fetch/` | Lấy dữ liệu ở Client Component |
| `02-fetch-problems/` | Đếm request (bài quan sát, không có bộ chấm) |
| `03-lift-state/` | Gọi API ở component cha |
| `04-checkbox/` | Ô tick có kiểm soát |
| `05-server-client-state/` | Server state và client state |
| `08-query-states/` | Ba trạng thái |

## Lấy code

```bash
git clone https://github.com/lanhanh259/learn-react-query-practice.git
```

Khi có bài mới, gõ trong thư mục `learn-react-query-practice`:

```bash
git pull
```

## Chạy ba bài đầu

Cần Node.js 24.15 trở lên. Đổi tên thư mục theo bài bạn đang học.

```bash
cd react-query-start
npm install
npm run dev       # mở http://localhost:3001
```

Bài có bộ chấm (`first-usequery`, `rq-shared-cache`) thì chấm bằng `npm test`.

## Chạy `01-client-fetch`

Cần Node.js 24.15 trở lên.

```bash
cd 01-client-fetch
npm install
npm test          # chấm bài
npm run dev       # mở http://localhost:3001
```

## Chạy `02-fetch-problems`

Cần Node.js 24.15 trở lên.

```bash
cd 02-fetch-problems
npm install
npm run dev       # mở http://localhost:3001
```

Đây là bài quan sát: không có bộ chấm, chỉ chạy app rồi đếm request trong tab Network.

## Chạy `03-lift-state`

Cần Node.js 24.15 trở lên.

```bash
cd 03-lift-state
npm install
npm test          # chấm bài
npm run dev       # mở http://localhost:3001
```

## Chạy `04-checkbox`

Cần Node.js 24.15 trở lên.

```bash
cd 04-checkbox
npm install
npm test          # chấm bài
npm run dev       # mở http://localhost:3001
```

## Chạy `05-server-client-state`

Cần Node.js 24.15 trở lên.

```bash
cd 05-server-client-state
npm install
npm test          # chấm bài
npm run dev       # mở http://localhost:3001
```

## Chạy `query-provider`

Cần Node.js 24.15 trở lên.

```bash
cd query-provider
npm install
npm test          # chấm bài
npm run dev       # mở http://localhost:3001
```

## Chạy `rq-devtools`

Cần Node.js 24.15 trở lên.

```bash
cd rq-devtools
npm install
npm test          # chấm bài
npm run dev       # mở http://localhost:3001
```

## Chạy `08-query-states`

Cần Node.js 24.15 trở lên.

```bash
cd 08-query-states
npm install
npm test          # chấm bài
npm run dev       # mở http://localhost:3001
```
