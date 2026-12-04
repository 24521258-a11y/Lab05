# WBS — Lab 5 Ex 0.1

Thư mục lab là `web/lab5-ex01/`. Đường dẫn đầu ra trong bảng tính từ thư mục này. Tên commit là dự kiến. Ghi lại lệnh thực chạy, kết quả và SHA khi hoàn tất từng task.

| ID | Phụ thuộc | Đầu ra | Tiêu chí đạt và cách kiểm | Tiêu chí trượt | Commit dự kiến | Trạng thái |
| --- | --- | --- | --- | --- | --- | --- |
| P00 | — | `PROJECT_RULES.md`, `TASK_DECOMPOSITION.md`, `EX01_PROMPT_LOG.md` | Đọc README, kiểm status, origin, cây file và nhánh remote. Kiểm tra phạm vi, quy tắc, WBS và đối chiếu prompt log với bản đính kèm. Rà diff trước commit. | Sai nhánh hoặc phạm vi, thiếu task hay có sửa mã/đồ án dự báo. | `docs(ex01): add project rules, WBS and prompt log` | Hoàn tất |
| T00 · Scaffold | P00 | `package.json`, `package-lock.json`, `index.html`, `src/main.jsx`, `src/App.jsx`, `vite.config.js`, `.gitignore`, cấu hình lint nếu có sẵn | React 19, Vite JSX, dev/build scripts, trang hiển thị tiêu đề Ex 0.1. Chạy `npm ci`, `npm run build`, mở trang qua `npm run dev` và kiểm entry point. Giữ StrictMode nếu scaffold hỗ trợ. | Cài hoặc build lỗi, trang không mở, thiếu lockfile hoặc theo dõi thư mục sinh tự động. | `chore(ex01): scaffold React 19 app` | Hoàn tất |
| T01 · Reducer | T00 | `src/state/appReducer.js`, `src/state/appReducer.test.js` | Chạy `node --test src/state/appReducer.test.js` để kiểm initial state, toggle hai chiều, đổi tab, giữ trường khác, identity với action lạ/tab sai/tab trùng và dữ liệu Object.freeze. Đọc diff để kiểm side effects. | Mutation, side effect, giá trị sai hoặc no-op trả object mới. | `055b3c8` · `feat(ex01): add pure app reducer` | Hoàn tất |
| T02 · Provider và split context | T01 | `src/context/`, `src/main.jsx`, `src/components/TabButtons.jsx`, `tests/context.spec.js` và fixture | Kiểm hook ngoài provider, dispatch cập nhật view và giữ cùng reference. Dùng Profiler hoặc render counter với children/props ổn định để xác nhận consumer chỉ dispatch không cập nhật vì state context. Ghi ảnh hưởng của StrictMode. | Context dùng chung cho state/dispatch, reference dispatch đổi hoặc phép đo ổn định cho thấy consumer chỉ dispatch cập nhật do state. | `7349647` · `feat(ex01): split state and dispatch contexts` | Hoàn tất |
| T03 · Theme sync | T02 | `src/context/AppProvider.jsx`, `src/components/ThemeToggle.jsx`, `src/styles.css` | Mở demo, kiểm `dataset.theme` lúc mount và sau hai lần bấm là dark → light → dark. Đổi tab giữ theme. Dùng Tab và Space hoặc Enter để kiểm focus, kích hoạt và `aria-pressed`. Rà effect theo `[theme]` và subscription của nút. | DOM lệch state, đổi tab đảo theme, reducer chạm DOM hoặc nút thiếu hành vi truy cập. | `3f5d251` · `feat(ex01): sync accessible theme toggle` | Hoàn tất |
| T04 · Demo và đo render | T03 | `src/App.jsx`, thành phần demo, CSS, `tests/demo.spec.js` và `evidence/demo-dark.png` | Chuyển Reels/Evidence và theme bằng chuột và bàn phím, kiểm không tràn ở 375 px. Đo từ baseline ổn định để xác nhận ThemeToggle cập nhật khi đổi theme và không cập nhật khi chỉ đổi tab. Đo riêng consumer chỉ dispatch. Lưu ảnh nếu browser hỗ trợ, hoặc lưu log/test kèm cách tái hiện. | View sai, tràn ngang, thao tác thất bại hoặc kết quả render không đạt/thiếu baseline. | `ac5a3e4` · `feat(ex01): complete demo and verify renders` | Hoàn tất |
| T05 · Kiểm thử và audit | T04 | `AI_FAILURE_AUDIT.md`, `README.md`, `EX01_PROMPT_LOG.md`, `VERIFICATION_REPORT.md`, `TASK_DECOMPOSITION.md` | Chạy lint nếu có, build, reducer tests và thao tác demo. Rà code AI T01–T04, kiểm mutation/theme/render cascades. Ghi trước/sau cho từng lỗi. Nếu chưa đủ ba lỗi, kiểm thêm và ghi số thực. | Kiểm thử lỗi, thiếu bằng chứng bắt buộc, bỏ qua nhánh kiểm bổ sung khi thiếu ba lỗi hoặc tạo bằng chứng giả. | `89967a2` cho bản sửa test server và `docs(ex01): record verification and AI audit` cho tài liệu | Hoàn tất, ghi số lỗi quan sát thực tế |
| T06 · Rà commit và push | T05 | Nhánh remote `ex-0.1` và bản ghi SHA/kết quả | Chạy `git status`, `git log`, `git diff --check` và xem diff với nhánh gốc. Kiểm đúng origin, sạch worktree, không có credential, `node_modules`, `dist` hay thay đổi đồ án dự báo. Chạy `git push -u origin ex-0.1` rồi đối chiếu SHA bằng `git ls-remote --heads origin refs/heads/ex-0.1`. | Sai nhánh/remote/phạm vi, push lỗi hoặc SHA khác nhau. | Dùng các commit đã rà, không cần commit rỗng. | Hoàn tất |

