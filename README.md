# Lab 05 · Ex 2.2 · API chat và Change Streams

Dùng Node 22.12+ và MongoDB replica set. API Reels từ Ex 1.2 tiếp tục chạy.

```sh
cd server
npm ci
cp .env.example .env
npm test
npm start
```

Bật `CHAT_ENABLED=true`, đặt MongoDB URI của replica set, cấu hình Firebase Admin
qua Application Default Credentials và điền thông số Pusher. Giữ khóa bên ngoài Git.
Frontend có sẵn ở `web/lab5-ex01/` và dùng chung dự án Firebase.

| Method | Đường dẫn dưới /api/chat | Hành vi |
| --- | --- | --- |
| GET | `/rooms/:roomId/messages` | Tối đa 100 tin gần nhất |
| POST | `/rooms/:roomId/messages` | Lưu và trả 201 với tin mới |
| POST | `/pusher/auth` | Ký quyền đăng ký private channel |

Mọi route chat đòi Firebase ID token. Người gửi và vai trò do server xác định.
Kênh private yêu cầu đăng nhập. Lab cấp quyền cho người đã đăng nhập, không có
phân quyền thành viên theo từng phòng. Hạn mức ghi dùng bộ nhớ mỗi tiến trình.
Khi oplog đã hết hạn token, luồng bắt đầu tại thời điểm hiện tại, lịch sử lấy qua GET.

[Báo cáo kiểm thử](VERIFICATION_REPORT.md) · [AI failure audit](AI_FAILURE_AUDIT.md) · [WBS](TASK_DECOMPOSITION.md)
