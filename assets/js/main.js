(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");

  // Header: solid background after scrolling
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("menu-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Current year in footer
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Open / closed status (Pon–Pet 09–17, Europe/Zagreb)
  var status = document.querySelectorAll("[data-open-status]");
  if (status.length) {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Zagreb", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(new Date());
      var get = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
      var day = get("weekday");
      var mins = parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10);
      var workday = ["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(day) !== -1;
      var open = workday && mins >= 9 * 60 && mins < 17 * 60;
      status.forEach(function (el) {
        var dot = el.querySelector(".dot");
        var label = el.querySelector("[data-open-label]");
        if (dot) dot.classList.toggle("is-open", open);
        if (label) label.textContent = open ? "Sada otvoreno · do 17h" : "Trenutno zatvoreno · Pon–Pet 9–17h";
      });
    } catch (e) { /* ignore */ }
  }

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if (/[?&]static\b/.test(location.search)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  } else if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Map: load Google Maps only after the visitor asks (privacy + speed)
  document.querySelectorAll("[data-map-load]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".map-card");
      var iframe = document.createElement("iframe");
      iframe.src = card.getAttribute("data-map-src");
      iframe.title = "Karta: Auto servis ANEL, Mandićeva 76a, Split";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.allowFullscreen = true;
      card.appendChild(iframe);
      var ph = card.querySelector(".map-placeholder");
      if (ph) ph.remove();
    });
  });

  // Contact form → opens the visitor's e-mail app with a prefilled message
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var subject = "Upit s weba: " + (f.get("usluga") || "Servis vozila");
      var body = [
        "Ime: " + (f.get("ime") || ""),
        "Telefon: " + (f.get("telefon") || ""),
        "Vozilo: " + (f.get("vozilo") || ""),
        "Usluga: " + (f.get("usluga") || ""),
        "",
        f.get("poruka") || ""
      ].join("\n");
      window.location.href = "mailto:info@anelservis.hr?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }
})();
