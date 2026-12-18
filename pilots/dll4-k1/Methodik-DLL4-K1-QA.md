# Methodik · DLL 4 Kapitel 1 · Pilot 0.1
Ngày 18.12.2026 · Thử riêng trước khi tích hợp · Bản nền Methodik 1.2.0

## Phạm vi
- Giải nén toàn bộ ZIP rồi mở pilot-dll4-k1/index.html bằng Chrome. Tệp có thể chạy cục bộ. Thanh đọc ở dưới trên màn hình hẹp. Bấm Lesen lần nữa để chọn mục.
- 7 phần gồm mở đầu và 6 mục 1.1.1–1.2.3. 47 khối có 2.023 từ tiếng Đức trong phần thân, gồm 25 diễn giải, 15 khối dựa trên ví dụ hoặc sơ đồ sách và 7 ví dụ Methodik. Đây là bản học chọn lọc. Các câu gợi suy nghĩ và nhận định sư phạm có phần phân tích của người soạn.
- 27 định nghĩa biên soạn theo chương. Mốc trang chỉ nơi bàn khái niệm, không mặc định là trang định nghĩa chính thức trong Glossar. 12 câu và giáo án 30 phút do Methodik soạn. Lời thoại và thẻ vai giữ nguyên tiếng Đức khi chuyển Việt.
- Không kèm tài liệu gốc, dữ liệu cá nhân hay mã của mein-app. Không sửa bản online, không đồng bộ tài khoản. Ghi chú của bản thử lưu riêng. Hãy xuất JSON trước khi di chuyển tệp hoặc đổi trình duyệt.

## Dấu vết đối chiếu
Đọc OCR trang in 8–47, PDF 9–48 trên 186. Kiểm tra ảnh scan có chọn lọc, gồm trang 13 (Umzug), 16 (bài 4 và 5), 24 (tên bốn lĩnh vực), 33 (bài 14), 35 (vòng lặp), 37 (Peinlich), 45 (bài 21 và sơ đồ ba giai đoạn). Kiểm tra mã trang nằm trong khoảng mục cho cả 47 khối, 27 từ và 12 câu. Hợp các khoảng dẫn bao gồm 40 số trang. Phép kiểm này không xác nhận từng câu đúng nguồn.

Các điểm nên đối chiếu riêng
- Tr. 8 dùng 90% làm giả định. Tr. 15 nói đến lập danh sách để chuẩn bị chuyển nhà. Tình huống gia đình là cách diễn giải chức năng.
- Tr. 23–24 phân bố thời gian theo khóa. Tr. 35–37 phân biệt đo kiến thức đã học với dạy hiểu. Tr. 38 dự đoán từ danh từ cho trước rồi nghe trọn câu chuyện trước khi điền.
- Tr. 41–42 và 45 có hai mức chi tiết khi mô tả trình tự. Cách ghép hai bước giữa là diễn giải của người soạn.
- Chưa xem phim gốc, chưa so từng dòng OCR với từng ảnh, chưa kiểm độc lập bằng giáo viên DaF. Chưa dạy thử giáo án. Các trang tham chiếu có thể bao gồm nhiều ý. Chưa đối chiếu 27 thuật ngữ với toàn bộ Glossar cuối sách.

## Kiểm tra Chrome cục bộ
- Chrome headless trên Windows với 320×568, 360×844, 390×844, 430×844, 1280×844. Kiểm tra chiều rộng tài liệu ở tổng quan, 7 mục, từ điển, 12 câu và trang thực hành cho hai ngôn ngữ. Không phát hiện tràn ngang. Xem thêm ảnh chụp mẫu. Lần đầu gặp một chữ t lẻ ở tiêu đề, đã thêm điểm ngắt từ và xem lại ảnh 320 và 390.
- Đặt giữa từng khối đọc ở giữa màn hình rồi gọi chuyển ngôn ngữ hai chiều. Lần đầu có hai mẫu lệch 14,6 và 18,6 px sát đầu trang 430. Đã bổ sung nút mục lục ở đầu phần và giữ đỉnh trang khi chưa cuộn. Đo lại 470 lượt, 0 lệch sang khối khác, lệch tâm tối đa 1,047 CSS px. Có thử sự kiện chạm vào nút ngôn ngữ ở 390. Đây là độ lệch giữa tâm khối và tâm màn hình, không bảo đảm giữ một câu dịch cụ thể.
- Thử ba lựa chọn ở cả 12 câu, đổi ngôn ngữ sau mỗi lựa chọn, kiểm tra lưu lựa chọn, phản hồi tương ứng và khóa đáp án. Kiểm tra lần làm lại xóa 12 lựa chọn và đổi thứ tự cả 12. Đáp án đúng dài nhất duy nhất ở 3/12 câu DE và 5/12 câu VI theo số ký tự. Chưa đo độ phân biệt trên nhóm người học.
- Tải lại trang sau khi ghi chú có dấu và chuỗi giống HTML, đánh dấu đã đọc, chọn đáp án. Dữ liệu được giữ, tìm không dấu ra ghi chú và chuỗi HTML không tạo ảnh. Đọc JSON tải xuống và so toàn bộ trạng thái. Thử nhập sai schema, hủy nhập, xác nhận nhập bản hợp lệ. Không ghi đè ở hai ca đầu, phục hồi đúng ở ca cuối. Bản sao có dữ liệu cá nhân, không gửi kèm cho người kiểm định.
- Chưa thử iPhone/Safari thật, bàn phím ảo, app cài trên màn hình chính, đồng bộ dữ liệu, hay bản Pages. Mở lại vào tổng quan, đọc tiếp tới phần đã chọn. Không lưu chính xác dòng đang đọc sau khi đóng.

## Cách kiểm độc lập
Đọc tệp Review trước khi xem báo cáo này. Lấy 3 đoạn bất kỳ của mỗi mục, tìm trang sách và ghi ý còn thiếu hoặc suy diễn quá mức. Tự trả lời quiz trước khi mở lời giải. Thử hủy nhập JSON sau khi đã có ghi chú. Thử chuyển DE–VI khi đang đọc giữa đoạn dài, khi mở phần dịch từ và sau khi chọn sai. Nêu rõ tên bản, thiết bị, bước tái hiện và kết quả thực tế.

SHA-256 ZIP · d859be3e16cea9de703bdb1ffd6ee5b9d7e6a669dfe93dbf7e1bde50d38c73b6
