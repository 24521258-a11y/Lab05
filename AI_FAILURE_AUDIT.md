# AI failure audit · Ex 3.1

## Sai khác giữa ví dụ slide và giao diện triển khai

Slide 15 ghi `parameters` và `readOnlyHint` ở tầng ngoài. Đặc tả dùng
`inputSchema` và `annotations.readOnlyHint`. Browser API có bản
`navigator.modelContext` dọn bằng unregister và bản
`document.modelContext` dọn bằng AbortSignal. Đã đối chiếu bằng
`tests/evidence-tools.spec.js`. [Đặc tả WebMCP](https://webmachinelearning.github.io/webmcp/)
