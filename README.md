# UpCraft Hub – Landing page "Product Showcase"

Landing page bán hàng cho **UpCraft Hub** (https://upcraft.top). Đây là trang tĩnh (HTML/CSS/JS), không cần build, đưa thẳng lên GitHub Pages là chạy.

```
index.html            ← trang chính
assets/config.js      ← CHỈ CẦN SỬA FILE NÀY (Clarity ID, endpoint form, link MXH, A/B)
assets/style.css      ← giao diện
assets/app.js         ← slider hero, One Page Checkout, tracking, A/B
wordpress/upcraft-landing-order.php ← (tuỳ chọn) snippet cho upcraft.top, CHƯA cài
AB-TEST-PLAN.md       ← kế hoạch A/B test
```

Dữ liệu sản phẩm (tên, giá, ảnh, màu, ID biến thể) lấy từ upcraft.top ngày 04/12/2026. Nếu đổi giá trên web thì sửa lại object `P` ở đầu `assets/app.js`.

---

## 1. Gắn Microsoft Clarity (heatmap + scroll map)

1. Vào https://clarity.microsoft.com, đăng nhập rồi chọn **New project**. Website URL điền link GitHub Pages của bạn.
2. Vào **Settings → Overview**, copy **Project ID** (dạng `abcd1234ef`).
3. Mở `assets/config.js`, thay giá trị:
   ```js
   CLARITY_ID: "abcd1234ef",
   ```
4. Commit và push. Khoảng 1–2 giờ sau, dữ liệu sẽ hiện ở:
   - **Heatmaps**: chọn URL landing, xem **Click maps** và **Scroll maps**. Chụp ảnh scroll map để làm minh chứng C7/C9.
   - **Recordings**: xem lại phiên truy cập.
   - **Filters → Custom tags / Smart events**: lọc theo biến thể A/B (`ab_cta`, `ab_hl`) và theo các sự kiện bên dưới.

### Sự kiện đang theo dõi (`clarity("event", …)` + `dataLayer`)

| Sự kiện | Khi nào |
|---|---|
| `add_to_cart_click` | Bấm nút add-to-cart (hero, sticky bar, thẻ sản phẩm, cuối trang). Tag `add_to_cart_click_loc` ghi vị trí bấm |
| `slide_change` | Đổi slide hero (`method`: arrow / key / swipe / auto / thumb) |
| `quick_checkout_click` | Bấm "Chốt đơn 1 bước" |
| `add_to_order` | Thêm sản phẩm vào form chốt đơn |
| `checkout_start` | Lần đầu tương tác với form |
| `checkout_submit` / `checkout_success` / `checkout_error` | Gửi form, thành công, lỗi (thiếu thông tin hoặc lỗi mạng) |
| `checkout_abandon` | Đã bắt đầu điền form nhưng rời trang mà chưa gửi |
| `real_checkout_click` | Bấm "Thanh toán trên upcraft.top" |
| `scroll_25` / `scroll_50` / `scroll_75` / `scroll_100` | Độ sâu cuộn trang |
| `faq_open`, `wishlist_toggle`, `option_select`, `ab_exposure` | Mở FAQ, thả tim, chọn màu, gán biến thể A/B |

Thêm `?debug` vào URL để xem sự kiện in ra Console (F12). Toàn bộ sự kiện cũng nằm trong `window.__upcEvents`.

---

## 2. Nối form One Page Checkout vào hệ thống thật

Form gửi **JSON** tới `FORM_ENDPOINT` trong `assets/config.js`. Khi để trống `""`, form chạy **chế độ DEMO**: vẫn kiểm tra dữ liệu và hiện thông báo thành công, nhưng không gửi đơn đi đâu cả.

### Cách A – Formspree (nhanh nhất, nhận đơn qua email)
1. Vào https://formspree.io, chọn **New form**, đặt email nhận đơn (ví dụ email nhóm).
2. Copy endpoint dạng `https://formspree.io/f/xxxxabcd` và dán vào `FORM_ENDPOINT`.
3. Đặt thử 1 đơn rồi vào email bấm xác nhận form (chỉ cần làm lần đầu). Đơn sẽ hiện trong **Formspree → Submissions**. Chụp ảnh màn hình này làm minh chứng "đơn hàng trên One Page Checkout".

### Cách B – Google Sheet (miễn phí, có bảng đơn hàng)
1. Tạo Google Sheet mới, vào **Tiện ích mở rộng → Apps Script** và dán đoạn sau:
   ```js
   function doPost(e) {
     const d = JSON.parse(e.postData.contents);
     const sh = SpreadsheetApp.getActive().getSheets()[0];
     if (sh.getLastRow() === 0) sh.appendRow(["Thời gian","Mã đơn","Khách","SĐT","Email","Khu vực","Địa chỉ","Sản phẩm","Tạm tính","Ship","Tổng","Thanh toán","Ghi chú","A/B CTA","A/B Tiêu đề"]);
     sh.appendRow([new Date(), d.order_code, d.customer.name, "'" + d.customer.phone, d.customer.email, d.customer.area,
       d.customer.address, d.items_text, d.subtotal, d.shipping_fee, d.total, d.payment, d.note, d.ab_cta, d.ab_hl]);
     return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
   }
   ```
2. Bấm **Triển khai → Triển khai mới**, chọn loại **Ứng dụng web**:
   - Thực thi với tư cách: **Tôi**
   - Ai có quyền truy cập: **Bất kỳ ai**
3. Copy URL `https://script.google.com/macros/s/…/exec` và dán vào `FORM_ENDPOINT`. Code tự nhận ra Google Script và gửi đúng cách (`no-cors`).

### Cách C – Tạo đơn thẳng trong WooCommerce (tuỳ chọn, chưa cài)
File `wordpress/upcraft-landing-order.php` là snippet cho Code Snippets trên upcraft.top. Snippet này **chưa được cài**: nó mở một endpoint công khai tạo đơn WooCommerce thật, nên nhóm cần đọc kỹ rồi tự quyết định. Snippet có 2 phần:
- `POST /wp-json/upcraft/v1/landing-order`: tạo đơn WooCommerce thật, có các lớp bảo vệ sau:
  - Chỉ nhận đúng 7 sản phẩm của landing.
  - Chặn bot bằng honeypot.
  - Tối đa 5 đơn mỗi giờ cho mỗi IP.
  - Phí ship lấy đúng bảng phí của cửa hàng.
  - Đơn COD chuyển sang "Đang xử lý", đơn QR ở trạng thái "Chờ thanh toán" kèm link trang QR SePay.
- `?upc_lp_cart=…`: mang **nhiều** sản phẩm sang giỏ upcraft.top trong một lần bấm.

Nếu cài snippet này:
- Đặt `FORM_ENDPOINT: "https://upcraft.top/wp-json/upcraft/v1/landing-order"`.
- Đặt `MULTI_CART: true`.
- Response trả về `redirect` (trang cảm ơn hoặc trang QR của đơn). Chỉnh đoạn `submit` trong `app.js` để chuyển khách tới đó.

### Nút "Thanh toán trên upcraft.top"
Nút này dùng link add-to-cart chuẩn của WooCommerce và đã kiểm tra chạy đúng trên site thật ngày 04/12/2026:
- `?add-to-cart=86&quantity=1`: sản phẩm đơn giản.
- `?add-to-cart=28&variation_id=313&attribute_mau-sac=Xanh navy`: sản phẩm có màu (tote, balo).

Mặc định WooCommerce chỉ thêm **1 dòng sản phẩm mỗi link**. Vì vậy khi `MULTI_CART: false`, nút chỉ mang dòng đầu tiên của đơn sang web.

---

## 3. Ảnh sản phẩm – nên tách nền

Ảnh lấy trực tiếp từ `upcraft.top/wp-content/uploads` (bản 768px). Ảnh đều có nền nên hero đặt sản phẩm trong **khung bo tròn lơ lửng**. Muốn có hiệu ứng "sản phẩm bay tự do" như video mẫu:

| Sản phẩm | Ảnh hiện tại | Nên làm |
|---|---|---|
| Balo vải bạt (#43) | Nền trắng | **Tách nền**: dễ, nền trắng trơn |
| Đèn vỏ chai (#68) | Nền trắng | **Tách nền**: dễ |
| Túi tote denim (#28) | Có cảnh (jean, cây) | Tách nền hoặc chụp lại trên phông trơn |
| Khung ảnh pallet (#86) | Có cảnh, nhiều khung | Chụp lại 1 khung đơn trên phông trơn |

Tách nền bằng remove.bg hoặc Canva, xuất **PNG trong suốt**, bỏ vào `assets/img/` rồi điền vào trường `cutout` của sản phẩm trong `app.js`:
```js
cutout: "assets/img/balo-cutout.png",
```
Khi có `cutout`, khung trắng tự ẩn và sản phẩm đổ bóng như ảnh 3D.

---

## 4. Đưa lên GitHub Pages

```bash
cd landing
git init
git add .
git commit -m "UpCraft landing page"
git branch -M main
git remote add origin https://github.com/<tai-khoan>/upcraft-landing.git
git push -u origin main
```
Sau đó trên GitHub, vào **Settings → Pages → Build and deployment**, chọn Source **Deploy from a branch**, Branch `main`, thư mục `/ (root)`, rồi bấm **Save**. Sau 1–2 phút trang chạy tại `https://<tai-khoan>.github.io/upcraft-landing/`.

> Chạy thử trên máy: `python -m http.server 8000` trong thư mục `landing`, rồi mở http://localhost:8000.

---

## 5. Ghi chú nội dung (không bịa)
- Toàn bộ giá, tên, màu, đánh giá (Balo ★4,7 · 3 đánh giá) và phí ship (HCM 30.000đ / hỏa tốc 40.000đ / tỉnh khác 45.000đ) lấy từ upcraft.top.
- Không có giá gạch hay khuyến mãi giả. Thay vào đó dùng badge chất liệu, ví dụ "Tái sinh 0,44 kg vật liệu".
- Dòng "UpCraft Hub sẽ gọi xác nhận" hiện sau khi đặt đơn. Nhóm cần thật sự gọi hoặc nhắn xác nhận các đơn nhận qua form.
- Mạng xã hội: website chưa có link Facebook/TikTok/Instagram nên hero đang hiện Email, Hotline và Website. Điền link vào `config.js` thì icon tự hiện.