## Nhật ký P00

- Prompt thực tế: P00 trong tệp đính kèm `EX01_PROMPT_LOG.md`, với chỉ định đặt app tại `web/lab5-ex01/` và dừng sau hai tài liệu.
- Kiểm remote bằng `git ls-remote --heads` cho `refs/heads/ex-0.1` (không có kết quả) và `git ls-remote --symref` (HEAD trỏ main, hai nhánh main và code_results).
- Clone repo, tạo nhánh bằng `git switch -c ex-0.1 --no-track origin/main`, rồi chạy `git status --short --branch`, `git remote -v`, `git ls-tree -r --name-only HEAD`, `cat README.md` và `git log -1 --oneline`. Worktree ban đầu sạch, HEAD tại `fcca27c`. README mô tả đồ án dự báo chạy qua Colab với notebook và CSV tải từ Kaggle.
- P00 tạo hai tài liệu kế hoạch. Ở đầu lượt P01, chuyển hai tài liệu vào thư mục lab, sao chép nguyên văn prompt log đính kèm và dùng `cmp` để đối chiếu trước khi commit nhóm tài liệu.

## Nhật ký P01 / T00

- Trên `ex-0.1`, kiểm tra `git status --short --branch --untracked-files=all` và `git remote -v` trước khi sửa. Commit tài liệu: `762a4891fa12c1bb06e3df2a227b5bf58c2cb3b1`. Sau commit này, worktree sạch.
- Tạo scaffold JSX trực tiếp trong thư mục lab để giữ các tệp Markdown. Entry point dùng `createRoot` và `StrictMode`. Lab chưa có cấu hình lint nên chỉ khai báo script `dev` và `build`.
- Với Node 24.22.3 và npm 11.19.1, chạy `export npm_config_cache=/workspace/work/lab5-ex01-npm-cache` vì cache mặc định không ghi được. Chạy `npm install` để tạo lockfile, sau đó `npm ci` cài lại thành công 19 gói. `npm ls --depth=0` xác nhận React và React DOM 19.3.1, Vite 8.4.1 và plugin React 6.3.1.
- Chạy `npm run build`. Vite xử lý 15 module, tạo `dist/index.html` và bundle JS trong 373 ms.
- Chạy `npm run dev -- --host 127.0.0.1 --port 5173 --strictPort`. `curl -fsS http://127.0.0.1:5173/` xác nhận HTML trỏ tới `/src/main.jsx`. Kiểm qua Playwright + Chromium headless tại URL đó. Kết quả: HTTP 200, tiêu đề trang và heading hiển thị tại `#root main h1` đều là “Ex 0.1”, không có lỗi JavaScript trên trang. Công cụ kiểm tra browser nằm ngoài thư mục lab.
- `git check-ignore -v node_modules/ dist/` xác nhận Git bỏ qua hai thư mục sinh ra. `cmp` xác nhận prompt log vẫn trùng bản đính kèm. Các bước kiểm tra scaffold không phát hiện lỗi do code AI sinh.
- Tra SHA của commit scaffold chứa nhật ký này bằng `git log -1 --format=%H --fixed-strings --grep='chore(ex01): scaffold React 19 app'`.

