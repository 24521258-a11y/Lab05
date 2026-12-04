# Lab 5 Ex 0.1 · AI failure audit

Bộ audit có 1 lỗi quan sát trong quá trình triển khai và 3 ca mô phỏng độc lập. Các biến thể mô phỏng chạy trong bản sao scratch của lab. Mỗi biến thể trả mã 1 và cùng lệnh trả mã 0 khi khôi phục bản đúng. Chúng không được tính vào số lỗi quan sát trên nhánh.

| ID | Phân loại | Dấu hiệu phát hiện |
| --- | --- | --- |
| A01 | Quan sát được | Server Playwright không khởi động lại vì khóa Vite còn sót. |
| A02 | Mô phỏng | Tab không hợp lệ trả object mới dù các giá trị giữ nguyên. |
| A03 | Mô phỏng | Đổi tab ghi lại thuộc tính theme dù theme giữ nguyên. |
| A04 | Mô phỏng | Tham chiếu dispatch thay đổi sau chuyển tab. |

## A01 · Lỗi quan sát được trong cấu hình kiểm thử

**Prompt gốc (P03).** “Kiểm tra dispatch-only consumer trong fixture có children/props ổn định bằng Profiler hoặc render counter. Ghi phương pháp và kết quả, kể cả trường hợp StrictMode tạo vòng render phát triển bổ sung.”

**Mã lỗi gốc** (`playwright.config.js`).

```js
command: `npm run dev -- --host 127.0.0.1 --port ${port} --strictPort`,
```

**Cách phát hiện.** Chạy `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test` liên tiếp. Lần đầu suite chạy xong. Lần sau Vite báo `Found another Vite dev process for this project at http://127.0.0.1:4317/ (PID 2064)`. Playwright thoát mã 1 trước khi mở trình duyệt.

**Nguyên nhân.** Sau khi test runner dừng server theo cách cũ, Vite để lại khóa. PID 2064 đã ở trạng thái zombie, cổng 4317 đã trống, nhưng Vite vẫn coi bản ghi PID là tiến trình trùng.

**Diff sửa.**

```diff
-    command: `npm run dev -- --host 127.0.0.1 --port ${port} --strictPort`,
+    command: `node ./node_modules/vite/bin/vite.js --host 127.0.0.1 --port ${port} --strictPort`,
     url: baseURL,
+    gracefulShutdown: { signal: 'SIGTERM', timeout: 5000 },
```

**Kiểm lại.** Di chuyển đúng tệp cache của PID zombie ra thư mục scratch. Chạy lại `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test` hai lần liên tiếp. Cả hai lần đều mở server trên cổng 4317 thành công và đạt 3/3 browser test. Commit sửa: `89967a2`.

## A02 · Mô phỏng sai identity khi từ chối tab

**Prompt gốc (P02).** “Hỗ trợ các giá trị đầu vào đã nêu, bỏ qua tab ngoài tập cho phép.”

**Mã lỗi mô phỏng** (`src/state/appReducer.js`).

```js
if (action.tab !== 'reels' && action.tab !== 'evidence') {
  return { ...state }
}
```

**Cách phát hiện.** Chạy `node --test --test-name-pattern='preserves state identity' src/state/appReducer.test.js`. Với tab `archive`, Node báo `Values have same structure but are not reference-equal`.

**Nguyên nhân.** Phép spread tạo đối tượng mới cho action bị từ chối. React nhận tham chiếu mới dù không có trường nào đổi.

**Diff sửa.**

```diff
 if (action.tab !== 'reels' && action.tab !== 'evidence') {
-  return { ...state }
+  return state
 }
```

**Kiểm lại.** Khôi phục reducer và chạy lại cùng lệnh. 1/1 test được chọn đạt.

## A03 · Mô phỏng ghi DOM dư khi đổi tab

**Prompt gốc (P04).** “Đồng bộ `document.documentElement.dataset.theme = theme` trong effect của provider theo `[theme]`, để reducer tiếp tục thuần.”

**Mã lỗi mô phỏng** (`src/context/AppProvider.jsx`).

```js
useEffect(() => {
  document.documentElement.dataset.theme = theme
}, [state])
```

**Cách phát hiện.** Chạy `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test -- tests/theme.spec.js --grep 'switching tabs'`. MutationObserver nhận 1 lần ghi sau khi đổi sang Evidence. Test kỳ vọng 0 mặc dù `data-theme` vẫn là `light`.

**Nguyên nhân.** Đổi tab tạo state mới. Effect đang phụ thuộc vào cả state nên ghi lại giá trị theme khi chỉ có tab đổi.

**Diff sửa.**

```diff
   document.documentElement.dataset.theme = theme
-}, [state])
+}, [theme])
```

**Kiểm lại.** Khôi phục dependency `[theme]` và chạy lại cùng lệnh. 1/1 test đạt. Đổi tab ghi 0 lần và lần đổi theme tiếp theo ghi 1 lần.

## A04 · Mô phỏng dispatch đổi tham chiếu

**Prompt gốc (P03).** “Dùng `useReducer(appReducer, initialState)`, AppStateContext cấp state, AppDispatchContext cấp dispatch trực tiếp.”

**Mã lỗi mô phỏng** (`src/context/AppProvider.jsx`).

```jsx
<AppDispatchContext value={(action) => dispatch(action)}>
```

**Cách phát hiện.** Chạy `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test -- tests/context.spec.js`. Sau khi chọn Evidence, fixture báo `evidence: changed`. Test kỳ vọng `evidence: stable`.

**Nguyên nhân.** Hàm bao được tạo lại mỗi lần provider render. Context nhận tham chiếu mới và làm mất tính ổn định của dispatch.

**Diff sửa.**

```diff
-<AppDispatchContext value={(action) => dispatch(action)}>
+<AppDispatchContext value={dispatch}>
```

**Kiểm lại.** Khôi phục hàm dispatch trực tiếp và chạy lại cùng lệnh. 1/1 test đạt, gồm xác nhận tham chiếu ổn định và số lượt render của consumer chỉ dispatch giữ nguyên.
