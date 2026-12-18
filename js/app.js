(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var MENU = window.MENU_DATA || [];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- Translations ---------------- */
  var T = {
    ar: {
      skip: "تخطَّ إلى القائمة",
      brandName: "مطعم أبراج العبدلي", brandAlt: "Abraj Al Abdali",
      navHome: "الرئيسية", navMenu: "القائمة", navAbout: "من نحن", navLocation: "الموقع", navContact: "تواصل معنا",
      heroEyebrow: "Abraj Al Abdali Restaurant", heroName: "مطعم أبراج العبدلي",
      heroHeadline: "دجاج ولحم مع الأرز… وجبة لك، وسدر للجَمعة",
      heroDesc: "وجبات فردية وسدور للعائلات من الدجاج واللحم مع الأرز، تُقدَّم مع الخيار باللبن والصلصة الحارة.",
      ctaMenu: "تصفّح القائمة", ctaWhatsapp: "اطلب عبر واتساب", ctaLocation: "موقعنا",
      hl1t: "دجاج ولحم مع الأرز", hl1d: "قسمان رئيسيان في القائمة: الدجاج مع الأرز واللحم مع الأرز.",
      hl2t: "سدور للعائلات والمجموعات", hl2d: "من سدر نصف دجاجة حتى ٣ دجاجات، ومن كيلو لحم حتى ٣ كيلو.",
      hl3t: "مع الخيار باللبن والصلصة الحارة", hl3d: "تُقدَّم الوجبات والسدور مع خيار بلبن وصلصة حارة حسب الحجم.",
      hl4t: "الطلب عبر واتساب", hl4d: "اختر أصنافك من القائمة وأرسل طلبك برسالة واحدة.",
      menuKicker: "قائمة الطعام", menuTitle: "القائمة",
      menuIntro: "اختر الكمية وأضف أصنافك إلى السلة، ثم أرسل الطلب عبر واتساب.",
      searchPh: "ابحث في القائمة…", noResults: "لا توجد أصناف مطابقة لبحثك.",
      menuNote: "الأسعار بالدينار الأردني.",
      all: "الكل", add: "أضف", added: "أُضيف إلى السلة", qty: "الكمية",
      sides1: "خيار بلبن + صلصة حارة", sidesN: "{n} خيار بلبن + {n} صلصة حارة",
      aboutKicker: "من نحن", aboutTitle: "مطعم أبراج العبدلي",
      aboutP1: "مطعم أبراج العبدلي يقدّم أطباق الدجاج واللحم مع الأرز، كوجبات فردية أو سدور تكفي العائلة والأصدقاء، إلى جانب الإضافات والمشروبات.",
      aboutP2: "قائمتنا واضحة وأسعارها معروضة لكل صنف، لتختار ما يناسبك بسهولة.",
      locKicker: "زورونا", locTitle: "الموقع وساعات العمل", addressLbl: "العنوان", hoursLbl: "ساعات العمل", openMaps: "افتح في خرائط Google",
      contactKicker: "تواصل معنا", contactTitle: "جاهز للطلب؟", contactDesc: "تواصل معنا مباشرة أو أرسل طلبك عبر واتساب.",
      viewCart: "عرض السلة", cartTitle: "سلة الطلب", cartEmpty: "سلتك فارغة", cartEmptyHint: "أضف أصنافًا من القائمة لتبدأ طلبك.",
      orderDetails: "تفاصيل الطلب", custName: "الاسم", errName: "الرجاء إدخال الاسم",
      orderType: "طريقة الاستلام", pickup: "استلام من المطعم", delivery: "توصيل",
      custAddress: "عنوان التوصيل", errAddress: "الرجاء إدخال عنوان التوصيل",
      notes: "ملاحظات", optional: "(اختياري)", itemsCount: "عدد الأصناف", subtotal: "المجموع",
      disclaimer: "المجموع تقديري حسب أسعار القائمة، ويؤكد المطعم الطلب والسعر النهائي.",
      sendOrder: "أرسل الطلب عبر واتساب", waMissing: "الطلب عبر واتساب غير متاح حاليًا.", clearCart: "إفراغ السلة",
      remove: "حذف", close: "إغلاق", cartLbl: "السلة", openMenu: "فتح القائمة", switchLang: "Switch to English",
      waHello: "مرحبًا، أود طلب ما يلي من مطعم أبراج العبدلي:", waName: "الاسم", waType: "طريقة الاستلام",
      waAddress: "العنوان", waNotes: "ملاحظات", waTotal: "المجموع التقديري", cleared: "تم إفراغ السلة",
      title: "مطعم أبراج العبدلي | دجاج ولحم مع الأرز — Abraj Al Abdali Restaurant"
    },
    en: {
      skip: "Skip to menu",
      brandName: "Abraj Al Abdali Restaurant", brandAlt: "مطعم أبراج العبدلي",
      navHome: "Home", navMenu: "Menu", navAbout: "About", navLocation: "Location", navContact: "Contact",
      heroEyebrow: "مطعم أبراج العبدلي", heroName: "Abraj Al Abdali",
      heroHeadline: "Chicken & meat on rice — a meal for one, a tray for the table",
      heroDesc: "Individual meals and family trays of chicken and meat with rice, served with cucumber yogurt and hot sauce.",
      ctaMenu: "View Menu", ctaWhatsapp: "Order on WhatsApp", ctaLocation: "Find us",
      hl1t: "Chicken & meat with rice", hl1d: "Two main sections: chicken with rice and meat with rice.",
      hl2t: "Trays for families & groups", hl2d: "From a half-chicken tray up to 3 chickens, and from 1 kg of meat up to 3 kg.",
      hl3t: "With cucumber yogurt & hot sauce", hl3d: "Meals and trays come with cucumber yogurt and hot sauce, by size.",
      hl4t: "Order on WhatsApp", hl4d: "Pick your items from the menu and send your order in one message.",
      menuKicker: "Our Menu", menuTitle: "Menu",
      menuIntro: "Choose a quantity, add items to your cart, then send the order on WhatsApp.",
      searchPh: "Search the menu…", noResults: "No items match your search.",
      menuNote: "Prices in Jordanian Dinar.",
      all: "All", add: "Add", added: "Added to cart", qty: "Quantity",
      sides1: "Cucumber yogurt + hot sauce", sidesN: "{n} cucumber yogurt + {n} hot sauce",
      aboutKicker: "About us", aboutTitle: "Abraj Al Abdali Restaurant",
      aboutP1: "Abraj Al Abdali serves chicken and meat with rice, as individual meals or trays for family and friends, plus extras and drinks.",
      aboutP2: "Our menu is simple and every item shows its price, so it's easy to pick what suits you.",
      locKicker: "Visit us", locTitle: "Location & Hours", addressLbl: "Address", hoursLbl: "Opening hours", openMaps: "Open in Google Maps",
      contactKicker: "Contact", contactTitle: "Ready to order?", contactDesc: "Call us directly or send your order on WhatsApp.",
      viewCart: "View cart", cartTitle: "Your order", cartEmpty: "Your cart is empty", cartEmptyHint: "Add items from the menu to start your order.",
      orderDetails: "Order details", custName: "Name", errName: "Please enter your name",
      orderType: "Pickup or delivery", pickup: "Pickup", delivery: "Delivery",
      custAddress: "Delivery address", errAddress: "Please enter a delivery address",
      notes: "Notes", optional: "(optional)", itemsCount: "Items", subtotal: "Total",
      disclaimer: "Estimated total from menu prices; the restaurant confirms the order and final price.",
      sendOrder: "Send order on WhatsApp", waMissing: "WhatsApp ordering is not available right now.", clearCart: "Clear cart",
      remove: "Remove", close: "Close", cartLbl: "Cart", openMenu: "Open menu", switchLang: "التبديل إلى العربية",
      waHello: "Hello, I'd like to order the following from Abraj Al Abdali:", waName: "Name", waType: "Pickup/Delivery",
      waAddress: "Address", waNotes: "Notes", waTotal: "Estimated total", cleared: "Cart cleared",
      title: "Abraj Al Abdali Restaurant | Chicken & Meat with Rice — مطعم أبراج العبدلي"
    }
  };

  var lang = "ar";
  try { lang = localStorage.getItem("abraj-lang") || "ar"; } catch (e) {}
  if (!T[lang]) lang = "ar";
  var t = function (k) { return (T[lang] && T[lang][k]) || T.ar[k] || k; };

  /* ---------------- Helpers ---------------- */
  var ITEMS = {};
  MENU.forEach(function (c) { c.items.forEach(function (it) { it.cat = c.id; ITEMS[it.id] = it; }); });

  function money(v) {
    var cur = (CFG.currency && CFG.currency[lang]) || "JD";
    var n = Number(v).toFixed(2);
    return lang === "ar" ? n + " " + cur : cur + " " + n;
  }
  function sidesText(n) {
    if (!n) return "";
    return n === 1 ? t("sides1") : t("sidesN").replace(/\{n\}/g, n);
  }
  function norm(s) {
    return String(s || "").toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); });
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function waUrl(text) {
    return "https://wa.me/" + CFG.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  var toastTimer;
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 1800);
  }

  /* ---------------- Config-driven visibility ---------------- */
  function hasAddr() { return !!(CFG.address && (CFG.address.ar || CFG.address.en)); }
  var NEEDS = {
    whatsapp: !!CFG.whatsapp,
    phone: !!CFG.phone,
    maps: !!CFG.mapsUrl,
    mapEmbed: !!CFG.mapEmbedUrl,
    address: hasAddr(),
    hours: !!(CFG.hours && CFG.hours.length),
    delivery: !!CFG.delivery
  };
  NEEDS.location = NEEDS.address || NEEDS.hours || NEEDS.maps || NEEDS.mapEmbed;
  NEEDS.contact = NEEDS.phone || NEEDS.whatsapp;

  function applyNeeds() {
    $$("[data-needs]").forEach(function (el) {
      el.hidden = !NEEDS[el.getAttribute("data-needs")];
    });
  }

  function fillInfo() {
    $$("[data-wa-link]").forEach(function (a) { a.href = waUrl(""); });
    $$("[data-maps-link]").forEach(function (a) { if (CFG.mapsUrl) a.href = CFG.mapsUrl; });
    if (CFG.phone) {
      $("#phoneLink").href = "tel:" + (CFG.phoneIntl || CFG.phone);
      $("#phoneText").textContent = CFG.phone;
    }
    if (hasAddr()) $("#addressText").textContent = CFG.address[lang] || CFG.address.ar || CFG.address.en;
    var hl = $("#hoursList");
    hl.innerHTML = "";
    (CFG.hours || []).forEach(function (h) {
      var li = document.createElement("li");
      li.innerHTML = "<span>" + esc(h[lang] || h.ar || "") + "</span><strong dir=\"ltr\">" + esc(h.time || "") + "</strong>";
      hl.appendChild(li);
    });
    var mf = $(".map-frame");
    if (CFG.mapEmbedUrl && !mf.firstChild) {
      var f = document.createElement("iframe");
      f.src = CFG.mapEmbedUrl; f.loading = "lazy"; f.title = "Map";
      f.referrerPolicy = "no-referrer-when-downgrade";
      mf.appendChild(f);
    }
  }

  /* ---------------- Language ---------------- */
  function applyLang() {
    var html = document.documentElement;
    html.lang = lang; html.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t("title");
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-placeholder]").forEach(function (el) {
      el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
      el.setAttribute("aria-label", el.placeholder);
    });
    $("#langLabel").textContent = lang === "ar" ? "EN" : "ع";
    $("#langBtn").setAttribute("aria-label", t("switchLang"));
    $("#cartBtn").setAttribute("aria-label", t("cartLbl"));
    $("#cartClose").setAttribute("aria-label", t("close"));
    $("#menuToggle").setAttribute("aria-label", t("openMenu"));
    $("#menuNote").textContent = t("menuNote");
    fillInfo();
    renderMenu();
    renderCart();
  }

  /* ---------------- Menu ---------------- */
  var activeCat = "all";
  var qtyDraft = {};

  function renderMenu() {
    var chips = $("#catChips");
    var cats = [{ id: "all", name: { ar: t("all"), en: t("all") } }].concat(MENU);
    chips.innerHTML = cats.map(function (c) {
      var count = c.id === "all" ? "" : " <small>" + c.items.length + "</small>";
      return '<button type="button" class="chip' + (c.id === activeCat ? " active" : "") + '" data-cat="' + c.id + '" aria-pressed="' + (c.id === activeCat) + '">' + esc(c.name[lang]) + count + "</button>";
    }).join("");

    var q = norm($("#menuSearch").value.trim());
    var wrap = $("#menuCategories");
    var total = 0;
    wrap.innerHTML = MENU.map(function (c) {
      if (activeCat !== "all" && activeCat !== c.id) return "";
      var items = c.items.filter(function (it) {
        return !q || norm(it.name.ar).indexOf(q) > -1 || norm(it.name.en).indexOf(q) > -1;
      });
      total += items.length;
      if (!items.length) return "";
      return '<section class="menu-cat" id="cat-' + c.id + '">' +
        '<header class="cat-head">' +
          (c.image ? '<img class="cat-img" src="' + c.image + '" alt="" loading="lazy" width="160" height="150">' : "") +
          '<h3 class="cat-title">' + esc(c.name[lang]) + "</h3>" +
        "</header>" +
        '<div class="menu-grid">' + items.map(itemCard).join("") + "</div>" +
      "</section>";
    }).join("");
    $("#menuEmpty").hidden = total > 0;
  }

  function itemCard(it) {
    var q = qtyDraft[it.id] || 1;
    var other = lang === "ar" ? it.name.en : it.name.ar;
    var s = sidesText(it.sides);
    return '<article class="menu-item" data-id="' + it.id + '">' +
      '<div class="mi-top">' +
        '<div class="mi-name"><h4>' + esc(it.name[lang]) + "</h4>" +
          '<span class="mi-alt" lang="' + (lang === "ar" ? "en" : "ar") + '" dir="' + (lang === "ar" ? "ltr" : "rtl") + '">' + esc(other) + "</span>" +
          (s ? '<p class="mi-sides">' + esc(s) + "</p>" : "") +
        "</div>" +
        '<span class="price">' + money(it.price) + "</span>" +
      "</div>" +
      '<div class="mi-actions">' +
        '<div class="stepper" role="group" aria-label="' + t("qty") + '">' +
          '<button type="button" data-step="-1" aria-label="−">−</button>' +
          '<output aria-live="polite">' + q + "</output>" +
          '<button type="button" data-step="1" aria-label="+">+</button>' +
        "</div>" +
        '<button type="button" class="btn-add" data-add>' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' + t("add") +
        "</button>" +
      "</div>" +
    "</article>";
  }

  /* ---------------- Cart ---------------- */
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem("abraj-cart") || "{}") || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (id) { if (!ITEMS[id] || !(cart[id] > 0)) delete cart[id]; });

  function save() { try { localStorage.setItem("abraj-cart", JSON.stringify(cart)); } catch (e) {} }
  function cartCount() { return Object.keys(cart).reduce(function (s, id) { return s + cart[id]; }, 0); }
  function cartTotal() { return Object.keys(cart).reduce(function (s, id) { return s + cart[id] * ITEMS[id].price; }, 0); }

  function addToCart(id, n) {
    cart[id] = Math.min(99, (cart[id] || 0) + n);
    if (cart[id] <= 0) delete cart[id];
    save(); renderCart();
  }

  function renderCart() {
    var ids = Object.keys(cart);
    var count = cartCount();
    var total = cartTotal();
    $("#cartCount").textContent = count;
    $("#cartCount").classList.toggle("has", count > 0);
    $("#cartHeadCount").textContent = count ? "(" + count + ")" : "";
    $("#cartEmpty").hidden = ids.length > 0;
    $("#orderForm").hidden = ids.length === 0;
    $("#cartFoot").hidden = ids.length === 0;
    $("#sumCount").textContent = count;
    $("#sumTotal").textContent = money(total);
    $("#cartBarCount").textContent = count;
    $("#cartBarTotal").textContent = money(total);
    $("#cartBar").hidden = count === 0;
    $("#checkoutBtn").hidden = !CFG.whatsapp;
    $("#waMissing").hidden = !!CFG.whatsapp;

    $("#cartList").innerHTML = ids.map(function (id) {
      var it = ITEMS[id];
      return '<li class="cart-item" data-id="' + id + '">' +
        '<div class="ci-info"><strong>' + esc(it.name[lang]) + "</strong>" +
          (it.sides ? "<small>" + esc(sidesText(it.sides)) + "</small>" : "") +
          '<span class="ci-unit">' + money(it.price) + "</span></div>" +
        '<div class="ci-side">' +
          '<div class="stepper sm"><button type="button" data-cstep="-1" aria-label="−">−</button><output>' + cart[id] + '</output><button type="button" data-cstep="1" aria-label="+">+</button></div>' +
          '<span class="ci-total">' + money(it.price * cart[id]) + "</span>" +
          '<button type="button" class="ci-remove" data-remove aria-label="' + t("remove") + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"/></svg></button>' +
        "</div></li>";
    }).join("");
  }

  /* ---------------- Drawer ---------------- */
  var lastFocus;
  function openCart() {
    lastFocus = document.activeElement;
    $("#overlay").hidden = false;
    var d = $("#cartDrawer");
    d.classList.add("open"); d.setAttribute("aria-hidden", "false");
    $("#cartBtn").setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
    setTimeout(function () { $("#cartClose").focus(); }, 50);
  }
  function closeCart() {
    var d = $("#cartDrawer");
    d.classList.remove("open"); d.setAttribute("aria-hidden", "true");
    $("#overlay").hidden = true;
    $("#cartBtn").setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------------- Checkout ---------------- */
  function checkout() {
    var name = $("#custName");
    var typeEl = $('input[name="type"]:checked');
    var type = NEEDS.delivery && typeEl ? typeEl.value : "pickup";
    var addr = $("#custAddress");
    var ok = true;
    name.closest("label").classList.toggle("invalid", !name.value.trim());
    if (!name.value.trim()) ok = false;
    var needAddr = type === "delivery" && !addr.value.trim();
    addr.closest("label").classList.toggle("invalid", needAddr);
    if (needAddr) ok = false;
    if (!ok) { ($(".invalid input, .invalid textarea") || name).focus(); return; }

    var lines = [t("waHello"), ""];
    Object.keys(cart).forEach(function (id) {
      var it = ITEMS[id];
      lines.push("• " + cart[id] + " × " + it.name[lang] + (it.sides ? " (" + sidesText(it.sides) + ")" : "") + " — " + money(it.price * cart[id]));
    });
    lines.push("", t("waTotal") + ": " + money(cartTotal()), "");
    lines.push(t("waName") + ": " + name.value.trim());
    if (NEEDS.delivery) lines.push(t("waType") + ": " + t(type));
    if (type === "delivery") lines.push(t("waAddress") + ": " + addr.value.trim());
    var notes = $("#custNotes").value.trim();
    if (notes) lines.push(t("waNotes") + ": " + notes);

    window.open(waUrl(lines.join("\n")), "_blank", "noopener");
  }

  /* ---------------- Structured data / SEO ---------------- */
  function structuredData() {
    var base = (CFG.siteUrl || "").replace(/\/$/, "");
    var ld = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "مطعم أبراج العبدلي",
      alternateName: "Abraj Al Abdali Restaurant",
      servesCuisine: ["Arabic", "Jordanian"],
      priceRange: "JD 1–35",
      currenciesAccepted: "JOD",
      acceptsReservations: false,
      image: base ? base + "/assets/logo.jpg" : "assets/logo.jpg",
      hasMenu: {
        "@type": "Menu",
        hasMenuSection: MENU.map(function (c) {
          return {
            "@type": "MenuSection", name: c.name.ar,
            hasMenuItem: c.items.map(function (it) {
              return { "@type": "MenuItem", name: it.name.ar, description: it.name.en,
                offers: { "@type": "Offer", price: it.price.toFixed(2), priceCurrency: "JOD" } };
            })
          };
        })
      }
    };
    if (base) ld.url = base + "/";
    if (CFG.phoneIntl) ld.telephone = CFG.phoneIntl;
    if (hasAddr()) ld.address = { "@type": "PostalAddress", streetAddress: CFG.address.ar || CFG.address.en, addressCountry: "JO" };
    if (CFG.mapsUrl) ld.hasMap = CFG.mapsUrl;
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);

    if (base) {
      var og = document.querySelector('meta[property="og:image"]');
      if (og) og.content = base + "/assets/logo.jpg";
      var u = document.createElement("meta");
      u.setAttribute("property", "og:url"); u.content = base + "/";
      document.head.appendChild(u);
      if (!document.querySelector('link[rel="canonical"]')) {
        var l = document.createElement("link"); l.rel = "canonical"; l.href = base + "/";
        document.head.appendChild(l);
      }
    }
  }

  /* ---------------- Events ---------------- */
  function bind() {
    $("#langBtn").addEventListener("click", function () {
      lang = lang === "ar" ? "en" : "ar";
      try { localStorage.setItem("abraj-lang", lang); } catch (e) {}
      applyLang();
    });

    var nav = $("#mainNav"), tog = $("#menuToggle");
    tog.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      tog.setAttribute("aria-expanded", String(open));
      tog.classList.toggle("open", open);
    });
    $$("a", nav).forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); tog.classList.remove("open"); tog.setAttribute("aria-expanded", "false"); });
    });

    $("#catChips").addEventListener("click", function (e) {
      var b = e.target.closest("[data-cat]");
      if (!b) return;
      activeCat = b.getAttribute("data-cat");
      renderMenu();
    });
    $("#menuSearch").addEventListener("input", renderMenu);

    $("#menuCategories").addEventListener("click", function (e) {
      var card = e.target.closest(".menu-item");
      if (!card) return;
      var id = card.getAttribute("data-id");
      var step = e.target.closest("[data-step]");
      if (step) {
        qtyDraft[id] = Math.max(1, Math.min(99, (qtyDraft[id] || 1) + Number(step.getAttribute("data-step"))));
        $("output", card).textContent = qtyDraft[id];
        return;
      }
      if (e.target.closest("[data-add]")) {
        addToCart(id, qtyDraft[id] || 1);
        qtyDraft[id] = 1;
        $("output", card).textContent = 1;
        var cb = $("#cartBtn");
        cb.classList.remove("bump"); void cb.offsetWidth; cb.classList.add("bump");
        toast(t("added") + " ✓");
      }
    });

    $("#cartList").addEventListener("click", function (e) {
      var li = e.target.closest(".cart-item");
      if (!li) return;
      var id = li.getAttribute("data-id");
      var s = e.target.closest("[data-cstep]");
      if (s) addToCart(id, Number(s.getAttribute("data-cstep")));
      if (e.target.closest("[data-remove]")) { delete cart[id]; save(); renderCart(); }
    });

    $("#cartBtn").addEventListener("click", openCart);
    $("#cartBar").addEventListener("click", openCart);
    $("#cartClose").addEventListener("click", closeCart);
    $("#overlay").addEventListener("click", closeCart);
    $$("[data-close-cart]").forEach(function (a) { a.addEventListener("click", closeCart); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && $("#cartDrawer").classList.contains("open")) closeCart();
    });

    $$('input[name="type"]').forEach(function (r) {
      r.addEventListener("change", function () {
        $(".address-field").hidden = !($('input[name="type"]:checked').value === "delivery");
      });
    });
    $$("#orderForm input, #orderForm textarea").forEach(function (el) {
      el.addEventListener("input", function () { el.closest("label").classList.remove("invalid"); });
    });
    $("#orderForm").addEventListener("submit", function (e) { e.preventDefault(); checkout(); });
    $("#checkoutBtn").addEventListener("click", checkout);
    $("#clearCart").addEventListener("click", function () { cart = {}; save(); renderCart(); toast(t("cleared")); });

    var header = $(".site-header");
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 10); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- Init ---------------- */
  $("#year").textContent = new Date().getFullYear();
  applyNeeds();
  bind();
  applyLang();
  structuredData();
})();
