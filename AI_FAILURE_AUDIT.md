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

## Homework review · 16 December 2026

The implementation brief is recorded in HOMEWORK.md. The following defects were reproduced on the first homework implementation. Run npm test -- homework.spec.js in web/lab5-ex01. The initial run passed three cases and failed the three regressions below. The corrected run passed all six.

### HW-A · Approved draft disappeared
Prompt 3 — “Require approval before staging a local draft.”
The generated Review had `const [draft, save] = useState('')` inside a component keyed by the filter. After approving Trace 01 and choosing Vega, the draft heading count was 0 instead of 1. Moved draft state to Homework and passed draft/save to Review. Retest “approved draft survives a filter change” found the saved draft.

### HW-B · Read quota reset
Prompt 3 — “Register queryEvidenceTelemetry, compareBanTimeline and draftCommunityAppeal with strict input validation.”
The tool factory used `let reads = []`. After 100 lookups, changing the player recreated the closure and allowed another read. Replaced the array with a page-owned `useRef([])` and retained timestamps in the previous 60 seconds. Retest “changing filters cannot reset the read quota” observed the limit message. This is a per-page demo quota.

### HW-C · Lost keyboard focus
Prompt 4 — “Use a responsive drawer at 600px.”
The selection handler used `switchRoom(id)` followed by `setOpen(false)`. At 375px the selected button disappeared with focus still inside the collapsed drawer. The keyboard assertion failed. A ref now returns focus to the drawer trigger when open. Retest “focus returns to the drawer after a mobile selection” passed using Enter.
