# Lab 5 Ex 0.1 · Pure Reducer & Split Context

Demo React 19 và Vite với hai chế độ xem Reels/Evidence và nút Dark mode. Mỗi chế độ dùng nội dung minh họa tĩnh.

## Kiến trúc

- `src/state/appReducer.js` cập nhật theme và tab theo action. Action không hợp lệ hoặc không làm đổi trạng thái giữ nguyên tham chiếu state.
- `AppProvider` cấp state, dispatch ổn định và giá trị theme qua ba context. `TabButtons` chỉ đọc dispatch. `ThemeToggle` đọc theme và dispatch.
- Effect trong provider đồng bộ theme với `data-theme` trên phần tử `html`. CSS đổi màu qua các token và nút Dark mode cập nhật `aria-pressed`.

## Chạy lab

Dùng Node 20.19+ trong dòng 20 hoặc Node 22.12 trở lên. Chạy từ gốc repo.

```sh
git switch ex-0.1
cd web/lab5-ex01
npm ci
npm run dev
```

Mở URL Vite in ra. Thử chuyển Reels/Evidence và đổi theme bằng chuột hoặc bàn phím.

## Kiểm thử và build

```sh
npm run test:unit
npx playwright install chromium
npm test
npm run build
```

Nếu dùng Chromium đã cài, đặt `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` thành đường dẫn trình duyệt trước khi chạy `npm test`. Server kiểm thử dùng cổng 4317 mặc định và có thể đổi bằng `PLAYWRIGHT_PORT`.

- [Báo cáo kiểm thử](VERIFICATION_REPORT.md)
- [AI failure audit](AI_FAILURE_AUDIT.md)
- [WBS và lịch sử triển khai](TASK_DECOMPOSITION.md)
- [Prompt log](EX01_PROMPT_LOG.md)
- [Ảnh demo Evidence ở chế độ tối](evidence/demo-dark.png)
