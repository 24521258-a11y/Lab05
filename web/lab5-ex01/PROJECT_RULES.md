# Quy tắc dự án — Lab 5 Ex 0.1

## Phạm vi

Mini-app React 19 + Vite (JSX) minh họa reducer thuần, tách context cho state và dispatch, và đồng bộ giao diện sáng/tối. Mã, kiểm thử, dependency, lockfile và tài liệu của lab nằm trong `web/lab5-ex01/`. Giữ nguyên README gốc, notebook, dữ liệu CSV và các kết quả dự báo hiện có. Demo dùng nội dung tĩnh cho Reels và Evidence.

## React

- Dùng `useReducer(appReducer, initialState)`, khởi tạo với `{ theme: 'dark', activeTab: 'reels' }`. `TOGGLE_THEME` và `SET_ACTIVE_TAB` chỉ đổi trường tương ứng và giữ các trường khác. Với action lạ, tab không hợp lệ hoặc tab đã chọn, trả lại đúng tham chiếu state cũ. Reducer tránh mutation và không truy cập DOM, storage, clock, random hoặc mạng.
- Tách `AppStateContext` và `AppDispatchContext`. Truyền trực tiếp hàm dispatch ổn định của React. Hooks báo lỗi rõ ràng khi dùng ngoài provider. Đo consumer chỉ dispatch với children/props ổn định.
- Đồng bộ `document.documentElement.dataset.theme` trong effect phụ thuộc `[theme]`. Định nghĩa CSS tokens theo `data-theme`. Giới hạn subscription của ThemeToggle theo theme bằng context riêng hoặc lớp bọc truyền theme đến component memo hóa. Kiểm tra render khi đổi tab và khi đổi theme.
- Dùng HTML semantic, `className` và nút có `type="button"`. Nút “Dark mode” có tên truy cập ổn định, `aria-pressed` phản ánh theme tối và focus dễ thấy. Kiểm thao tác bằng bàn phím, chuột và ở chiều rộng 375 px. Giữ StrictMode nếu scaffold hỗ trợ và ghi rõ ảnh hưởng của nó khi đo render. Tuân thủ quy tắc lint cho dependencies của hooks.

## Git

- Làm trên `ex-0.1` của `https://github.com/24520637/STAT3013.Q21_Group03`. Tiếp tục lịch sử remote nếu nhánh tồn tại. Khi P00 kiểm tra, remote chưa có nhánh nên tạo nhánh cục bộ từ `origin/main` tại `fcca27cee541627bb501dec3ba97fb4fe7e02c41`.
- Kiểm tra branch, status và diff trước khi sửa, stage đúng phạm vi và tách commit theo WBS. Theo dõi lockfile, loại dependency đã cài, file build và credential khỏi commit. Chỉ push tại T06, không force-push hay merge vào main. Đối chiếu SHA local với SHA remote sau push.

## Audit

- Ghi prompt thực tế, lệnh hoặc thao tác, kết quả và SHA theo từng lượt. Với kiểm thử render, ghi fixture, baseline, tương tác và số đo. Nếu có StrictMode, phân biệt lượt gọi render phát triển với cập nhật được đo.
- Với mỗi lỗi AI thực sự được phát hiện, ghi theo thứ tự: prompt gốc, đoạn code lỗi gốc, cách phát hiện và kết quả trước sửa, nguyên nhân, diff sửa, cách kiểm lại và kết quả sau sửa.
- Rà riêng mutation reducer, logic theme và render cascades. Mục tiêu là ít nhất ba lỗi có bằng chứng. Nếu chưa đủ, kiểm thêm edge case hoặc baseline và báo số lỗi thực tế. Không tạo lỗi để tính đủ. Ghi bằng chứng trong README và prompt log của lab ở T05.
