# Spec MVP PPW

Kiet đã chọn frontend ReactJS với JavaScript, backend NestJS, cấu trúc thư mục và quy trình [Spec-Driven Development](workflow.md). Các đề xuất MVP bên dưới chờ Kiet duyệt. [Checklist nghiệm thu](checklist.md).

## Độc giả và mục tiêu

Đề xuất ưu tiên nhà tuyển dụng và người phỏng vấn kỹ thuật, dùng tiếng Anh cho bản đầu. Từ trang đầu, người đọc tìm được hồ sơ và dự án tiêu biểu.

## Sitemap và nội dung

| Màn hình | Nội dung và thao tác |
| --- | --- |
| Hồ sơ `/` | Header có tên và liên kết Profile và Projects. Một H1, giới thiệu ngắn và liên kết View projects. Experience theo thứ tự gần nhất trước, gồm chức danh, tổ chức, thời gian và đóng góp đã duyệt. Skills theo nhóm. Cuối trang có liên kết hoặc kênh liên hệ nếu được duyệt. |
| Danh sách `/projects` | H1 và lời dẫn ngắn. Các dự án theo thứ tự Kiet chọn. Mỗi thẻ có tên, mô tả, vai trò và công nghệ. Tên dự án là liên kết đến chi tiết. Ảnh là tùy chọn và cần được duyệt. |
| Chi tiết `/projects/:slug` | Back to projects, H1 và tóm tắt, bối cảnh và mục tiêu, vai trò và phạm vi, đóng góp, công nghệ, kết quả được phép công khai. Chỉ hiện ảnh, repo hoặc demo đã duyệt. Có lối về danh sách và hồ sơ. |

Luồng chính đi từ hồ sơ qua View projects, chọn dự án, đọc chi tiết rồi về danh sách. Header cho phép về hồ sơ từ mọi trang. Khi đổi route, đưa focus đến tiêu đề nội dung chính. Khi dùng Back của trình duyệt để quay lại danh sách, khôi phục vị trí đọc và focus ở thẻ vừa mở nếu còn tồn tại.

## Bố cục và khả năng truy cập

Đề xuất giới hạn vùng nội dung desktop ở 1120 px. Hồ sơ và chi tiết dùng một cột, danh sách dùng hai cột khi đủ chỗ. Mobile dùng một cột, giữ thứ tự nội dung. Hai liên kết điều hướng luôn hiện và có thể xuống dòng. Đề xuất nền sáng trung tính, một màu nhấn, kiểu chữ hệ thống, phân cấp tiêu đề rõ ràng. Màu cụ thể, ảnh đại diện và thiết kế chi tiết chờ xác nhận trong giai đoạn thiết kế giao diện.

Riêng trang hồ sơ, Kiet đã chọn hướng **Nhật ký kỹ thuật** ngày 08/12/2026,
thay cho đề xuất nền sáng và một cột desktop ở trên: nền xanh than, nhãn monospace,
lưới desktop bất đối xứng, giới thiệu là khối chính, kinh nghiệm gần nhất có ô
riêng, các vai trò trước theo timeline và kỹ năng chia nhóm. Mobile vẫn một cột
giới thiệu → kinh nghiệm → kỹ năng. [Thiết kế hồ sơ](profile.md) ghi chi tiết
bản mẫu mới và các quyết định còn mở. Lựa chọn phong cách chưa phê duyệt nội dung
công khai hoặc phương án điều hướng tạm thời.

Ngày 11/12/2026, Kiet yêu cầu nhận diện **chip và web**, ít chữ hơn và thêm
chuyển động. Bản thiết kế mới ưu tiên avatar/chữ cái đầu cạnh tên, giới thiệu
một câu và hai nhóm chuyên môn. Kinh nghiệm giữ timeline, mỗi vai trò hiện một
đóng góp và mở chi tiết khi cần. Đường mạch PCB, chuyển động hữu hạn và phương
án `prefers-reduced-motion` thay cho bố cục bản mẫu trước; thông tin nghề nghiệp
đã được phép công khai ngày 08/12/2026. Xem [thiết kế hồ sơ](profile.md) và
[handoff chuyển động/avatar](../designs/UI/motion.md). Bản React sẽ được Developer
cập nhật sau bàn giao thiết kế; luồng upload avatar quản trị chưa nằm trong scope.

