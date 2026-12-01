/* =========================================================
   SpeakEasyTisha – Homepage
   home.js  (no jQuery or plugin needed)
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Header: solid background once you scroll ---------- */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu (simple list, no dropdowns) ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("navMenu");

  function setMenu(open) {
    if (!toggle || !menu) return;
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    document.body.classList.toggle("nav-open", open);
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(!menu.classList.contains("is-open"));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) setMenu(false);
    });
  }

  /* ---------- Highlight the current section in the menu ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-menu a[href^="#"]'));
  if ("IntersectionObserver" in window && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = "#" + entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (a) {
      var target = document.querySelector(a.getAttribute("href"));
      if (target) spy.observe(target);
    });
  }

  /* ---------- Themes carousel (no plugin needed) ---------- */
  (function () {
    var root = document.querySelector(".themes-carousel");
    if (!root) return;

    var items = Array.prototype.slice.call(root.children);
    var track = document.createElement("div");
    track.className = "themes-track";
    items.forEach(function (it) { track.appendChild(it); });
    root.appendChild(track);
    root.classList.add("is-slider");

    var icon = function (dir) {
      return '<svg class="ico" aria-hidden="true"><use href="#i-chevron-' + dir + '"/></svg>';
    };
    var nav = document.createElement("div");
    nav.className = "themes-nav";
    nav.innerHTML =
      '<button type="button" class="themes-btn prev" aria-label="Thèmes précédents">' + icon("left") + "</button>" +
      '<button type="button" class="themes-btn next" aria-label="Thèmes suivants">' + icon("right") + "</button>";
    var dots = document.createElement("div");
    dots.className = "themes-dots";
    dots.setAttribute("aria-hidden", "true");
    root.appendChild(nav);
    root.appendChild(dots);

    function step() {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return items[0].getBoundingClientRect().width + gap;
    }
    function perView() { return Math.max(1, Math.floor((track.clientWidth + 1) / step())); }
    function pages() { return Math.max(1, items.length - perView() + 1); }
    function index() { return Math.round(track.scrollLeft / step()); }
    function goTo(i) {
      var n = pages();
      if (i >= n) i = 0;
      if (i < 0) i = n - 1;
      track.scrollTo({ left: i * step(), behavior: "smooth" });
    }

    function buildDots() {
      dots.innerHTML = "";
      for (var i = 0; i < pages(); i++) {
        var d = document.createElement("button");
        d.type = "button";
        d.tabIndex = -1;
        (function (k) { d.addEventListener("click", function () { goTo(k); }); })(i);
        dots.appendChild(d);
      }
      paint();
    }
    function paint() {
      var cur = Math.min(index(), dots.children.length - 1);
      Array.prototype.forEach.call(dots.children, function (d, i) {
        d.classList.toggle("is-active", i === cur);
      });
      nav.style.display = dots.style.display = pages() > 1 ? "" : "none";
    }

    nav.querySelector(".prev").addEventListener("click", function () { goTo(index() - 1); });
    nav.querySelector(".next").addEventListener("click", function () { goTo(index() + 1); });

    var raf = false;
    track.addEventListener("scroll", function () {
      if (raf) return;
      raf = true;
      requestAnimationFrame(function () { paint(); raf = false; });
    }, { passive: true });

    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(buildDots, 150);
    });

    // Gentle autoplay (5 s), paused on hover/touch/focus, off if reduced motion
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var timer = null, paused = false;
    function play() {
      if (reduce) return;
      clearInterval(timer);
      timer = setInterval(function () { if (!paused && !document.hidden) goTo(index() + 1); }, 5000);
    }
    ["mouseenter", "focusin", "touchstart"].forEach(function (ev) {
      root.addEventListener(ev, function () { paused = true; }, { passive: true });
    });
    ["mouseleave", "focusout"].forEach(function (ev) {
      root.addEventListener(ev, function () { paused = false; });
    });

    buildDots();
    play();
  })();

  /* ---------- Contact form → opens the mail app ---------- */
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var fields = form.querySelectorAll("input, textarea");
      var firstInvalid = null;
      fields.forEach(function (f) {
        var ok = f.checkValidity();
        f.classList.toggle("is-invalid", !ok);
        if (!ok && !firstInvalid) firstInvalid = f;
      });
      if (firstInvalid) {
        if (note) {
          note.textContent = "Merci de remplir tous les champs avec une adresse e-mail valide.";
          note.classList.add("is-error");
        }
        firstInvalid.focus();
        return;
      }

      var data = new FormData(form);
      var get = function (k) { return (data.get(k) || "").toString().trim(); };
      var subject = encodeURIComponent("[SpeakEasyTisha] " + get("subject"));
      var body = encodeURIComponent(
        "Nom : " + get("name") + "\n" +
        "E-mail : " + get("email") + "\n\n" +
        get("message")
      );

      if (note) {
        note.textContent = "Votre messagerie s’ouvre avec le message prêt à partir. Merci !";
        note.classList.remove("is-error");
      }
      window.location.href = "mailto:speakeasytisha@gmail.com?subject=" + subject + "&body=" + body;
    });

    form.addEventListener("input", function (e) {
      if (e.target.classList.contains("is-invalid") && e.target.checkValidity()) {
        e.target.classList.remove("is-invalid");
      }
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
