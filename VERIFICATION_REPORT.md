# Kiểm thử · Ex 2.2

`MONGOMS_DOWNLOAD_DIR=<cache> npm test` đạt 5/5 với MongoDB 7.0.24, gồm
một replica set thật. Kiểm 401, 400, 429, preflight cho POST, danh tính tin lấy
từ token, cấp quyền private channel và nhận insert với ID đã lưu.
Bộ phát mô phỏng lỗi một lần rồi nhận lại cùng insert qua stream.
Kiểm thử dùng token verifier và Pusher publisher mô phỏng.