Ngày 12/12/2026, bổ sung liên kết tên **Kiet Huynh** về phần giới thiệu, căn đều
thẻ kỹ năng, mở rộng đường mạch cho mobile và tín hiệu chạy vòng lặp nhẹ mặc định
(có điều khiển tạm dừng và bản tĩnh khi giảm chuyển động). Bỏ ô Preview/Replay.
Liên hệ được cấu hình cùng avatar bằng danh sách nhãn/URL, hỗ trợ http/https và
mailto, chỉ hiện mục đã điền hợp lệ; chưa có URL cá nhân được cung cấp cho bản mẫu.

Dùng các vùng header, nav, main, footer, một H1 mỗi trang và skip link đến main. Dùng liên kết để điều hướng và nút cho Retry. Tab và Shift+Tab theo thứ tự đọc, Enter mở liên kết, Enter hoặc Space kích hoạt nút. Focus nhìn thấy rõ, không bị che hoặc kẹt. Đề xuất tương phản chữ thường từ 4.5:1 và vùng nhấn chính từ 44 × 44 px.

| Trạng thái | Hành vi đề xuất |
| --- | --- |
| Tải danh sách hoặc chi tiết | Hiện thông báo, đánh dấu vùng nội dung đang bận cho công nghệ hỗ trợ. Header vẫn thao tác được. |
| Danh sách rỗng | Thông báo chưa có dự án và có liên kết về hồ sơ. Chỉ hiển thị dự án thật đã được duyệt. |
| Lỗi tải | Thông báo dễ hiểu, Retry thử lại đúng nội dung và có lối về hồ sơ hoặc danh sách. Công nghệ hỗ trợ nhận thông báo tải và lỗi, focus giữ nguyên. |
| Slug hoặc URL không tồn tại | Slug sai hiện Project not found và lối về danh sách. URL khác hiện Not found và lối về hồ sơ. Phân biệt các trường hợp này với lỗi tải. |
| Ảnh hoặc liên kết tùy chọn bị thiếu | Bỏ vùng tương ứng. Ảnh nội dung có alt mô tả, ảnh trang trí có alt rỗng. |

## Dữ liệu, nội dung công khai và chạy local

Đề xuất React hiển thị hồ sơ tĩnh, NestJS cấp danh sách và chi tiết dự án từ dữ liệu trong repo, chưa dùng DB. MVP chạy local. Khi khởi tạo ứng dụng, README cần ghi cách cài đặt, cấu hình, chạy và build cả hai app, kiểm tra endpoint health và kết nối frontend–backend. Developer xác định hợp đồng API khi triển khai.

CV là nguồn đối chiếu nội bộ. Kiet chọn các mục hồ sơ, dự án, thứ tự và duyệt câu chữ, vai trò, kết quả, từng URL, ảnh, quyền sử dụng, alt và kênh liên hệ. Chỉ đưa nội dung đã duyệt vào UI, API hoặc Git. CV tải xuống cần phê duyệt riêng.

## Quyết định còn mở trước khi khởi tạo ứng dụng

- Độc giả và ngôn ngữ bản đầu.
- Ba route, thứ tự nội dung, luồng điều hướng, trạng thái và hướng bố cục.
- Phạm vi hồ sơ, dự án, ảnh, liên kết và liên hệ. Câu chữ và tài sản cụ thể cần duyệt trước khi đưa vào ứng dụng.
- Vai trò từng app, nguồn dữ liệu dự án và phạm vi chạy local.
- Tiêu chí AC1–AC8 trong checklist. Sau khi duyệt, đối chiếu các quyết định với phạm vi triển khai và kế hoạch nghiệm thu.
