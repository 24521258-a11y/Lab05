# AI failure audit · Ex 3.2

## Rà soát phần xác nhận

Slide 16 truyền cấu hình modal trực tiếp vào `requestUserInteraction` và gọi
trên model context. Giao diện có API này nhận một callback trên client của
lần gọi tool. Giao diện mới chỉ có tín hiệu hủy dùng dialog native của ứng dụng.
Khi API browser hỗ trợ điều phối tương tác, callback vẫn phải nhận xác nhận
tại dialog trước khi gửi. React 19 và CSS Modules theo lý thuyết Lab 3.
[Đặc tả WebMCP](https://webmachinelearning.github.io/webmcp/)

## Biến thể mô phỏng trong fixture

Browser báo `true` nhưng không gọi callback hiển thị dialog. Nếu chỉ tin giá trị
trả về, tool sẽ ghi khi người dùng chưa xem đề xuất. Test thứ hai trong
`tests/consent.spec.js` gửi phản hồi này. Bản đúng từ chối do thiếu quyết định
tại dialog và ghi nhận 0 POST. Test cũng xác nhận hủy khi tín hiệu bị abort.
