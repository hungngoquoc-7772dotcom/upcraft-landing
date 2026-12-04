# Kế hoạch A/B test – Landing page UpCraft Hub

**Mục tiêu:** tăng số khách bấm thêm vào giỏ và hoàn tất chốt đơn trên landing page.
**Công cụ:** Microsoft Clarity (heatmap, scroll map, custom tags) + sự kiện trong `assets/app.js`.
**Trạng thái:** code đã cài sẵn 2 thử nghiệm, chỉ cần nhập `CLARITY_ID` là bắt đầu chạy.

## 1. Thiết kế: 2 thử nghiệm chạy song song (factorial 2×2)

Mỗi khách được gán **ngẫu nhiên và độc lập** vào 2 yếu tố (50/50 mỗi yếu tố). Biến thể được lưu trong `localStorage`, nên khách quay lại vẫn thấy đúng phiên bản cũ.

| Yếu tố | Tag Clarity | A – Đối chứng | B – Thử nghiệm |
|---|---|---|---|
| **Nút CTA hero** | `ab_cta` | Nút trắng, chữ "Mua ngay ›" | Nút xanh chanh `#c9f04f` có viền sáng, chữ "Thêm vào giỏ · 320.000đ ›" (hiện giá) |
| **Tiêu đề hero** | `ab_hl` | Cảm xúc, ví dụ "Đeo xanh, / sống chất." | Lợi ích cụ thể, ví dụ "Ngăn laptop, / khoang rộng." |

Ép biến thể khi xem trước hoặc chụp minh chứng: `?cta=A&hl=A`, `?cta=B&hl=B`, `?cta=B&hl=A`…
Muốn tắt test, đặt `AB_MODE: "A"` trong `config.js`.

Vì 2 yếu tố được chia ngẫu nhiên độc lập, mỗi yếu tố được phân tích riêng trên **toàn bộ** lưu lượng: so A với B của yếu tố đó, gộp cả 2 nhánh của yếu tố kia. Nhờ vậy chạy 2 test cùng lúc mà không phải chia đôi mẫu. Cuối kỳ cần kiểm tra thêm **tương tác**: ô B/B có tốt hơn hẳn tổng của hai hiệu ứng riêng không.

## 2. Giả thuyết

- **H1 – CTA:** nút màu nổi bật và có giá ngay trên nút sẽ tăng **tỷ lệ bấm CTA hero**. Lý do: khách biết giá trước khi bấm nên đỡ do dự. Màu xanh chanh tương phản mạnh trên nền tối hơn nút trắng.
- **H2 – Tiêu đề:** tiêu đề nêu lợi ích cụ thể (ngăn laptop, jean 100%, cao 25cm…) sẽ tăng **tỷ lệ bắt đầu chốt đơn**, vì người mua sản phẩm tái chế thường lo về công năng và độ bền.
- **H0:** không có khác biệt có ý nghĩa thống kê (α = 0,05).

## 3. Chỉ số

| Loại | Chỉ số | Cách tính (sự kiện) |
|---|---|---|
| **Chính – H1** | Tỷ lệ bấm CTA hero | phiên có `add_to_cart_click` với `loc = hero` ÷ số phiên |
| **Chính – H2** | Tỷ lệ bắt đầu chốt đơn | phiên có `checkout_start` hoặc `quick_checkout_click` ÷ số phiên |
| Phụ | **CVR** (chuyển đổi đơn) | phiên có `checkout_success` + `real_checkout_click` ÷ số phiên |
| Phụ | **Tỷ lệ bỏ form** | `checkout_abandon` ÷ `checkout_start` |
| Phụ | Độ sâu cuộn | % phiên đạt `scroll_50` / `scroll_75` (đối chiếu Scroll map) |
| Bảo vệ | Lỗi form | `checkout_error` ÷ `checkout_submit` (B không được làm tăng lỗi) |

Trong Clarity, vào **Dashboard → Filters**, chọn Custom tag `ab_cta = A` (rồi `= B`), sau đó Smart events / Custom events để lấy số phiên có từng sự kiện. Heatmap cũng lọc được theo tag để so vùng click của A và B.

## 4. Cỡ mẫu

Kiểm định 2 tỷ lệ, hai phía, α = 0,05, power = 80%. Công thức:
`n = [1,96·√(2p̄(1−p̄)) + 0,84·√(p₁(1−p₁)+p₂(1−p₂))]² / (p₂−p₁)²`

| Chỉ số | Giả định gốc (A) | Mức tăng muốn phát hiện (B) | **n mỗi nhánh** | Tổng |
|---|---|---|---|---|
| Tỷ lệ bấm CTA hero (H1) | 6% | 9% (+50% tương đối) | **≈ 1.210 phiên** | ≈ 2.420 |
| Tỷ lệ bắt đầu chốt đơn (H2) | 6% | 9% | **≈ 1.210 phiên** | ≈ 2.420 |
| CVR đơn hàng (phụ) | 2% | 3% | ≈ 3.800 phiên | ≈ 7.600 |

Nhờ thiết kế factorial, khoảng **2.500 phiên** là đủ cho cả H1 và H2. Với lượng truy cập của trang sinh viên, CVR đơn hàng khó đạt đủ mẫu, nên chỉ báo cáo mô tả và khoảng tin cậy, không kết luận thống kê.
Sau 3–4 ngày, đo lại tỷ lệ gốc thật trong Clarity rồi tính lại n bằng công thức trên.

## 5. Thời gian chạy

- **Tối thiểu 14 ngày** (2 tuần trọn) để gồm cả ngày thường lẫn cuối tuần, kể cả khi đã đủ mẫu sớm.
- Ước tính 150–200 phiên/ngày (khi chạy quảng cáo hoặc chia sẻ group) thì cần **13–17 ngày** để có khoảng 2.500 phiên. Tối đa 4 tuần. Nếu hết 4 tuần vẫn chưa đủ mẫu, kết luận "chưa đủ bằng chứng".
- **Không dừng sớm** chỉ vì thấy B đang thắng (tránh lỗi "peeking").
- Trong thời gian test, không đổi nội dung khác trên landing.

## 6. Phân tích & quyết định

1. Xuất số phiên và số phiên có sự kiện theo từng biến thể từ Clarity.
2. Dùng kiểm định z hai tỷ lệ (hoặc chi-square). Có thể tính nhanh bằng ABTestGuide hoặc Excel.
3. **Quyết định:**
   - p < 0,05 và B tốt hơn, chỉ số bảo vệ không xấu đi → áp dụng B cho 100% khách (`AB_MODE: "B"`).
   - Không có ý nghĩa thống kê → giữ A, ghi nhận kết quả và thử ý tưởng khác. Gợi ý: CTA "Chốt đơn 1 bước" lên trước, sticky bar hiện sớm hơn.
4. Đính kèm minh chứng:
   - Ảnh Heatmap/Scroll map của A và B.
   - Bảng số liệu.
   - Kết quả kiểm định.

## 7. Bảng ghi kết quả (điền khi chạy)

| Biến thể | Số phiên | Bấm CTA hero | Tỷ lệ | Bắt đầu chốt đơn | Tỷ lệ | Đơn thành công | CVR | Bỏ form |
|---|---|---|---|---|---|---|---|---|
| CTA A | | | | | | | | |
| CTA B | | | | | | | | |
| Tiêu đề A | | | | | | | | |
| Tiêu đề B | | | | | | | | |
