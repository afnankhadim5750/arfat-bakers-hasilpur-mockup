if ("scrollRestoration" in history) { history.scrollRestoration = "manual"; }
window.addEventListener("load", function () {
  if (!window.location.hash) { window.scrollTo(0, 0); }
});

// Mobile menu — instant toggle, hidden by default at all widths
(function () {
  var btn = document.querySelector("[data-menu-toggle]");
  var menu = document.querySelector("[data-mobile-menu]");
  if (!btn || !menu) return;
  btn.addEventListener("click", function () {
    var open = menu.hidden;
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    });
  });
})();

// Scroll-spy for header + rail nav
(function () {
  var links = document.querySelectorAll(".main-nav a, .rail-nav a");
  var ids = ["mithai", "oven", "cake-case", "wholesale", "pledge", "gallery", "visit"];
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  ids.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) obs.observe(el);
  });
})();

// Reveal on scroll
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var els = document.querySelectorAll(".sec > .kicker, .sec > h2, .why article, .checklist li, .steps article, .g-item");
  els.forEach(function (el) { el.classList.add("reveal"); });
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  els.forEach(function (el) { obs.observe(el); });
})();

// Lightbox
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll(".g-item"));
  var box = document.getElementById("lightbox");
  if (!items.length || !box) return;
  var img = document.getElementById("lb-img");
  var cap = document.getElementById("lb-cap");
  var closeBtn = box.querySelector(".lb-close");
  var lastFocus = null;
  function close() {
    box.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  items.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var thumb = btn.querySelector("img");
      img.src = thumb.src.replace("-800.webp", "-1600.webp");
      img.alt = thumb.alt;
      cap.textContent = thumb.alt;
      lastFocus = btn;
      box.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    });
  });
  closeBtn.addEventListener("click", close);
  box.addEventListener("click", function (e) { if (e.target === box) close(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !box.hidden) close();
  });
})();

// Order note builder
(function () {
  var form = document.getElementById("order-form");
  var out = document.getElementById("order-output");
  if (!form || !out) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var lines = ["Assalam-o-Alaikum Arfat Bakers, I would like to order:"];
    if (d.get("name")) lines.push("Name: " + d.get("name"));
    lines.push("Item: " + d.get("item"));
    if (d.get("qty")) lines.push("Quantity / details: " + d.get("qty"));
    if (d.get("when")) lines.push("Pickup: " + d.get("when"));
    lines.push("Please confirm availability. Shukriya!");
    out.textContent = lines.join("\n");
    if (navigator.clipboard) {
      navigator.clipboard.writeText(out.textContent).then(function () {
        out.textContent += "\n\n(Copied — now call +92 318 2441490 to confirm.)";
      }).catch(function () {});
    }
  });
})();
