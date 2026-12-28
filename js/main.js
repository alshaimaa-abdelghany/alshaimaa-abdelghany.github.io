/* Data & AI Engineer portfolio · menu, active nav, fade-in, count-up stats, lightbox.
   Plain JavaScript, no libraries. Works when index.html is opened directly from disk. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile menu ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (header && toggle) {
    var setOpen = function (open) {
      header.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("nav-open"));
    });
    header.querySelectorAll(".nav-list a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("nav-open")) { setOpen(false); toggle.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (header.classList.contains("nav-open") && !header.contains(e.target)) setOpen(false);
    });
  }

  /* ---------- Highlight the nav link of the section in view (home page) ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a[href^="#"]'));
  if (navLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && byId[entry.target.id]) {
          navLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
          byId[entry.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- Fade-in on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { revealer.observe(el); });
  }

  /* ---------- Count-up stats ---------- */
  function formatNum(n, decimals) {
    return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  }
  function render(el, value) {
    var d = parseInt(el.getAttribute("data-decimals") || "0", 10);
    el.textContent = (el.getAttribute("data-prefix") || "") + formatNum(value, d) + (el.getAttribute("data-suffix") || "");
  }
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-target"));
    if (isNaN(target)) return;
    var duration = 1600, start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      render(el, target * eased);
      if (p < 1) requestAnimationFrame(step); else render(el, target);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll("[data-target]");
  if (counters.length && !reduceMotion && "IntersectionObserver" in window) {
    var counterObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { countUp(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { render(el, 0); counterObs.observe(el); });
  }

  /* ---------- Lightbox ---------- */
  var triggers = Array.prototype.slice.call(document.querySelectorAll("a.zoom"));
  if (!triggers.length) return;

  var icon = function (d) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  };
  var box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Image viewer");
  box.innerHTML =
    '<button class="lb-btn lb-close" type="button" aria-label="Close image viewer">' + icon('<path d="M6 6l12 12M18 6L6 18"/>') + "</button>" +
    '<button class="lb-btn lb-prev" type="button" aria-label="Previous image">' + icon('<path d="M15 5l-7 7 7 7"/>') + "</button>" +
    '<figure><img alt=""><figcaption></figcaption><a class="lb-original" href="#" target="_blank" rel="noopener" aria-label="Open this image at full resolution in a new tab">View at full resolution ↗</a></figure>' +
    '<button class="lb-btn lb-next" type="button" aria-label="Next image">' + icon('<path d="M9 5l7 7-7 7"/>') + "</button>";
  document.body.appendChild(box);

  var lbImg = box.querySelector("img");
  var lbCap = box.querySelector("figcaption");
  var lbOriginal = box.querySelector(".lb-original");
  var btnClose = box.querySelector(".lb-close");
  var btnPrev = box.querySelector(".lb-prev");
  var btnNext = box.querySelector(".lb-next");
  var group = [], index = 0, lastFocus = null;

  function groupFor(link) {
    var container = link.closest("[data-gallery]");
    return container ? Array.prototype.slice.call(container.querySelectorAll("a.zoom")) : triggers;
  }
  function show(i) {
    index = (i + group.length) % group.length;
    var link = group[index];
    var thumb = link.querySelector("img");
    lbImg.src = link.getAttribute("href");
    lbOriginal.href = link.getAttribute("href");
    lbImg.alt = thumb ? thumb.alt : "";
    var caption = link.getAttribute("data-caption") || (thumb ? thumb.alt : "");
    box.setAttribute("aria-label", "Image viewer: " + caption);
    lbCap.innerHTML = (group.length > 1 ? '<span class="lb-count">' + (index + 1) + " / " + group.length + "</span>" : "");
    lbCap.appendChild(document.createTextNode(" " + caption));
  }
  function open(link) {
    group = groupFor(link);
    lastFocus = link;
    box.classList.toggle("single", group.length < 2);
    show(group.indexOf(link));
    box.classList.add("open");
    document.body.classList.add("lb-lock");
    btnClose.focus();
  }
  function close() {
    box.classList.remove("open");
    document.body.classList.remove("lb-lock");
    lbImg.removeAttribute("src");
    if (lastFocus) lastFocus.focus();
  }

  triggers.forEach(function (link) {
    link.addEventListener("click", function (e) { e.preventDefault(); open(link); });
  });
  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", function () { show(index - 1); });
  btnNext.addEventListener("click", function () { show(index + 1); });
  box.addEventListener("click", function (e) { if (e.target === box || e.target.tagName === "FIGURE") close(); });

  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft" && group.length > 1) show(index - 1);
    else if (e.key === "ArrowRight" && group.length > 1) show(index + 1);
    else if (e.key === "Tab") {
      var f = Array.prototype.filter.call(box.querySelectorAll("button, a[href]"), function (b) { return b.offsetParent !== null; });
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Swipe on touch screens */
  var touchX = null;
  box.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (e) {
    if (touchX === null || group.length < 2) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(dx < 0 ? index + 1 : index - 1);
    touchX = null;
  });
})();
