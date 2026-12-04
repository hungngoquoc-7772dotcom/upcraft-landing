/* =========================================================
   CẤU HÌNH – chỉ cần sửa file này (xem README.md)
   ========================================================= */
window.UPC_CONFIG = {
  // 1) Microsoft Clarity – heatmap / scroll map / session recording
  //    Tạo project tại https://clarity.microsoft.com → Settings → Overview → Project ID
  CLARITY_ID: "znuznm4ztk",

  // 2) Nơi nhận đơn từ form One Page Checkout. Hỗ trợ:
  //    - Formspree:      "https://formspree.io/f/xxxxabcd"
  //    - Google Apps Script (ghi vào Google Sheet): "https://script.google.com/macros/s/XXXX/exec"
  //    - Webhook bất kỳ nhận JSON (Make, Zapier, n8n, endpoint WooCommerce riêng…)
  //    Để trống "" → form chạy chế độ DEMO (không gửi đi đâu, chỉ hiện thông báo).
  FORM_ENDPOINT: "https://formspree.io/f/xgaywdkz",

  // 3) Website WooCommerce thật
  SHOP_URL: "https://upcraft.top",

  // 4) true nếu đã cài snippet "upcraft-landing-order.php" trên upcraft.top
  //    → nút "Thanh toán trên upcraft.top" mang được NHIỀU sản phẩm sang giỏ cùng lúc.
  //    false → mang sản phẩm đầu tiên trong đơn (giới hạn mặc định của WooCommerce: 1 sản phẩm / link).
  MULTI_CART: false,

  // 5) Mạng xã hội (để trống thì ẩn icon)
  FACEBOOK: "",
  TIKTOK: "",
  INSTAGRAM: "",

  // 6) A/B test: "auto" = chia ngẫu nhiên 50/50 và ghi nhớ; "A" hoặc "B" = ép 1 biến thể.
  //    Có thể ép bằng URL: ?ab=A hoặc ?ab=B
  AB_MODE: "auto",
  AB_HEADLINE_MODE: "A",

  // 7) Tự chuyển slide hero sau mỗi N mili-giây (0 = tắt)
  AUTOPLAY_MS: 6000
};
