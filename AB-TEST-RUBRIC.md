# Kế hoạch A/B test · Landing page UpCraft Hub

**Minh chứng dòng 51 · Ch.12 Landing Page · CRO · C7, C9**

| Hạng mục | Thiết kế thử nghiệm |
| --- | --- |
| Mục tiêu | Tăng tỷ lệ khách bấm CTA thêm vào giỏ ở khu vực sản phẩm nổi bật. |
| Giả thuyết | Nút có giá và màu dễ nhận ra sẽ giúp người xem quyết định bấm nhanh hơn. Thử nghiệm đo tác động của cả hai thay đổi trên nút. |
| A · Đối chứng | CTA hero màu trắng, nội dung **Mua ngay**. |
| B · Thử nghiệm | CTA hero màu xanh chanh, nội dung **Thêm vào giỏ · [giá sản phẩm]**. |
| Phạm vi | Giữ tiêu đề hero ở biến thể A cho cả hai nhóm. Giữ nguyên sản phẩm, giá, thứ tự slide, bố cục, phí giao hàng và nguồn kéo traffic. |
| Phân nhóm | Chia ngẫu nhiên 50/50 theo trình duyệt và giữ biến thể qua các lần quay lại. Dùng `?cta=A&hl=A` và `?cta=B&hl=A` để kiểm tra hai giao diện. Loại các lượt xem qua URL kiểm thử khỏi báo cáo. |
| Chỉ số chính | Số trình duyệt đủ điều kiện bấm CTA hero ít nhất một lần ÷ số trình duyệt đủ điều kiện đã xem hero. Dùng sự kiện `add_to_cart_click` và vị trí `hero`. |
| Chỉ số phụ | Tỷ lệ bắt đầu chốt đơn (`checkout_start`), tỷ lệ gửi đơn có xác nhận (`checkout_success`) và tỷ lệ phiên phát sinh lỗi form. Loại đơn mẫu, lượt kiểm thử nội bộ và traffic bot. |
| Cỡ mẫu & thời gian | Nếu tỷ lệ nền là 6% và muốn phát hiện mức tăng lên 9%, cần khoảng **1.210 trình duyệt mỗi nhóm** với kiểm định hai phía, α = 5%, power = 80%. Xác nhận lại tỷ lệ nền trước khi mở thử nghiệm. Chạy ít nhất 14 ngày và tối đa 28 ngày. |
| Ra quyết định | Chọn B nếu tỷ lệ bấm tăng có ý nghĩa thống kê (p < 0,05) và tỷ lệ lỗi form không xấu đi. Nếu hết 28 ngày chưa đủ mẫu, ghi nhận chưa đủ dữ liệu để kết luận. |
| Đối chiếu định tính | Sau khi Clarity thu được dữ liệu, lọc đúng URL landing page và thiết bị. Dùng Click map để xem vị trí khách bấm và Scroll map để xem bao nhiêu khách cuộn tới khu vực đặt hàng. |

## Bảng ghi kết quả

| Nhóm | Trình duyệt xem hero | Trình duyệt bấm CTA hero | Tỷ lệ bấm | Bắt đầu chốt đơn | Đơn có xác nhận | Phiên có lỗi form |
| --- | --- | --- | --- | --- | --- | --- |
| A | | | | | | |
| B | | | | | | |

Trạng thái hiện tại là kế hoạch trước thử nghiệm. Các tỷ lệ 6% và 9% là giả định dùng để ước lượng cỡ mẫu.
