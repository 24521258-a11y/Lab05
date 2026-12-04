# Prompt log — Lab 5 Ex 0.1

Dùng từng khối theo thứ tự. Mỗi khối có thể gửi trực tiếp cho AI. Sau mỗi lượt, lưu prompt thực tế nếu có chỉnh lời, lệnh chạy, kết quả và commit. Các hành vi dưới đây được mô tả đầy đủ để Codex có thể làm từ repo, không cần đọc slide.

## P00 — Lập WBS và quy tắc dự án

> Hãy kiểm tra repo https://github.com/24520637/STAT3013.Q21_Group03. Đích là nhánh `ex-0.1` và bài Lab 5 Ex 0.1, một mini-app React 19 chứng minh pure reducer, split context và theme sync. Đọc README, git status, git remote và cây file. Nếu repo là đồ án dự báo, đặt app dưới `web/lab5-ex01/`, giữ nguyên notebook, CSV, README gốc. Nếu nhánh `ex-0.1` đã có trên remote, làm tiếp lịch sử nhánh đó. Tạo hoặc cập nhật PROJECT_RULES.md với phạm vi, quy tắc React, Git và audit. Tạo TASK_DECOMPOSITION.md gồm task ID, phụ thuộc, file đầu ra, tiêu chí pass/fail, cách test và commit. WBS phải bao gồm scaffold, reducer, provider, theme, demo, audit, commit/push. Chưa thực thi tính năng ở lượt này. Báo đường dẫn app dự kiến và trạng thái nhánh.

## P01 — T00 Scaffold chạy được

> Thực thi T00 của TASK_DECOMPOSITION.md. Kiểm tra `ex-0.1` và các thay đổi có sẵn trước khi sửa. Ở thư mục web đã chốt, dùng React 19 + Vite JSX, cài dependency và giữ lockfile. Tạo entry point, root HTML và một màn hình đơn có tiêu đề Ex 0.1. `StrictMode` giữ bật nếu được scaffold hỗ trợ. Định nghĩa script dev/build và lint nếu đã có cấu hình tương ứng. Loại thư mục sinh tự động khỏi Git. Chạy build, kiểm tra entry point và ghi lệnh thực tế vào WBS. Stage đúng file scaffold và tạo commit riêng. Báo SHA và path.

## P02 — T01 Pure appReducer

> Thực thi T01. Tạo module reducer có initialState `{ theme: 'dark', activeTab: 'reels' }`. Hỗ trợ TOGGLE_THEME và SET_ACTIVE_TAB cho hai tab reels/evidence. Hỗ trợ các giá trị đầu vào đã nêu, bỏ qua tab ngoài tập cho phép. Khi tab mới bằng tab hiện tại hoặc action không nhận diện, trả về state cũ. Khi đổi theme/tab, chỉ đổi field liên quan, dùng state mới, giữ fields còn lại. Reducer không gọi DOM, storage, clock, random hoặc network. Viết kiểm tra cho initialState, theme hai chiều, đổi tab, no-op state identity và đầu vào Object.freeze. Chạy test, xem diff và commit riêng cho reducer cùng kiểm tra của nó. Ghi nhận mọi đoạn code AI sinh bị test bắt lỗi trước khi sửa.

## P03 — T02 AppProvider và Context

> Thực thi T02. Tạo `src/context/AppProvider.jsx` hoặc tái sử dụng cấu trúc tương đương. Dùng `useReducer(appReducer, initialState)`, AppStateContext cấp state, AppDispatchContext cấp dispatch trực tiếp. Tạo hooks đọc hai Context và báo lỗi dễ hiểu nếu dùng ngoài provider. Bọc provider ở điểm vào demo. Tạo một consumer chỉ dispatch để đổi tab, một consumer đọc activeTab để hiển thị tab hiện tại. Xác minh giao diện nhận state sau action và dispatch giữ reference. Kiểm tra dispatch-only consumer trong fixture có children/props ổn định bằng Profiler hoặc render counter. Ghi phương pháp và kết quả, kể cả trường hợp StrictMode tạo vòng render phát triển bổ sung. Giữ lint dependency rules. Commit nhóm provider/context riêng.

## P04 — T03 Theme sync và nút truy cập được

