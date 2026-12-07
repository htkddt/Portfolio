# Spec-Driven Development trong PPW

PPW áp dụng quy trình từ sơ đồ WEB-63. Các bước dưới đây mô tả đầu ra trong repo và PR. Quy trình PPW Delivery trên Multica quyết định owner và trạng thái. Bước Test trong bảng là công việc chuẩn bị và xác minh test trong Develop/Review của PPW.

| Bước | Đầu ra có thể review |
| --- | --- |
| 1. Specify | Ghi mục tiêu, hành vi, phạm vi, ràng buộc và tiêu chí quan sát được trong `specs/`. |
| 2. Clarify | Hỏi Kiet về các điểm mơ hồ. Ghi quyết định, ai duyệt và mục còn mở. |
| 3. Plan | Ghi cách triển khai, lựa chọn kỹ thuật, tác động, phụ thuộc và cách kiểm thử. |
| 4. Checklist | Xác nhận spec đầy đủ và rõ ràng. Gắn ID và điều kiện đạt cho từng mục nghiệm thu. |
| 5. Tasks | Chia theo kết quả có thể triển khai và kiểm chứng. Nối ticket với spec và ID nghiệm thu. |
| 6. Analyze | Soát spec, kế hoạch, checklist và ticket để tìm thiếu sót hoặc mâu thuẫn. Quay lại Clarify khi còn điểm mơ hồ. |
| 7. Test | Xác định và cố định bộ ca kiểm tra theo checklist trước khi viết phần triển khai. Ghi ca tự động hoặc bước thủ công có thể lặp lại và trạng thái ban đầu khi áp dụng được. |
| 8. Implement | Thực hiện từng phần trên nhánh canonical của ticket. Developer chạy ca kiểm tra và ghi kết quả. |
| 9. Converge | So diff và evidence với spec trên full head SHA. Khi còn thiếu, tiếp tục triển khai và kiểm tra lại. Leader review, Kiet quyết định duyệt và merge. |

## Cấu trúc repository

- `AGENTS.md` ghi quy tắc cộng tác cho repo.
- `specs/` lưu spec, quyết định, kế hoạch và checklist.
- `designs/UI/` lưu tài liệu hình thức và giao diện. `designs/UX/` lưu luồng, trạng thái và hành vi.
- `frontend/` và `backend/` dành cho hai ứng dụng.
- `tests/unit_test/` dành cho kiểm tra đơn vị. `tests/integration_test/` dành cho luồng và tích hợp. `tests/static_test/` dành cho kiểm tra mã, tài liệu hoặc cấu hình có thể chạy mà không cần ứng dụng.
- `scripts/` dành cho script dùng chung của repo.

## Evidence qua Pull Request

Mỗi PR ghi ticket, spec hoặc quyết định liên quan, tiêu chí bị ảnh hưởng và full head SHA. Với mỗi tiêu chí, ghi lệnh hoặc bước tái hiện, kết quả thực tế, và link đến log CI, artifact, ảnh hoặc bằng chứng phù hợp. Với thay đổi tài liệu, diff và kiểm tra file, đường dẫn hoặc liên kết là evidence phù hợp. Nếu head đổi, cập nhật kết quả cho phần bị ảnh hưởng và xác nhận SHA đã review. Dùng dữ liệu và artifact được phép công khai.

PR đầu tiên của WEB-64 thiết lập quy trình trong repo qua hướng dẫn và PR template. WEB-65 khởi tạo ứng dụng sau khi spec được duyệt. Các thay đổi cấu hình workflow Multica hoặc cơ chế CI bắt buộc cần phạm vi và quyền riêng.