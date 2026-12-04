# Lab 5 Ex 0.1 · Báo cáo kiểm thử

Môi trường kiểm thử cuối dùng Node 24.22.3, npm 11.19.1 và Chromium 156 trên Linux.

| Hạng mục | Kết quả | Bằng chứng |
| --- | --- | --- |
| Cài từ lockfile | Đạt | `npm ci` cài 22 gói. |
| Production build | Đạt | `npm run build`: Vite 8.4.1 xử lý 21 module, tạo HTML, CSS và JS trong 438 ms. |
| Reducer và hook guard | Đạt | `npm run test:unit`: 7/7, gồm 4 test reducer và 3 test hook ngoài provider. |
| Theme, bàn phím và bố cục | Đạt | `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test`: 5/5. Kiểm chuột, Tab, Space, Enter, focus, `aria-pressed`, `data-theme`, không lỗi JS và không tràn ngang ở 375/768/1440 px. |
| Cô lập render | Đạt | Playwright đo lượt gọi trực tiếp của hai component. Xem số đo bên dưới. |
| Dependency audit | Đạt | `npm audit --json` báo 0 lỗ hổng tại thời điểm chạy. |
| AI failure audit | Đã ghi | 1 lỗi thực tế, đã sửa, và 3 ca mô phỏng có bằng chứng trước/sau. [Chi tiết audit](AI_FAILURE_AUDIT.md) |
| Phạm vi truy cập | Đã kiểm bàn phím | Lab chưa có lint script và chưa chạy kiểm toán accessibility toàn diện. |

## Đo render

Playwright chèn bộ đếm ở đầu hàm `ThemeToggle` và `TabButtons` trong các module Vite phục vụ. Hook và component sản phẩm giữ nguyên. Mỗi số là số lượt gọi tích lũy. StrictMode chạy thêm các lượt gọi trong môi trường dev.

| Tương tác | ThemeToggle | TabButtons |
| --- | ---: | ---: |
| Mount trên Reels, theme dark | 2 | 2 |
| Chuyển sang Evidence | 2 | 2 |
| Đổi theme sang light | 4 | 2 |

Fixture riêng dùng đúng `AppProvider` và `TabButtons` để xác minh dispatch giữ cùng tham chiếu sau khi state đổi. Xem [ảnh Evidence với focus từ bàn phím](evidence/demo-dark.png) và [các mốc triển khai](TASK_DECOMPOSITION.md).
