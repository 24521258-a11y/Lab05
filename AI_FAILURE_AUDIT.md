# AI failure audit · Ex 2.1

## Rà soát thiết kế

Slide 13 yêu cầu kết nối theo phòng. Slide 26 minh họa callback ổn định qua dispatch.
Code dùng `useEffectEvent` của React 19 và effect theo `[roomId, connect]`, với
`connect` ổn định theo phiên đăng nhập. Kiểm `tests/realtime.spec.js` xác nhận
tin đến không tạo kết nối mới. Cleanup gỡ listener, hủy yêu cầu cấp quyền kênh,
unsubscribe và disconnect. SDK chỉ dùng API Firebase modular.

Kiểm thử nhánh này chưa phát hiện lỗi triển khai cần sửa.