## Nhật ký P02–P06

| Prompt | Thao tác và lệnh kiểm | Kết quả |
| --- | --- | --- |
| P02 | `node --test src/state/appReducer.test.js` | 4 test reducer đạt, gồm đầu vào freeze và no-op giữ nguyên tham chiếu. |
| P03 | `npm run test:unit`, `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test` | 6 unit test và 1 browser test đạt ở checkpoint P03. Đổi tab cập nhật state nhưng dispatch giữ nguyên tham chiếu và consumer chỉ dispatch không thêm lượt render. Lượt browser kế tiếp phát hiện khóa Vite sót lại. |
| P04 | `npm run test:unit`, `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test` hai lần, `npm run build` | 7 unit test đạt. Hai lượt browser sau khi sửa đều đạt 3/3. Kiểm dark → light → dark, trạng thái nút, bàn phím và số lần ghi thuộc tính khi đổi tab. Build đạt. |
| P05 | `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test`, `npm run build` | 5 browser test đạt, gồm kiểm bố cục ở 375/768/1440 px. Từ baseline StrictMode 2/2, đổi tab giữ 2/2, đổi theme thành 4/2 (ThemeToggle/TabButtons). Lưu [ảnh demo](evidence/demo-dark.png). |
| P06 | `npm ci`, `npm run test:unit`, `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test`, `npm run build` | Xem [báo cáo kiểm thử](VERIFICATION_REPORT.md) và [audit](AI_FAILURE_AUDIT.md) cho kết quả cuối và các biến thể mô phỏng. |

Tra SHA commit tài liệu P06 bằng `git log -1 --format=%H --fixed-strings --grep='docs(ex01): record verification and AI audit'`.

## Nhật ký P07

Đích xuất bản là `24521258-a11y/Lab05`, nhánh `ex-0.1`. Bản xuất giữ thư mục lab và thứ tự tám commit triển khai từ repo nguồn. SHA đổi vì cây và lịch sử của repo xuất bản chỉ chứa lab. README ở gốc dẫn tới hướng dẫn của lab.

| SHA nguồn | SHA trên Lab05 | Nội dung |
| --- | --- | --- |
| `762a489` | `bc0627c` | `docs(ex01): add project rules, WBS and prompt log` |
| `399a8d6` | `c92971d` | `chore(ex01): scaffold React 19 app` |
| `055b3c8` | `7437839` | `feat(ex01): add pure app reducer` |
| `7349647` | `b97d380` | `feat(ex01): split state and dispatch contexts` |
| `89967a2` | `08054da` | `fix(ex01): shut down the browser test server cleanly` |
| `3f5d251` | `5e2c458` | `feat(ex01): sync accessible theme toggle` |
| `ac5a3e4` | `5a4b694` | `feat(ex01): complete demo and verify renders` |
| `6a5ab1a` | `eeb23b7` | `docs(ex01): record verification and AI audit` |
