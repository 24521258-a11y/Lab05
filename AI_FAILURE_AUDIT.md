# Audit Ex 0.2

Ca mô phỏng trong bản sao. Trong `src/state/archive.js`, thay biểu thức giới hạn trang
`Math.min(Math.max(requestedPage, 1), Math.max(pageCount, 1))` bằng
`Math.max(requestedPage, 1)`. Test `paging clamps` nhận trang 999 thay vì 3.
Khôi phục giới hạn trên và chạy lại
`node --test --test-name-pattern='paging clamps' src/state/archive.test.js`. Kết quả 1/1.
