# Audit Ex 1.2

Ca mô phỏng trong bản sao. Thay `findByIdAndUpdate(id, { $inc: { endorsements: 1 } }, { new: true })`
bằng đọc document, tăng count trong JavaScript và gọi `save()`. Test 40 PATCH đồng thời
nhận các count trùng nhau. Khôi phục `$inc` và chạy lại
`node --test --test-name-pattern='concurrent PATCH' test/api.test.js`. Kết quả 1/1.
