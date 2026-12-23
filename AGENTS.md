# Quy ước dự án Đặt phòng họp

Các quyết định dưới đây bổ sung cho code hiện có và ảnh thiết kế trong `docs/design/` (`rooms.png`, `my-bookings.png`). Mọi mục đều có thể kiểm chứng trực tiếp trên web.

1. **Màu thương hiệu `#b3121b`**: Tên app `"Đặt phòng họp"` trên header, mục menu đang chọn (chữ + gạch chân), và các nút chính (`"Đặt phòng"`, `"Đặt phòng này"`) dùng màu `#b3121b`. Nút phụ `"Hủy lịch"` dùng nền trắng, viền và chữ `#b3121b`.
2. **Thanh điều hướng chung**: Header có tiêu đề `"Đặt phòng họp"` bên trái và 3 tab `"Đặt phòng"`, `"Phòng họp"`, `"Lịch của tôi"`. Màn `"Đặt phòng"` cũ vẫn hoạt động bình thường.
3. **Định dạng ngày hiển thị**: Mọi ngày hiển thị cho người dùng dùng dạng `dd/mm/yyyy` (ví dụ `14/12/2026`). Trong dữ liệu API và SQLite vẫn lưu chuẩn `YYYY-MM-DD` (ví dụ `2026-12-14`).
4. **Trình bày bằng thẻ (Card), không dùng bảng**: Danh sách trên màn `"Phòng họp"` và `"Lịch của tôi"` hiển thị dạng lưới thẻ (card), tự co giãn theo màn hình (responsive cho điện thoại), tuyệt đối không dùng `<table>`.
5. **Màn "Phòng họp"**: Hiển thị ngày đang xem (mặc định `2026-12-14` / `14/12/2026`, cho phép đổi ngày), mỗi thẻ phòng gồm: tên phòng, `Sức chứa: <n> người`, các khung giờ đã đặt trong ngày dạng `HH:MM–HH:MM đã đặt` (hoặc `Còn trống cả ngày` nếu chưa có lịch chưa hủy), và nút `"Đặt phòng này"` chuyển sang màn `"Đặt phòng"` với phòng và ngày đã chọn sẵn.
6. **Không quản lý phòng họp**: Không có chức năng thêm, sửa, xóa phòng họp trên giao diện hay API.
7. **Màn "Lịch của tôi"**: Chỉ hiển thị các lịch của người dùng thử `Nam` (lấy từ API/SQLite, không làm đăng nhập). Mỗi thẻ gồm: tiêu đề cuộc họp, tên phòng, `dd/mm/yyyy · HH:MM–HH:MM`, nhãn trạng thái (`"Đã đặt"` nền xanh nhạt hoặc `"Đã hủy"` nền xám nhạt), và nút `"Hủy lịch"` chỉ hiện khi trạng thái là `"Đã đặt"`.
8. **Hủy lịch bằng đổi trạng thái (soft cancel)**: Khi hủy lịch, cập nhật trạng thái bản ghi thành đã hủy trong SQLite, không xóa dòng khỏi dữ liệu. Tải lại trang vẫn thấy thẻ với nhãn `"Đã hủy"`, và khung giờ đó được giải phóng để đặt lại.
9. **Xác nhận trước khi hủy**: Bấm `"Hủy lịch"` phải hiện hộp thoại xác nhận bằng tiếng Việt trước khi gọi API hủy; nếu người dùng từ chối thì giữ nguyên trạng thái `"Đã đặt"`.
10. **Ngôn ngữ tiếng Việt**: Toàn bộ nhãn giao diện, trạng thái, hộp thoại xác nhận và thông báo lỗi/thành công đều viết bằng tiếng Việt.
11. **Không chép dữ liệu giả từ mockup**: Không hardcode các mục mẫu trong ảnh thiết kế (ví dụ `"Ôn tập sprint"`) vào code hay database; chỉ hiển thị dữ liệu thật từ API/SQLite.
