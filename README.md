# Lab 05 · Ex 3.2 · Xác nhận trước khi gửi

WebMCP chỉ đề xuất tin nhắn cho phòng hiện tại. Hộp thoại hiển thị nội dung và phòng trước khi gửi.

Dùng Node 22.12+.

```sh
cd web/lab5-ex01
npm ci
npm run dev
```

Để chạy chat trực tiếp, cấu hình Firebase/Pusher trong `web/lab5-ex01/.env` và khởi động `server/` theo [Ex 2.2](https://github.com/24521258-a11y/Lab05/tree/ex-2.2). Với trình duyệt có WebMCP, công cụ `sendSupportMessage` xuất hiện sau đăng nhập. Danh mục công cụ phục vụ tại `/llms.txt`. Xem [đối chiếu Lab 1–5](CURRICULUM_NOTES.md).

[Báo cáo kiểm thử](VERIFICATION_REPORT.md) · [AI failure audit](AI_FAILURE_AUDIT.md) · [WBS](TASK_DECOMPOSITION.md)
