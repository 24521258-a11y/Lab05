# Audit Ex 1.1

Ca mô phỏng trong bản sao. Bỏ vòng lặp `if (id !== target) video.pause()` trong
effect của `useReelPlayback.js`. Khi cuộn sang reel thứ hai, Chromium báo video
trước vẫn phát (`paused: false` thay vì `true`). Khôi phục vòng lặp và chạy lại
`npm test -- tests/reels.spec.js --grep 'one eligible'`. Kết quả 1/1.
