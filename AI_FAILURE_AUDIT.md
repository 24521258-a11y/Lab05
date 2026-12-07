# AI failure audit · Ex 2.2

## Lỗi quan sát được — API của ChangeStream

Yêu cầu là dùng MongoDB Change Streams trên kết nối Mongoose 8 và chờ stream sẵn sàng trước khi nhận POST. Bản đầu đặt `stream = Message.watch(pipeline, options)`, rồi gọi `await stream.tryNext()`.

`npm test` trên MongoDB 7.0.24 báo `TypeError: stream.tryNext is not a function`. Wrapper do Mongoose trả về không có giao diện iterator của MongoDB driver.

```diff
- stream = Message.watch(pipeline, options)
+ stream = Message.db.db.collection(Message.collection.name).watch(pipeline, options)
```

Dùng collection của driver trên chính kết nối Mongoose cho luồng watch. Model Mongoose vẫn đảm nhiệm schema và truy vấn REST.

Kiểm lại `MONGOMS_DOWNLOAD_DIR=<cache> npm test` đạt 5/5. Test replica set xác
nhận publish đúng ID và khôi phục luồng sau lỗi truyền thử nghiệm.
