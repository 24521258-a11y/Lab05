# Kiểm thử Ex 1.1

| Hạng mục | Kết quả |
| --- | --- |
| `npm run test:unit` | 7/7 |
| `npm test` với Chromium | 7/7 |
| `npm run build` | Đạt |
| `ffprobe` | VP9 384 × 576, 60 fps, Opus |
| `VITE_REELS_API=true REELS_API_TARGET=http://127.0.0.1:4402 npm test` | 1/1 với API Ex 1.2 và MongoDB cô lập |

Bài tích hợp xác minh UI nhận count từ MongoDB sau một PATCH, rồi hiển thị lỗi 503 mà giữ nguyên count.
