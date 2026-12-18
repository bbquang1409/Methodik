# Google Sync · Methodik 1.3.0

Mở Mục lục → Tài khoản trên HTTPS. Bản file cục bộ chỉ hỗ trợ đọc, lưu trên máy và sao lưu JSON. Nếu đã có ghi chú ở file cục bộ, xuất JSON và nhập trên web trước khi đăng nhập. Nhập JSON thay trạng thái hiện tại. Sao lưu trước khi thay. Bản DLL 4 Pilot có schema khác.

## Tái sử dụng
- Nạp google-sync.js, gọi GoogleSync.firebase(webConfig, namespace) một lần, rồi gọi GoogleSync.connect với backend, namespace, allow, read, validate, merge, apply và status. Xem js/account.js và js/reader-sync.js. Mỗi app cần namespace cố định và riêng. Không dùng lại namespace của ứng dụng đang tồn tại.
- read trả trạng thái JSON. validate kiểm tra và trả bản sao độc lập. merge(base, local, remote) phải thuần vì giao dịch có thể chạy lại. apply ghi xuống máy và cập nhật UI mà không kích hoạt changed lần nữa. Gọi changed() sau thay đổi của người dùng. Gọi close() khi tháo module.
- Phiên Google dùng Firebase app có tên riêng. Đồng bộ khi đăng nhập, sau chỉnh sửa, khi có mạng lại, khi tab hiện trở lại hoặc bấm đồng bộ. Không có listener thời gian thực. Trạng thái synced chỉ xác nhận lần giao dịch gần nhất. Nếu báo lỗi, kiểm tra quyền và bấm đồng bộ lại.
- Vị trí đọc lưu theo chương và mục, dùng thời gian thiết bị. Khi sửa đồng thời, hai ghi chú khác nhau có nội dung được giữ song song. Khi một bên xóa, bên kia sửa, ưu tiên giữ văn bản. Ghi chú vẫn ở localStorage sau khi đăng xuất. Dùng trên thiết bị cá nhân. Giới hạn payload 900.000 byte. Không gửi sách lên Firebase.

## Quyền máy chủ cần xác minh
Dự án mein-app-quang, domain bbquang1409.github.io. Bật Google trong Authentication. Dữ liệu đặt tại users/{uid}/apps/methodik-reader-v1. Kiểm tra luật đang áp dụng trước khi dùng dữ liệu cá nhân. Ghim tài khoản đầu tiên trên từng trình duyệt chỉ chống chọn nhầm. Giới hạn một chủ sở hữu trên server cần UID trong Firebase Authentication. Mẫu dưới đây đặt bên trong match /databases/{database}/documents và thay OWNER_UID ở Firebase Console, không đưa danh tính riêng vào repo.

```
match /users/{uid}/apps/methodik-reader-v1 {
  function owner() {
    return request.auth != null && request.auth.uid == uid
      && uid == 'OWNER_UID' && request.auth.token.email_verified == true
      && request.auth.token.firebase.sign_in_provider == 'google.com';
  }
  allow get: if owner();
  allow create, update: if owner()
    && request.resource.data.keys().hasOnly(['schema','payload','updatedAt'])
    && request.resource.data.schema == 1
    && request.resource.data.payload is string
    && request.resource.data.payload.size() <= 900000
    && request.resource.data.updatedAt == request.time;
}
```

Không thay toàn bộ rules của dự án bằng đoạn này. Nếu có luật rộng hơn trùng đường dẫn, cần loại riêng methodik-reader-v1 khỏi luật rộng đó. Kiểm tra owner được get/create/update, UID khác và phiên chưa đăng nhập bị từ chối, các tính năng cũ vẫn dùng được. Không đặt service account hoặc private key trên GitHub.

## Kiểm tra trước khi phát hành
Dùng hai hồ sơ trình duyệt với cùng tài khoản. Tạo ghi chú thử trên PC, kiểm tra trên điện thoại, chỉnh ở điện thoại, quay lại PC. Thử đổi tài khoản và mất kết nối. Bài thử giả lập không xác minh quyền thật.
