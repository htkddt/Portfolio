# WEB-64 · Checklist nghiệm thu MVP

Các mục AC1–AC8 trong [spec MVP](WEB-64-mvp.md) đang chờ Kiet duyệt. Bảng mô tả cách kiểm tra sau khi có ứng dụng. Tại WEB-64, trạng thái thực thi của tất cả mục là **chưa chạy**.

| ID | Điều kiện đạt | Evidence cho PR triển khai |
| --- | --- | --- |
| AC1 · Hồ sơ | Mở `/`, đối chiếu từng mục với bản đã duyệt. Tìm được giới thiệu, kinh nghiệm, kỹ năng và lối vào dự án. | Ảnh hoặc bước kiểm tra đối chiếu với nội dung đã duyệt. |
| AC2 · Luồng dự án | Đi hồ sơ → danh sách → chi tiết → danh sách → hồ sơ. Tên, thứ tự và nội dung khớp dữ liệu đã duyệt. Back của trình duyệt giữ vị trí đọc và focus nếu thẻ còn tồn tại. | Bài kiểm tra tích hợp hoặc ghi màn hình luồng và thao tác Back. |
| AC3 · URL | Mở trực tiếp và tải lại `/`, `/projects` và URL chi tiết hợp lệ. Slug sai và đường dẫn sai hiện trang phù hợp, có lối về. | Kết quả ca kiểm tra theo URL và trạng thái quan sát được. |
| AC4 · Trạng thái dữ liệu | Tạo phản hồi chậm, danh sách rỗng, lỗi API, phục hồi API và slug sai bằng dữ liệu kiểm tra local. Đối chiếu hành vi trong spec và xác nhận Retry tải lại thành công. Kiểm tra trường hợp thiếu ảnh hoặc liên kết tùy chọn. | Fixture hoặc hướng dẫn tái hiện, kết quả từng ca. |
| AC5 · Responsive | Kiểm tra ở 360, 768 và 1440 px. Nội dung rõ, không tràn ngang hay chồng chữ. Tăng cỡ chữ 200% vẫn đọc và thao tác được. | Ảnh hoặc ghi màn hình có ghi viewport và mức phóng to. |
| AC6 · Bàn phím | Dùng skip link, Tab, Shift+Tab, Enter và Space khi phù hợp từ hồ sơ sang chi tiết rồi quay lại. Focus luôn thấy được, theo đúng thứ tự, không bị kẹt hoặc che. Kiểm tra focus khi đổi route và Back. Dùng công nghệ hỗ trợ để kiểm tra tiêu đề, nhãn, alt và thông báo. | Các bước thao tác, trình duyệt và công nghệ hỗ trợ đã dùng, kết quả quan sát. |
| AC7 · Công khai | Đối chiếu từng câu chữ, URL và đích đến, ảnh, alt và kênh liên hệ với danh mục đã duyệt. Kiểm tra cả UI và dữ liệu API. | Danh mục nội dung đã duyệt và kết quả đối chiếu. Che dữ liệu chưa được phép công khai trong evidence. |
| AC8 · Local | Từ checkout sạch, làm theo README để cài, chạy và build hai app. Endpoint health hoạt động và React lấy được danh sách và chi tiết từ NestJS local. | Lệnh đã chạy và mã thoát, kết quả health và kết nối ứng dụng. |

Trong PR ghi kết quả theo ID trên full head SHA. Mục chưa chạy hoặc ngoài phạm vi PR cần có lý do. Dùng quy trình [kiểm tra và review](workflow.md) để đối chiếu khi head thay đổi.