# Lab 05 · Ex 1.1 · Reels

Luồng 15 record minh họa dùng WebM tự tạo, 60 fps. Video đủ 75% hiển thị được chọn để phát. Giao diện có điều khiển phát, tắt tiếng và ủng hộ. Reduced motion giữ chế độ phát thủ công.

```sh
cd web/lab5-ex01
npm ci
npm run dev
npx playwright install chromium
npm test
npm run build
```

Để nối API Ex 1.2, chạy server của nhánh đó và khởi động frontend với
`VITE_REELS_API=true REELS_API_TARGET=http://127.0.0.1:4000 npm run dev`.
Chế độ độc lập lưu lượt ủng hộ trong phiên hiển thị Reels.

[Kiểm thử](VERIFICATION_REPORT.md) · [Audit](AI_FAILURE_AUDIT.md) · [WBS](TASK_DECOMPOSITION.md)
