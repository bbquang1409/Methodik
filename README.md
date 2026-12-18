# Methodik v1.3.0

Google Login, đồng bộ và sao lưu JSON trong Mục lục → Tài khoản. Xem [hướng dẫn](shared/README.md) trước khi triển khai.

Mặc định tiếng Đức. App nhớ ngôn ngữ đã chọn. Bấm Tiếng Việt để xem giải thích và Deutsch để quay lại. Hai bản dùng chung ghi chú, dấu trang và tiến độ trên cùng trình duyệt và đường dẫn. Bản Đức được biên soạn từ bản tổng hợp tiếng Việt, chưa đối chiếu từng câu với PDF gốc.

Tài liệu tự học độc lập về phương pháp dạy tiếng Đức. Gồm 40 chương và 10 đề tài khảo sát dựa trên bộ Deutsch Lehren Lernen.

Tải mã nguồn và giải nén cả thư mục rồi mở index.html bằng Chrome hoặc Edge. Không cần cài thêm thư viện. Khi chuyển máy hoặc đưa lên GitHub Pages, giữ nguyên đường dẫn tương đối và chữ hoa, chữ thường.

## Tổ chức mã nguồn

- index.html tạo khung trang và nạp các tệp theo thứ tự với defer.
- assets/brand chứa logo. assets/covers chứa bìa từng cuốn. assets/icons chứa các biểu tượng SVG.
- css chia theo nền tảng, sidebar, bố cục, bài đọc, màn hình nhỏ và bản in.
- data/de chứa bản Đức theo từng cuốn. Giữ đúng thứ tự chương và các mục tương ứng với bản Việt. Mục cuối mỗi cuốn là PEP. js/language.js phụ trách chuyển ngôn ngữ.
- data/books có một tệp cho mỗi DLL. Sửa đúng tệp của cuốn cần cập nhật. Dữ liệu dùng JavaScript thuần để mở trực tiếp qua file://.
- data/navigation.js lưu tên rút gọn. data/reading-paths.js định nghĩa bảy tuyến đọc.
- data/reference/glossary.js lưu chỉ mục trang PDF và nghĩa thuật ngữ theo cùng thứ tự.
- js/ui điều khiển mục lục, bài đọc và thư viện. js/storage.js lưu trạng thái, js/search.js xử lý tìm kiếm, js/app.js khởi động app.


## Sửa nội dung

Trong mỗi cuốn, chap là danh sách chương. p là trang in mở đầu. q và key là câu hỏi và ý chính. parts chứa các bộ ba gồm trang, đề mục và phân tích. ex gồm ví dụ, nhận xét, câu hỏi và gợi ý trả lời. pep gồm trang, câu hỏi và cách khảo sát. Giữ nguyên thứ tự chương khi muốn giữ liên kết, ghi chú và dấu trang cũ.

Ghi chú và tiến độ dùng localStorage của trình duyệt. Đổi đường dẫn có thể làm dữ liệu cũ không hiện. Gói này không chứa PDF gốc hay ghi chú cá nhân.
