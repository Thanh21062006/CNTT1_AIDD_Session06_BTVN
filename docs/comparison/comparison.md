# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu thương hiệu `#b3121b`: tên app, tab đang chọn, nút chính dùng `#b3121b`; nút `"Hủy lịch"` nền trắng, viền và chữ `#b3121b` | Kiểm tra computed style trên header, tab đang chọn, nút `"Đặt phòng"` / `"Đặt phòng này"` và `"Hủy lịch"` | Không đạt (dùng xanh dương `rgb(37, 99, 235)` / `#2563eb`) | Đạt (`rgb(179, 18, 27)` / `#b3121b`) | `rooms-a.png`, `rooms-b.png`, `my-bookings-b.png` |
| 2 | Thanh điều hướng chung gồm `"Đặt phòng họp"` bên trái và 3 tab `"Đặt phòng"`, `"Phòng họp"`, `"Lịch của tôi"`; màn `"Đặt phòng"` cũ vẫn hoạt động | Mở web, kiểm tra số lượng tab trên header và thử đặt phòng mới trên màn `"Đặt phòng"` | Không đạt (chỉ có 2 tab `"Phòng họp"`, `"Lịch của tôi"`, gộp form vào `"Phòng họp"`) | Đạt (đủ 3 tab, đặt mới `"Họp kiểm thử"` thành công với thông báo `"Đã đặt phòng"`) | `rooms-a.png`, `rooms-b.png` |
| 3 | Ngày hiển thị cho người dùng dạng `dd/mm/yyyy`; dữ liệu API/SQLite giữ `YYYY-MM-DD` | Xem ngày hiển thị trên `"Phòng họp"` và `"Lịch của tôi"`, đối chiếu payload API | Không đạt (hiển thị `2026-12-14`, `2026-12-15` trên thẻ) | Đạt (hiển thị `14/12/2026`, `15/12/2026`; API giữ `2026-12-14`) | `rooms-a.png`, `my-bookings-a.png`, `rooms-b.png`, `my-bookings-b.png` |
| 4 | Trình bày bằng thẻ (Card), không dùng `<table>`, responsive trên điện thoại | Kiểm tra DOM không có `<table>`, các mục hiển thị dạng thẻ | Đạt (dùng thẻ trên cả 2 màn) | Đạt (lưới thẻ responsive, không có `<table>`) | `rooms-a.png`, `rooms-b.png`, `my-bookings-b.png` |
| 5 | Màn `"Phòng họp"` mặc định `14/12/2026`, hiện sức chứa, khung giờ `HH:MM–HH:MM đã đặt` hoặc `Còn trống cả ngày`, nút `"Đặt phòng này"` chuyển sang `"Đặt phòng"` | Mở tab `"Phòng họp"`, kiểm tra thông tin từng thẻ và bấm `"Đặt phòng này"` trên Phòng Mai | Không đạt (dùng nút `"Chọn đặt"` gắn form bên cạnh, hiện tất cả ngày khi chưa lọc) | Đạt (đúng bố cục thiết kế, bấm `"Đặt phòng này"` chuyển sang `"Đặt phòng"` với Phòng Mai và `2026-12-14` chọn sẵn) | `rooms-a.png`, `rooms-b.png` |
| 6 | Không quản lý phòng họp (không thêm, sửa, xóa phòng trên UI hay API) | Kiểm tra giao diện không có nút thêm/sửa/xóa phòng | Đạt | Đạt | `rooms-a.png`, `rooms-b.png` |
| 7 | Màn `"Lịch của tôi"` chỉ hiện lịch của `Nam`, mỗi thẻ có nhãn `"Đã đặt"` / `"Đã hủy"` và nút `"Hủy lịch"` chỉ hiện khi `"Đã đặt"` | Mở tab `"Lịch của tôi"`, kiểm tra danh sách, nhãn trạng thái và nút `"Hủy lịch"` | Không đạt (thêm dropdown chọn `Nam`/`Hà`, không có nhãn trạng thái trên thẻ) | Đạt (chỉ hiện lịch của `Nam`, có pill `"Đã đặt"`/`"Đã hủy"` và nút `"Hủy lịch"` đúng quy ước) | `my-bookings-a.png`, `my-bookings-b.png` |
| 8 | Hủy lịch bằng đổi trạng thái (`soft cancel`), không xóa dòng; tải lại trang vẫn thấy `"Đã hủy"` và khung giờ được giải phóng | Bấm hủy một lịch, tải lại trang kiểm tra thẻ còn giữ lại với nhãn `"Đã hủy"` | Không đạt (gọi `DELETE /api/bookings/:id` xóa mất thẻ, tải lại trang không còn) | Đạt (đổi `status` thành `'cancelled'`, tải lại trang vẫn hiện `"Đã hủy"`) | Kiểm tra trực tiếp trên trình duyệt + `my-bookings-b.png` |
| 9 | Bấm `"Hủy lịch"` phải hỏi xác nhận bằng tiếng Việt trước khi hủy | Bấm `"Hủy lịch"`, thử bấm từ chối rồi thử lại và xác nhận | Không đạt (bấm `"Hủy lịch"` là xóa ngay, không hỏi lại) | Đạt (hiện hộp thoại `"Xác nhận hủy lịch"`; bấm `"Không"` giữ nguyên `"Đã đặt"`, bấm `"Xác nhận hủy"` mới hủy) | Kiểm tra trực tiếp trên trình duyệt |
| 10 | Toàn bộ nhãn, trạng thái, hộp thoại và thông báo dùng tiếng Việt | Rà soát mọi màn hình và thông báo khi đặt/hủy | Đạt | Đạt | `rooms-a.png`, `rooms-b.png`, `my-bookings-b.png` |
| 11 | Không chép dữ liệu giả từ mockup (như `"Ôn tập sprint"`) vào code hay DB | Kiểm tra danh sách lịch trên `"Lịch của tôi"` chỉ lấy từ SQLite | Đạt | Đạt (chỉ hiển thị dữ liệu thật từ SQLite/API) | `my-bookings-a.png`, `my-bookings-b.png` |

## Ghi nhanh cả hai lượt

- Màn đã có từ trước có còn dùng được không: Có ở cả hai lượt. Ở lượt A form đặt phòng bị gộp sang cột phải của màn `"Phòng họp"`; ở lượt B màn `"Đặt phòng"` giữ nguyên tab riêng và hoạt động bình thường (kể cả khi được điền sẵn từ nút `"Đặt phòng này"`).
- Agent thêm gì không được yêu cầu: Ở lượt A, agent tự thêm dropdown chuyển người dùng `"Nam"` / `"Hà"` trên header dù nhóm chỉ có một người dùng thử `Nam` và chưa làm đăng nhập. Lượt B không thêm tính năng thừa.

## Kết luận (3–5 dòng)

- Số quyết định đạt: lượt A `4 / 11`, lượt B `11 / 11`.
- Quyết định agent không thể tự đoán: màu thương hiệu `#b3121b`, định dạng ngày hiển thị `dd/mm/yyyy`, hủy lịch bằng đổi trạng thái (`soft cancel`) thay vì xóa dòng, yêu cầu xác nhận trước khi hủy, và không thêm bộ chuyển người dùng.
- Dòng đã ghi trong `AGENTS.md` mà agent vẫn làm khác, và đã xử lý ra sao: Không có dòng nào bị làm khác ở lượt B; tất cả 11 quyết định trong `AGENTS.md` và 2 ảnh thiết kế trong `docs/design/` đều đạt ngay sau khi kiểm tra trực tiếp trên trình duyệt.