> Thực thi T03. Đồng bộ `document.documentElement.dataset.theme = theme` trong effect của provider theo `[theme]`, để reducer tiếp tục thuần. CSS dùng theme tokens và selector `:root[data-theme='dark']`/light phù hợp. Tạo nút đổi theme dùng `type="button"`, keyboard focus rõ, tên truy cập ổn định như “Dark mode” và `aria-pressed` phản ánh dark. Nếu nút cần đọc trạng thái theme, cô lập subscription theo theme bằng một context chuyên biệt hoặc lớp bọc chỉ truyền theme với memo phù hợp. Dùng `className` trong JSX. Kiểm `dataset.theme` sau mount và sau hai lần click là dark → light → dark. Đổi tab không đảo theme. Kiểm Tab, Space hoặc Enter. Ghi test và commit riêng cho theme.

## P05 — T04 Demo và bằng chứng render

> Thực thi T04. Hoàn thiện demo nhỏ có tiêu đề, hai nút chọn view Reels/Evidence, vùng hiển thị view hiện tại và nút Dark mode. Nội dung mỗi view dùng text demo, không cần backend hoặc tính năng phát video. Dùng HTML semantic, kiểu focus dễ nhìn, layout không tràn khi xem ở 375px. Kiểm thử người dùng click và dùng bàn phím để đổi view/theme. Theo dõi ThemeToggle khi chỉ đổi activeTab, rồi xác nhận nó cập nhật khi đổi theme. Kiểm riêng consumer chỉ dispatch. Dùng React Profiler hoặc integration test với baseline rõ. Lưu ảnh nếu browser hỗ trợ, nếu không ghi log/test và cách tái hiện. Commit UI demo và đo render.

## P06 — T05 Kiểm thử và AI_FAILURE_AUDIT

> Thực thi T05. Chạy lại lint nếu có script, build, reducer tests và thao tác demo. Rà tất cả bản code AI đã sinh ở T01–T04. Với mỗi lỗi thực sự tìm được, bổ sung AI_FAILURE_AUDIT.md theo đúng thứ tự: prompt gốc, đoạn code lỗi gốc, thao tác/lệnh phát hiện và kết quả trước sửa, nguyên nhân, diff đã sửa, lệnh/thao tác kiểm lại và kết quả sau sửa. Cần ít nhất ba lỗi có bằng chứng. Kiểm riêng mutation reducer, logic theme và render cascades vì đó là các hành vi trọng tâm. Nếu thiếu ba lỗi, kiểm thêm baseline/edge case và ghi số lượng thực; không tự tạo lỗi để tính đủ. Cập nhật TASK_DECOMPOSITION.md, README và EX01_PROMPT_LOG.md với bằng chứng đã có. Tách mỗi sửa lỗi theo commit nếu sửa độc lập; commit phần docs riêng.

## P07 — T06 Push nhánh

> Thực thi T06 khi code và tài liệu đã đối chiếu với WBS. Chạy git status, git log, git diff --check và xem diff với nhánh gốc. Đảm bảo không commit credential, node_modules, dist hoặc thay đổi sang phần dự báo. Xác nhận nhánh hiện tại tên `ex-0.1` và origin đúng https://github.com/24520637/STAT3013.Q21_Group03. Push bằng `git push -u origin ex-0.1`, sau đó dùng `git ls-remote --heads origin refs/heads/ex-0.1` kiểm SHA. Không force-push hoặc merge main. Báo branch URL, từng SHA chính, kết quả lint/test/build, số lỗi audit có bằng chứng và bước còn thiếu nếu GitHub từ chối.

## Nhật ký thực thi P02–P06

Yêu cầu bổ sung: dùng cấu trúc tài liệu của repo mẫu trên nhánh ex0.1, với các ví dụ failure riêng cho bài lab. Các biến thể chủ động gieo lỗi được chạy trong bản sao cô lập và ghi là mô phỏng. [Repo mẫu](https://github.com/Aquarista01/24520039-DangHoaiAn-Lab05/tree/ex0.1)

- P02 tạo reducer và test. P03 nối provider và fixture kiểm render. P04 đồng bộ theme và kiểm bàn phím. P05 hoàn thiện demo, ghi số lượt render và lưu ảnh. Xem [WBS](TASK_DECOMPOSITION.md) để tra lệnh thực chạy và các commit tương ứng.
- P06 chạy lại bộ kiểm thử và build, lưu kết quả trong [báo cáo kiểm thử](VERIFICATION_REPORT.md). [Audit](AI_FAILURE_AUDIT.md) ghi mã lỗi, diff và bằng chứng kiểm lại cho từng ca.
- P07 đang chờ.
