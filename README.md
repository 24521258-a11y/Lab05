# Lab 05 · Ex 1.2 · Reels API

Express 5 và Mongoose 8. Dùng Node 22.12+ và MongoDB cục bộ.

```sh
cd server
npm ci
cp .env.example .env
npm run seed
npm start
```

| Method | Endpoint | Kết quả |
| --- | --- | --- |
| GET | `/api/v2/reels` | Danh sách reel |
| GET | `/api/v2/reels/:id` | Một reel |
| PATCH | `/api/v2/reels/:id/endorse` | Tăng một lượt bằng `$inc`, trả bản ghi mới |

PATCH nhận body rỗng hoặc `{}`. Request gửi lại thành công sẽ tăng thêm lần nữa.
`npm test` chạy với MongoDB cô lập. Để chạy adapter browser Ex 1.1, khởi động API thử bằng
`node scripts/demo-test-server.js` (cổng 4402) rồi làm theo hướng dẫn của Ex 1.1.

[Kiểm thử](VERIFICATION_REPORT.md) · [Audit](AI_FAILURE_AUDIT.md) · [WBS](TASK_DECOMPOSITION.md)
