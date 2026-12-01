/* =========================================================
   SpeakEasyTisha – Homepage
   home.js  (loaded after bundle.min.js and owl.carousel.min.js)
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

  /* ---------- Owl: Themes carousel ---------- */
  (function () {
    if (!window.jQuery || !jQuery.fn || !jQuery.fn.owlCarousel) {
      console.warn("Owl Carousel: missing jQuery or owlCarousel plugin.");
      return;
    }
    var $carousel = jQuery(".themes-carousel");
    if (!$carousel.length || $carousel.hasClass("owl-loaded")) return;

    var chevron = function (dir) {
      return '<svg class="ico" aria-hidden="true"><use href="#i-chevron-' + dir + '"/></svg>';
    };

    $carousel.owlCarousel({
      loop: true,
      margin: 24,
      nav: true,
      dots: true,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      smartSpeed: 500,
      navText: [chevron("left"), chevron("right")],
      responsive: {
        0: { items: 1 },
        650: { items: 2 },
        980: { items: 3 },
        1250: { items: 4 }
      }
    });

    $carousel.find(".owl-prev").attr("aria-label", "Thèmes précédents");
    $carousel.find(".owl-next").attr("aria-label", "Thèmes suivants");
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
