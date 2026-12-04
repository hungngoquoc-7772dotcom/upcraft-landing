/* UpCraft Hub – Landing page logic
   Hero showcase · One Page Checkout · Tracking (Clarity) · A/B flags */
(() => {
  "use strict";
  const CFG = Object.assign({ CLARITY_ID: "CLARITY_ID", FORM_ENDPOINT: "", SHOP_URL: "https://upcraft.top", MULTI_CART: false, AB_MODE: "auto", AUTOPLAY_MS: 6000 }, window.UPC_CONFIG || {});
  const SHOP = CFG.SHOP_URL.replace(/\/$/, "");
  const UP = "https://upcraft.top/wp-content/uploads/2026/10/";
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const vnd = n => Math.round(n).toLocaleString("vi-VN") + "đ";

  /* ================= DỮ LIỆU THẬT (upcraft.top) ================= */
  const BALO_COLORS = [
    { name: "Xám bạc", hex: "#b9bec4" }, { name: "Xanh navy", hex: "#22355e" }, { name: "Xanh rêu", hex: "#55663a" },
    { name: "Đỏ đô", hex: "#7a1f2b" }, { name: "Đen than", hex: "#2a2a2a" }
  ];
  const TOTE_COLORS = [
    { name: "Xanh navy", hex: "#22355e", vid: 313 }, { name: "Đen", hex: "#151515", vid: 311 },
    { name: "Đỏ đô", hex: "#7a1f2b", vid: 310 }, { name: "Vàng", hex: "#e5b93a", vid: 312 }
  ];
  const P = {
    43: {
      id: 43, name: "Balo Học Sinh Vải Bạt Tái Chế", short: "Balo đi học/đi làm từ vải bạt tái chế, khoang chính rộng, có ngăn laptop.",
      price: 320000, img: UP + "ANH-SAN-PHAM-TAI-CHE-9-768x768.png", thumb: UP + "ANH-SAN-PHAM-TAI-CHE-9-247x296.png",
      cutout: "", // ảnh PNG đã tách nền (nếu có) → hiệu ứng lơ lửng không khung
      link: "/index.php/san-pham/balo-hoc-sinh-tai-che/", material: "Vải bạt tái chế · Freesize",
      colors: BALO_COLORS, vidFixed: 607, rating: [4.7, 3], badge: "♻ Tái sinh 0,44 kg vật liệu",
      title: ["Đeo xanh,", "sống chất."], titleB: ["Ngăn laptop,", "khoang rộng."],
      theme: { c1: "#8a9a45", c2: "#3b4a1d", c3: "#1b240b", accent: "#dbe98f" }
    },
    28: {
      id: 28, name: "Túi Tote Denim Xanh Rêu", short: "Túi tote làm từ vải jean tái chế 100%, bền chắc và thân thiện môi trường.",
      price: 250000, img: UP + "3-768x768.png", thumb: UP + "3-247x296.png", cutout: "",
      link: "/index.php/san-pham/tui-tote-denim-xanh-reu/", material: "Vải jean tái chế 100%",
      colors: TOTE_COLORS, badge: "♻ Vải jean tái chế 100%",
      title: ["Denim cũ,", "tote mới tinh."], titleB: ["Jean tái chế", "100% bền chắc."],
      theme: { c1: "#4d74b3", c2: "#1d3560", c3: "#0b1730", accent: "#a9cbff" }
    },
    86: {
      id: 86, name: "Khung Ảnh Gỗ Pallet Tái Chế", short: "Khung ảnh phong cách mộc từ gỗ pallet tái chế, phù hợp treo tường hoặc để bàn.",
      price: 120000, img: UP + "KHUNG-ANH-GO-PALLET-1-768x768.png", thumb: UP + "KHUNG-ANH-GO-PALLET-1-247x296.png", cutout: "",
      link: "/index.php/san-pham/khung-anh-go-pallet-tai-che/", material: "Gỗ pallet · Nâu gỗ tự nhiên", badge: "♻ Gỗ pallet tái chế",
      title: ["Gỗ pallet,", "giữ kỷ niệm."], titleB: ["Treo tường", "hay để bàn."],
      theme: { c1: "#b47a45", c2: "#6b4223", c3: "#2e1b0d", accent: "#ffd29b" }
    },
    68: {
      id: 68, name: "Đèn Bàn Vỏ Chai Thủy Tinh", short: "Đèn bàn trang trí làm từ vỏ chai thủy tinh thu gom, ánh sáng vàng ấm.",
      price: 350000, img: UP + "Den-ban-vo-chai-thuy-tin-1-768x768.png", thumb: UP + "Den-ban-vo-chai-thuy-tin-1-247x296.png", cutout: "",
      link: "/index.php/san-pham/den-ban-vo-chai-thuy-tinh/", material: "Thủy tinh · Trong suốt / Cao 25cm", badge: "♻ Vỏ chai thủy tinh thu gom",
      title: ["Chai cũ,", "sáng ấm áp."], titleB: ["Ánh vàng ấm,", "cao 25cm."],
      theme: { c1: "#2fa59f", c2: "#14605e", c3: "#06292a", accent: "#a6f5ea" }
    },
    351: { id: 351, name: "Kit Làm Nến Gel Hoa Trang Trí", short: "Bộ nguyên liệu tự đổ nến gel hoa trang trí từ ly thủy tinh tái chế.", price: 169000,
      img: UP + "4-7-768x768.png", thumb: UP + "4-7-247x296.png", link: "/index.php/san-pham/kit-lam-nen-gel-hoa-trang-tri/", material: "Thủy tinh · Bộ 2 ly nến", badge: "Kit DIY" },
    80: { id: 80, name: "Kit Làm Chậu Cây Từ Chai Nhựa", short: "Bộ nguyên liệu tự làm chậu cây mini từ 3 loại chai nhựa tái chế tại nhà.", price: 129000,
      img: UP + "2-768x557.png", thumb: UP + "2-247x296.png", link: "/index.php/san-pham/kit-lam-chau-cay-tu-chai-nhua/", material: "Nhựa PET · Bộ 3 chai", badge: "Kit DIY" },
    347: { id: 347, name: "Kit Làm Gift Box Mini", short: "Bộ nguyên liệu tự trang trí và làm hộp quà mini từ bìa carton tái chế.", price: 89000,
      img: UP + "4-6-768x768.png", thumb: UP + "4-6-247x296.png", link: "/index.php/san-pham/kit-lam-gift-box-mini/", material: "Bìa cardboard · Cắt sẵn", badge: "Kit DIY" }
  };
  const HERO = [43, 28, 86, 68];
  const KITS = [351, 80, 347];
  const ALL = [...HERO, ...KITS];

  /* selection per product (shared by hero + checkout) */
  const sel = {};
  ALL.forEach(id => { sel[id] = { color: P[id].colors ? P[id].colors[0].name : "", qty: 0 }; });
  sel[43].qty = 1; // sản phẩm nổi bật được chọn sẵn trong form

  const variation = (id, color) => {
    const p = P[id];
    if (!p.colors) return 0;
    if (p.vidFixed) return p.vidFixed;
    return (p.colors.find(c => c.name === color) || p.colors[0]).vid;
  };
  /** Link add-to-cart thật của WooCommerce (đi thẳng tới giỏ hàng) */
  function addToCartURL(id, color, qty = 1, dest = "/index.php/gio-hang/") {
    let u = `${SHOP}${dest}?add-to-cart=${id}&quantity=${Math.max(1, qty)}`;
    const v = variation(id, color);
    if (v) u += `&variation_id=${v}&attribute_mau-sac=${encodeURIComponent(color || P[id].colors[0].name)}`;
    return u + utmSuffix();
  }
  /** Link sang trang thanh toán thật của upcraft.top với các món đang chọn */
  function realCheckoutURL() {
    const lines = ALL.filter(id => sel[id].qty > 0);
    if (!lines.length) return `${SHOP}/index.php/cua-hang/`;
    if (CFG.MULTI_CART) {
      const s = lines.map(id => `${id}:${variation(id, sel[id].color)}:${encodeURIComponent(sel[id].color || "")}:${sel[id].qty}`).join(",");
      return `${SHOP}/?upc_lp_cart=${encodeURIComponent(s)}` + utmSuffix();
    }
    const id = lines[0];
    return addToCartURL(id, sel[id].color, sel[id].qty, "/index.php/thanh-toan/");
  }

  /* ================= UTM / A-B ================= */
  const qs = new URLSearchParams(location.search);
  const UTM = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(k => { if (qs.get(k)) UTM[k] = qs.get(k); });
  function utmSuffix() {
    const u = Object.assign({ utm_source: "landing", utm_medium: "lp", utm_campaign: "upcraft-showcase" }, UTM);
    return "&" + new URLSearchParams(u).toString();
  }
  function pickVariant(key) {
    const forced = (qs.get(key) || "").toUpperCase();
    if (forced === "A" || forced === "B") return forced;
    const mode = ((key === "hl" ? CFG.AB_HEADLINE_MODE : "") || CFG.AB_MODE || "auto").toUpperCase();
    if (mode === "A" || mode === "B") return mode;
    let v; try { v = localStorage.getItem("upc_" + key); } catch (e) {}
    if (v !== "A" && v !== "B") { v = Math.random() < 0.5 ? "A" : "B"; try { localStorage.setItem("upc_" + key, v); } catch (e) {} }
    return v;
  }
  const AB = { cta: pickVariant("cta"), hl: pickVariant("hl") };
  document.body.classList.remove("ab-A");
  document.body.classList.add("cta-" + AB.cta, "hl-" + AB.hl);

  /* ================= TRACKING (Clarity + dataLayer) ================= */
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    if (!i || i === "CLARITY_ID") return; // chưa cấu hình → chỉ ghi hàng đợi, không tải script
    t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, "clarity", "script", ["ab", "cta", "hl", "debug"].some(key => qs.has(key)) ? "" : CFG.CLARITY_ID);
  window.dataLayer = window.dataLayer || [];
  window.__upcEvents = [];
  function track(name, props = {}) {
    try {
      window.clarity("event", name);
      Object.entries(props).slice(0, 4).forEach(([k, v]) => window.clarity("set", name + "_" + k, String(v)));
    } catch (e) {}
    const ev = Object.assign({ event: "upc_" + name, ab_cta: AB.cta, ab_hl: AB.hl }, props);
    window.dataLayer.push(ev);
    window.__upcEvents.push(Object.assign({ t: Date.now() }, ev));
    if (qs.has("debug")) console.log("[track]", name, props);
  }
  window.clarity("set", "ab_cta", AB.cta);
  window.clarity("set", "ab_hl", AB.hl);
  window.clarity("set", "landing", "upcraft-showcase");
  track("ab_exposure", { cta: AB.cta, hl: AB.hl });

  // scroll depth 25 / 50 / 75 / 100
  const depthSent = new Set();
  function onScrollDepth() {
    const h = document.documentElement;
    const pct = (h.scrollTop + innerHeight) / h.scrollHeight * 100;
    [25, 50, 75, 100].forEach(d => { if (pct >= d - (d === 100 ? 1 : 0) && !depthSent.has(d)) { depthSent.add(d); track("scroll_" + d); } });
  }
  addEventListener("scroll", onScrollDepth, { passive: true });

  /* ================= TOAST ================= */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ================= HERO SHOWCASE ================= */
  const hero = $("#hero"), stage = $("#stage"), bg = $(".hero-bg");
  const prods = {}, layers = {};
  HERO.forEach((id, i) => {
    const p = P[id];
    const el = document.createElement("figure");
    el.className = "prod" + (p.cutout ? " cutout" : "") + (i === 0 ? " is-in" : " enter");
    el.setAttribute("aria-hidden", i === 0 ? "false" : "true");
    el.innerHTML = `<div class="float"><div class="frame"><img src="${p.cutout || p.img}" alt="${p.name}" width="768" height="768" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></div><span class="shadow"></span></div>`;
    stage.appendChild(el); prods[id] = el;
    const L = document.createElement("i");
    const t = p.theme;
    L.style.background = `radial-gradient(60% 70% at 62% 48%, ${t.c1} 0%, transparent 70%), radial-gradient(40% 50% at 15% 85%, ${t.c2} 0%, transparent 70%), linear-gradient(135deg, ${t.c2} 0%, ${t.c3} 100%)`;
    if (i === 0) L.classList.add("on");
    bg.appendChild(L); layers[id] = L;
  });

  let cur = 0, timer = null, paused = false;
  const titleEl = $("#heroTitle"), heroLeft = $(".hero-left"), heroRight = $(".hero-right");

  function renderOpts(id) {
    const p = P[id], box = $("#heroOpts"), s = sel[id];
    box.innerHTML = "";
    if (p.colors) {
      $("#optLabel").textContent = "Chọn màu";
      box.setAttribute("role", "radiogroup");
      p.colors.forEach(c => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "opt"; b.setAttribute("role", "radio");
        b.setAttribute("aria-checked", String(c.name === s.color)); b.setAttribute("aria-label", "Màu " + c.name); b.title = c.name;
        b.innerHTML = `<span class="dot" style="background:${c.hex}"></span>`;
        b.onclick = () => { s.color = c.name; renderOpts(id); updateLinks(); syncCheckoutColor(id); track("option_select", { product: id, color: c.name }); };
        box.appendChild(b);
      });
      let nm = heroRight.querySelector(".opt-name");
      if (!nm) { nm = document.createElement("span"); nm.className = "opt-name"; heroRight.appendChild(nm); }
      nm.textContent = "Màu: " + s.color;
    } else {
      $("#optLabel").textContent = "Số lượng";
      box.setAttribute("role", "group");
      heroQty[id] = heroQty[id] || 1;
      box.innerHTML = `<button type="button" class="opt" aria-label="Giảm số lượng">−</button><span class="qty-val" aria-live="polite">${heroQty[id]}</span><button type="button" class="opt" aria-label="Tăng số lượng">+</button>`;
      const [m, , pl] = box.children;
      m.onclick = () => { heroQty[id] = Math.max(1, heroQty[id] - 1); renderOpts(id); updateLinks(); };
      pl.onclick = () => { heroQty[id] = Math.min(10, heroQty[id] + 1); renderOpts(id); updateLinks(); };
      const nm = heroRight.querySelector(".opt-name"); if (nm) nm.textContent = "";
    }
  }
  const heroQty = {};
  function heroQ(id) { return P[id].colors ? 1 : (heroQty[id] || 1); }

  function updateLinks() {
    const id = HERO[cur], p = P[id], s = sel[id];
    const url = addToCartURL(id, s.color, heroQ(id));
    const cta = $("#heroCta");
    cta.href = url; cta.dataset.product = id;
    $("#heroCtaText").textContent = AB.cta === "B" ? `Thêm vào giỏ · ${vnd(p.price * heroQ(id))}` : "Mua ngay";
    const st = $("#stCta"); st.href = url; st.dataset.product = id;
    $("#stImg").src = p.thumb; $("#stName").textContent = p.name + (p.colors ? " – " + s.color : "");
    $("#stPrice").textContent = vnd(p.price);
    const fin = $("#finalCta"); fin.href = url; fin.dataset.product = id;
    fin.textContent = `Thêm ${p.name.split(" ").slice(0, 3).join(" ")} vào giỏ · ${vnd(p.price)} ›`;
  }

  function animateIn(el, delay = 0) {
    if (REDUCED || !el.animate) return;
    el.animate([{ opacity: 0, transform: "translateY(36px)", filter: "blur(6px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }],
      { duration: 700, delay, easing: "cubic-bezier(.22,.8,.2,1)", fill: "both" });
  }

  function show(i, dir = 1, method = "arrow") {
    i = (i + HERO.length) % HERO.length;
    if (i === cur) return;
    const oldId = HERO[cur], newId = HERO[i], o = prods[oldId], n = prods[newId];
    // sản phẩm mới trồi lên từ góc dưới-phải, cũ mờ + blur + trôi lên trên
    n.style.transition = "none";
    n.className = "prod" + (P[newId].cutout ? " cutout" : "") + (dir > 0 ? " enter" : " enter-rev");
    void n.offsetWidth; n.style.transition = "";
    n.className = "prod" + (P[newId].cutout ? " cutout" : "") + " is-in";
    o.className = "prod" + (P[oldId].cutout ? " cutout" : "") + (dir > 0 ? " leave" : " leave-rev");
    o.setAttribute("aria-hidden", "true"); n.setAttribute("aria-hidden", "false");
    layers[oldId].classList.remove("on"); layers[newId].classList.add("on");
    cur = i;
    fillText(); syncWish();
    track("slide_change", { to: newId, method });
    restart();
  }
  function fillText() {
    const id = HERO[cur], p = P[id];
    hero.style.setProperty("--accent", p.theme.accent);
    document.documentElement.style.setProperty("--accent", p.theme.accent);
    $("#heroEyebrow").textContent = p.name;
    const t = AB.hl === "B" ? p.titleB : p.title;
    titleEl.innerHTML = `<span>${t[0]}</span><span>${t[1]}</span>`;
    $("#heroDesc").textContent = p.short;
    $("#heroPrice").textContent = vnd(p.price);
    const r = $("#heroRating");
    if (p.rating) { r.hidden = false; r.innerHTML = `<span aria-hidden="true">★★★★★</span> ${String(p.rating[0]).replace(".", ",")} · ${p.rating[1]} đánh giá`; } else r.hidden = true;
    $("#heroBadge").textContent = p.badge;
    $("#slideNo").textContent = String(cur + 1).padStart(2, "0");
    const nx = P[HERO[(cur + 1) % HERO.length]];
    $("#nextThumbImg").src = nx.thumb; $("#nextThumbImg").alt = "";
    $("#nextThumb").setAttribute("aria-label", "Xem tiếp: " + nx.name);
    renderOpts(id); updateLinks();
    $$("span", titleEl).forEach((s, k) => animateIn(s, k * 90));
    animateIn($("#heroDesc"), 180); animateIn($(".cta-row", heroLeft), 240);
    animateIn($("#heroPrice"), 80); animateIn($("#heroOpts"), 200);
  }
  function restart() {
    clearTimeout(timer);
    if (!CFG.AUTOPLAY_MS || REDUCED || paused || document.hidden) return;
    timer = setTimeout(() => show(cur + 1, 1, "auto"), CFG.AUTOPLAY_MS);
  }
  $("#prevBtn").onclick = () => show(cur - 1, -1, "arrow");
  $("#nextBtn").onclick = () => show(cur + 1, 1, "arrow");
  $("#nextThumb").onclick = () => show(cur + 1, 1, "thumb");
  hero.addEventListener("mouseenter", () => { paused = true; clearTimeout(timer); });
  hero.addEventListener("mouseleave", () => { paused = false; restart(); });
  hero.addEventListener("focusin", () => { paused = true; clearTimeout(timer); });
  hero.addEventListener("focusout", () => { paused = false; restart(); });
  document.addEventListener("visibilitychange", restart);
  let heroVisible = true;
  addEventListener("keydown", e => {
    if (!heroVisible || /input|textarea|select/i.test(e.target.tagName)) return;
    if (e.key === "ArrowRight") show(cur + 1, 1, "key");
    if (e.key === "ArrowLeft") show(cur - 1, -1, "key");
  });
  let sx = null, sy = null;
  hero.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener("touchend", e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1, "swipe");
    sx = null;
  }, { passive: true });

  // wishlist (lưu trên trình duyệt)
  let wish = []; try { wish = JSON.parse(localStorage.getItem("upc_wish") || "[]"); } catch (e) {}
  const wishBtn = $("#wishBtn");
  const syncWish = () => wishBtn.setAttribute("aria-pressed", String(wish.includes(HERO[cur])));
  wishBtn.onclick = () => {
    const id = HERO[cur];
    wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id];
    try { localStorage.setItem("upc_wish", JSON.stringify(wish)); } catch (e) {}
    syncWish(); toast(wish.includes(id) ? "Đã thêm vào yêu thích ♥" : "Đã bỏ khỏi yêu thích");
    track("wishlist_toggle", { product: id, on: wish.includes(id) });
  };

  // socials
  const ICON = {
    mail: '<path d="M3 5h18v14H3zM3 6l9 7 9-7" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    phone: '<path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/>',
    web: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" fill="none" stroke="currentColor" stroke-width="1.6"/>',
    fb: '<path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v7h4v-7h3l1-4h-4V8.5c0-.4.3-.5 1-.5z"/>',
    tt: '<path d="M16 3c.4 2.3 1.8 3.8 4 4v3.2c-1.5 0-2.9-.5-4-1.3V15a6 6 0 1 1-6-6v3.3a2.7 2.7 0 1 0 2.7 2.7V3z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="6.5" r="1.2"/>'
  };
  const socials = [["mailto:upcrafthub@gmail.com", "mail", "Email upcrafthub@gmail.com"], ["tel:+84961554122", "phone", "Gọi hotline +84 961 554 122"], [SHOP, "web", "Website upcraft.top"]];
  if (CFG.FACEBOOK) socials.push([CFG.FACEBOOK, "fb", "Facebook UpCraft Hub"]);
  if (CFG.TIKTOK) socials.push([CFG.TIKTOK, "tt", "TikTok UpCraft Hub"]);
  if (CFG.INSTAGRAM) socials.push([CFG.INSTAGRAM, "ig", "Instagram UpCraft Hub"]);
  $("#socials").innerHTML = socials.map(([h, i, l]) => `<li><a href="${h}" aria-label="${l}" rel="noopener" ${/^http/.test(h) ? 'target="_blank"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[i]}</svg></a></li>`).join("");

  /* ================= PRODUCT + KIT CARDS ================= */
  function card(id, extraTag) {
    const p = P[id];
    return `<article class="card reveal" data-id="${id}">
      <div class="ph"><img src="${p.img}" alt="${p.name}" loading="lazy" decoding="async" width="768" height="768"></div>
      <span class="tag">${extraTag || p.badge}</span>
      <h3>${p.name}</h3>
      <p class="meta">${p.material}</p>
      <div class="row"><span class="pr">${vnd(p.price)}</span>
        <span class="btns">
          <button class="add" type="button" data-add="${id}" aria-label="Thêm ${p.name} vào đơn chốt nhanh">+ Chọn</button>
          <a class="go" href="${addToCartURL(id, sel[id].color, 1)}" data-track="add_to_cart" data-loc="card" data-product="${id}" aria-label="Thêm ${p.name} vào giỏ trên upcraft.top" rel="noopener">↗</a>
        </span></div>
    </article>`;
  }
  $("#productCards").innerHTML = HERO.map(id => card(id, id === 43 ? "★ 4,7 · Nổi bật" : "")).join("");
  $("#kitCards").innerHTML = KITS.map(id => card(id)).join("");
  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add]");
    if (add) {
      const id = +add.dataset.add;
      sel[id].qty = Math.min(10, sel[id].qty + 1);
      renderCheckout(); toast(`Đã thêm ${P[id].name} vào đơn (${sel[id].qty})`);
      track("add_to_order", { product: id, loc: "card" });
    }
    const tr = e.target.closest("[data-track]");
    if (tr) {
      const name = tr.dataset.track;
      if (name === "add_to_cart") track("add_to_cart_click", { loc: tr.dataset.loc || "", product: tr.dataset.product || "" });
      else if (name === "quick_checkout") { track("quick_checkout_click", { loc: tr.dataset.loc || "" }); if (tr.dataset.loc === "hero") { const id = HERO[cur]; if (!sel[id].qty) { sel[id].qty = 1; renderCheckout(); } } }
      else if (name === "real_checkout") track("real_checkout_click", { lines: ALL.filter(i => sel[i].qty).length });
    }
  });

  // 3D tilt
  if (!REDUCED && matchMedia("(hover:hover)").matches) {
    $$(".card").forEach(c => {
      c.addEventListener("pointermove", e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg) translateY(-6px)`;
      });
      c.addEventListener("pointerleave", () => { c.style.transform = ""; });
    });
  }

  /* ================= ONE PAGE CHECKOUT ================= */
  const form = $("#coForm"), itemsBox = $("#coItems");
  itemsBox.innerHTML = ALL.map(id => {
    const p = P[id];
    const colorSel = p.colors ? `<select data-color="${id}" aria-label="Màu ${p.name}">${p.colors.map(c => `<option${c.name === sel[id].color ? " selected" : ""}>${c.name}</option>`).join("")}</select>` : "";
    return `<div class="co-item" data-row="${id}">
      <img src="${p.thumb}" alt="" loading="lazy" width="56" height="56">
      <div><div class="nm">${p.name}</div><div class="pp">${vnd(p.price)}</div>${colorSel}</div>
      <div class="stepper" role="group" aria-label="Số lượng ${p.name}">
        <button type="button" data-dec="${id}" aria-label="Bớt 1">−</button><output data-q="${id}">0</output><button type="button" data-inc="${id}" aria-label="Thêm 1">+</button>
      </div></div>`;
  }).join("");
  itemsBox.addEventListener("click", e => {
    const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
    if (inc) { const id = +inc.dataset.inc; sel[id].qty = Math.min(10, sel[id].qty + 1); track("add_to_order", { product: id, loc: "form" }); }
    if (dec) { const id = +dec.dataset.dec; sel[id].qty = Math.max(0, sel[id].qty - 1); }
    if (inc || dec) { startCheckout(); renderCheckout(); }
  });
  itemsBox.addEventListener("change", e => {
    const s = e.target.closest("[data-color]");
    if (s) { const id = +s.dataset.color; sel[id].color = s.value; if (HERO[cur] === id) { renderOpts(id); updateLinks(); } renderCheckout(); }
  });
  function syncCheckoutColor(id) { const s = $(`[data-color="${id}"]`); if (s) s.value = sel[id].color; renderCheckout(); }

  const area = () => form.area.value, shipFee = () => area() === "hcm" ? (form.ship.value === "express" ? 40000 : 30000) : 45000;
  const shipLabel = () => area() === "hcm" ? (form.ship.value === "express" ? "Hỏa tốc nội thành (trong ngày)" : "Tiêu chuẩn nội thành (1–2 ngày)") : "Toàn quốc / tỉnh khác";
  function lines() { return ALL.filter(id => sel[id].qty > 0).map(id => ({ id, name: P[id].name, color: P[id].colors ? sel[id].color : "", qty: sel[id].qty, price: P[id].price, line_total: P[id].price * sel[id].qty })); }
  function renderCheckout() {
    const L = lines(), sub = L.reduce((a, l) => a + l.line_total, 0), fee = L.length ? shipFee() : 0;
    ALL.forEach(id => { $(`[data-q="${id}"]`).textContent = sel[id].qty; $(`[data-row="${id}"]`).classList.toggle("on", sel[id].qty > 0); });
    $("#sumLines").innerHTML = L.length ? L.map(l => `<li><span>${l.qty} × ${l.name}${l.color ? " (" + l.color + ")" : ""}</span><b>${vnd(l.line_total)}</b></li>`).join("") : `<li class="empty">Chưa chọn sản phẩm nào</li>`;
    $("#sumSub").textContent = vnd(sub);
    $("#sumShip").textContent = L.length ? vnd(fee) : "—";
    $("#sumTotal").textContent = vnd(sub + fee);
    const gp = Math.floor(sub / 10000);
    $("#gpEarn").textContent = gp ? `🌱 Đặt bằng tài khoản trên upcraft.top để tích khoảng ${gp} Green Points cho đơn này.` : "";
    const count = L.reduce((a, l) => a + l.qty, 0);
    $("#cartCount").textContent = count;
    $("#realCheckout").href = realCheckoutURL();
    $("#realCheckout").textContent = CFG.MULTI_CART || L.length <= 1 ? "Thanh toán trên upcraft.top ›" : "Thanh toán món đầu tiên trên upcraft.top ›";
  }
  form.addEventListener("change", e => {
    if (e.target.name === "area") {
      const hcm = area() === "hcm";
      $("#shipWrap").hidden = !hcm; $("#shipOther").hidden = hcm; $("#cityWrap").hidden = hcm;
    }
    renderCheckout();
  });
  let started = false, submitted = false;
  function startCheckout() { if (!started) { started = true; track("checkout_start"); } }
  form.addEventListener("focusin", startCheckout);
  addEventListener("pagehide", () => { if (started && !submitted) track("checkout_abandon", { lines: lines().length }); });

  function validate() {
    const errs = [];
    const set = (el, bad) => el.setAttribute("aria-invalid", bad ? "true" : "false");
    const name = form.name.value.trim(), phone = form.phone.value.replace(/[\s.-]/g, ""), addr = form.address.value.trim(), email = form.email.value.trim();
    set(form.name, name.length < 2); if (name.length < 2) errs.push("họ tên");
    const pOk = /^(\+?84|0)(3|5|7|8|9)[0-9]{8}$/.test(phone); set(form.phone, !pOk); if (!pOk) errs.push("số điện thoại hợp lệ");
    set(form.address, addr.length < 6); if (addr.length < 6) errs.push("địa chỉ");
    if (area() !== "hcm") { const c = form.city.value.trim(); set(form.city, c.length < 2); if (c.length < 2) errs.push("tỉnh/thành"); }
    const eOk = !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); set(form.email, !eOk); if (!eOk) errs.push("email đúng định dạng");
    if (!lines().length) errs.push("ít nhất 1 sản phẩm");
    return errs;
  }
  const msg = $("#coMsg");
  const checkoutButton = $("#coSubmit");
  const demoMode = !CFG.FORM_ENDPOINT;
  const checkoutLabel = demoMode ? "Thử đặt hàng" : "Đặt hàng ngay ›";
  checkoutButton.textContent = checkoutLabel;
  $("#coDemo").hidden = !demoMode;
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (checkoutButton.disabled || form.website.value) return;
    const errs = validate();
    if (errs.length) {
      msg.className = "co-msg err"; msg.textContent = "Vui lòng nhập " + errs.join(", ") + ".";
      track("checkout_error", { reason: errs[0] });
      const bad = form.querySelector('[aria-invalid="true"]'); if (bad) bad.focus();
      return;
    }
    const L = lines(), sub = L.reduce((a, l) => a + l.line_total, 0), fee = shipFee();
    const code = "LP" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    const payload = {
      order_code: code, created_at: new Date().toISOString(), source: "landing-page",
      items: L, subtotal: sub, shipping_fee: fee, shipping_method: shipLabel(), total: sub + fee,
      payment: form.pay.value === "qr" ? "QR chuyển khoản" : "COD",
      customer: { name: form.name.value.trim(), phone: form.phone.value.trim(), email: form.email.value.trim(), area: area() === "hcm" ? "TP. Hồ Chí Minh" : form.city.value.trim(), address: form.address.value.trim() },
      note: form.note.value.trim(), ab_cta: AB.cta, ab_hl: AB.hl, utm: UTM, page: location.href,
      woo_checkout_url: realCheckoutURL()
    };
    // Formspree đọc đẹp hơn khi có các field phẳng
    payload._subject = `Đơn landing ${code} – ${vnd(sub + fee)}`;
    payload.items_text = L.map(l => `${l.qty} x ${l.name}${l.color ? " (" + l.color + ")" : ""} = ${vnd(l.line_total)}`).join(" | ");
    checkoutButton.disabled = true;
    checkoutButton.textContent = demoMode ? "Đang kiểm tra…" : "Đang gửi đơn…";
    track("checkout_submit", { total: sub + fee, payment: form.pay.value, lines: L.length });
    let ok = demoMode;
    try {
      if (!demoMode && new URL(CFG.FORM_ENDPOINT).hostname === "formspree.io") {
        const fields = new FormData();
        const { customer } = payload;
        const submission = {
          _subject: payload._subject, order_code: code, created_at: payload.created_at,
          customer_name: customer.name, phone: customer.phone, email: customer.email,
          area: customer.area, address: customer.address, items: payload.items_text,
          subtotal: sub, shipping_fee: fee, shipping_method: payload.shipping_method,
          total: payload.total, payment: payload.payment, note: payload.note
        };
        for (const [key, value] of Object.entries(submission)) {
          if (value !== "") fields.set(key, value);
        }
        const response = await fetch(CFG.FORM_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: fields });
        const result = await response.json();
        ok = response.ok && result.ok === true;
      } else if (!demoMode && /script\.google\.com/.test(CFG.FORM_ENDPOINT)) {
        await fetch(CFG.FORM_ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
        ok = true;
      } else if (!demoMode) {
        const r = await fetch(CFG.FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
        ok = r.ok;
      }
    } catch (err) { ok = false; }
    checkoutButton.disabled = false;
    checkoutButton.textContent = checkoutLabel;
    if (!ok) {
      msg.className = "co-msg err";
      msg.innerHTML = `Chưa gửi được đơn (lỗi mạng). Bạn có thể <a href="${realCheckoutURL()}">thanh toán trên upcraft.top</a> hoặc gọi <a href="tel:+84961554122">0961 554 122</a>.`;
      track("checkout_error", { reason: "network" });
      return;
    }
    submitted = true;
    track(demoMode ? "checkout_demo_complete" : "checkout_success", { total: sub + fee, payment: form.pay.value });
    msg.className = "co-msg ok";
    const heading = document.createElement("strong");
    heading.textContent = demoMode ? `Đã kiểm tra đơn mẫu ${code}` : `Đã gửi đơn ${code}`;
    const details = demoMode ? "Đơn mẫu chưa được gửi đi." : "UpCraft Hub sẽ liên hệ để xác nhận đơn.";
    msg.replaceChildren(heading, document.createElement("br"), payload.items_text,
      document.createElement("br"), `Tổng đơn ${vnd(payload.total)} (${payload.payment}).`,
      document.createElement("br"), details);
    if (!demoMode && form.pay.value === "qr") {
      const link = document.createElement("a");
      link.href = realCheckoutURL();
      link.dataset.track = "real_checkout";
      link.textContent = "Mở thanh toán trên upcraft.top";
      msg.append(document.createElement("br"), link);
    }
    toast(demoMode ? "Đã kiểm tra đơn mẫu" : "Đã gửi đơn!");
  });

  /* ================= STICKY BAR + NAV + SCROLL COLORS ================= */
  const sticky = $("#sticky"), coSec = $("#chot-don");
  let heroOn = true, coOn = false;
  const setSticky = () => {
    const showIt = !heroOn && !coOn;
    sticky.classList.toggle("show", showIt);
    sticky.setAttribute("aria-hidden", String(!showIt));
    $$("a", sticky).forEach(a => a.tabIndex = showIt ? 0 : -1);
  };
  new IntersectionObserver(([e]) => { heroOn = e.isIntersecting; heroVisible = e.intersectionRatio > .3; setSticky(); if (heroOn) restart(); else clearTimeout(timer); }, { threshold: [0, .3] }).observe(hero);
  new IntersectionObserver(([e]) => { coOn = e.isIntersecting; setSticky(); }, { threshold: .05 }).observe(coSec);

  const sectionNav = $(".section-nav");
  const sectionLinks = $(".section-links", sectionNav);
  const sectionLabel = $("#currentSection");
  const sectionItems = $$("a[href^='#']", sectionLinks).map(link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  }));
  let shownSection;
  let navFrame;

  function updateSectionNav() {
    navFrame = undefined;
    const guideLine = sectionNav.getBoundingClientRect().bottom + 24;
    let current = sectionItems[0];
    for (const item of sectionItems) {
      if (item.section.getBoundingClientRect().top <= guideLine) current = item;
    }
    if (current === shownSection) return;
    shownSection?.link.removeAttribute("aria-current");
    sectionItems[0].link.removeAttribute("aria-current");
    current.link.setAttribute("aria-current", "location");
    sectionLabel.textContent = current.link.textContent.trim();
    shownSection = current;

    const linkBounds = current.link.getBoundingClientRect();
    const menuBounds = sectionLinks.getBoundingClientRect();
    if (linkBounds.left < menuBounds.left) {
      sectionLinks.scrollLeft += linkBounds.left - menuBounds.left - 4;
    } else if (linkBounds.right > menuBounds.right) {
      sectionLinks.scrollLeft += linkBounds.right - menuBounds.right + 4;
    }
  }

  function scheduleSectionNav() {
    if (navFrame === undefined) navFrame = requestAnimationFrame(updateSectionNav);
  }

  addEventListener("scroll", scheduleSectionNav, { passive: true });
  addEventListener("resize", scheduleSectionNav);
  addEventListener("hashchange", scheduleSectionNav);
  addEventListener("pageshow", scheduleSectionNav);
  scheduleSectionNav();

  $$(".faq details").forEach(d => d.addEventListener("toggle", () => { if (d.open) track("faq_open", { q: d.querySelector("summary").textContent.slice(0, 40) }); }));

  /* ================= GSAP: counters, reveal, parallax ================= */
  function initGSAP() {
    if (REDUCED || !window.gsap || !window.ScrollTrigger) { $$(".reveal").forEach(el => el.classList.remove("reveal")); return; }
    gsap.registerPlugin(ScrollTrigger);
    $$(".count").forEach(el => {
      const to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0), o = { v: 0 };
      el.textContent = dec ? "0,00" : "0";
      ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () =>
        gsap.to(o, { v: to, duration: 1.8, ease: "power3.out", onUpdate: () => { el.textContent = dec ? o.v.toFixed(dec).replace(".", ",") : Math.round(o.v); } }) });
    });
    ScrollTrigger.batch(".reveal", { start: "top 90%", once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .9, stagger: .1, ease: "power3.out", clearProps: "transform" }) });
    gsap.utils.toArray(".stat, .step-list li, .gp-card, .promise-grid > div").forEach(el =>
      gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
    $$(".parallax").forEach(el => {
      const sp = parseFloat(el.dataset.speed || -.2);
      gsap.fromTo(el, { xPercent: 0 }, { xPercent: sp * 60, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
    gsap.to(".hero .stage", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".hero-frame", start: "top top", end: "bottom top", scrub: true } });
  }

  /* ================= INIT ================= */
  fillText(); syncWish(); renderCheckout(); restart();
  if (document.readyState === "complete") initGSAP(); else addEventListener("load", initGSAP);
  window.UPC = { track, AB, sel, show: i => show(i, 1, "api"), addToCartURL, realCheckoutURL };
})();
