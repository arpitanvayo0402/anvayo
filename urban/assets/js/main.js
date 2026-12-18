/* ==========================================================================
   Urban Land Bank — main.js
   Shared layout (header, footer, login modal), navigation behaviour,
   scroll reveal, carousels, back-to-top, newsletter and utilities.
   Every page loads: bootstrap.bundle → main.js → properties.js → forms.js
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     Company details — exactly as published on urbanlandbank.com
     ------------------------------------------------------------------ */
  const COMPANY = {
    name: "Urban Land Bank",
    legalName: "Varniraj 100Tech Infra Pvt. Ltd.",
    address: "67, Neelam Park, Nr. Subhash Chowk, Gurukul road, Memnagar, Ahmedabad-380052, Gujarat, India.",
    email: "cmd@urbanlandbank.com",
    phones: [
      { display: "079-40097403", tel: "+917940097403" },
      { display: "(+91) 9374637937", tel: "+919374637937" },
      { display: "(+91) 9374670684", tel: "+919374670684" }
    ],
    facebook: "https://www.facebook.com/urbanlandbank",
    // Map shown on the original Contact page
    contactMapQuery: " Iscon Emporio, Near Jodhpur Cross Roads"
  };
  window.ULB_COMPANY = COMPANY;

  /* ------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const fmt = (n, d = 0) => Number(n).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  window.ULB = { $, $$, fmt, esc };

  /* ------------------------------------------------------------------
     Header — original navigation
     ------------------------------------------------------------------ */
  const NAV = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "about", label: "About", href: "about.html" },
    { id: "buy", label: "Buy", href: "buy.html" },
    { id: "sell", label: "Sale", href: "sell.html" },
    { id: "agents", label: "Agents", href: "agents.html" },
    { id: "news", label: "What's New", href: "news.html" },
    { id: "contact", label: "Contact", href: "contact.html" }
  ];

  const brand = () => `<span class="brand-logo"><img src="assets/images/logo.png" alt="" width="40" height="37"></span><span class="brand-name">Urban Land Bank</span>`;

  function renderHeader() {
    const mount = $("#site-header");
    if (!mount) return;
    const page = document.body.dataset.page || "";
    const transparent = document.body.dataset.nav === "transparent";
    const items = NAV.map((item) => {
      const active = item.id === page || (page === "property" && item.id === "buy") || (page === "blog" && item.id === "news");
      return `<li class="nav-item"><a class="nav-link ${active ? "active" : ""}" href="${item.href}" ${active ? 'aria-current="page"' : ""}>${item.label}</a></li>`;
    }).join("");

    mount.outerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <nav class="navbar navbar-expand-lg fixed-top ulb-nav ${transparent ? "is-transparent" : ""}" aria-label="Main navigation">
      <div class="container">
        <a class="navbar-brand brand" href="index.html" aria-label="Urban Land Bank — Home">${brand()}</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="toggler-bars"><span></span><span></span><span></span></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav ms-auto">${items}</ul>
          <div class="nav-actions d-flex align-items-center">
            <button class="btn btn-gold btn-sm" type="button" data-bs-toggle="modal" data-bs-target="#loginModal"><i class="bi bi-person-circle"></i>Login</button>
          </div>
        </div>
      </div>
    </nav>`;
  }

  /* ------------------------------------------------------------------
     Footer — original sections: Information, Newsletter, Follow us, Contact us
     ------------------------------------------------------------------ */
  function renderFooter() {
    const mount = $("#site-footer");
    if (!mount) return;
    mount.outerHTML = `
    <footer class="ulb-footer">
      <div class="container">
        <div class="row g-5">
          <div class="col-lg-3 col-md-6">
            <a class="brand mb-4" href="index.html" aria-label="Urban Land Bank — Home">${brand()}</a>
            <h5 class="mt-4">Follow us</h5>
            <div class="social">
              <a href="${COMPANY.facebook}" target="_blank" rel="noopener" aria-label="Urban Land Bank on Facebook"><i class="bi bi-facebook"></i></a>
            </div>
          </div>
          <div class="col-lg-2 col-md-6">
            <h5>Information</h5>
            <ul class="footer-links">
              <li><a href="about.html">About</a></li>
              <li><a href="agents.html">Agents</a></li>
              <li><a href="faq.html">Faqs</a></li>
              <li><a href="contact.html">Contact</a></li>
              <li><a href="terms.html">Terms &amp; Condition</a></li>
              <li><a href="privacy.html">Privacy Policy</a></li>
            </ul>
          </div>
          <div class="col-lg-3 col-md-6">
            <h5>Newsletter</h5>
            <p class="small">Get notified about the latest properties in our marketplace.</p>
            <form class="newsletter js-newsletter" novalidate>
              <label class="visually-hidden" for="nl-email">Enter Your email address</label>
              <input id="nl-email" type="email" class="form-control" placeholder="Enter Your email address" autocomplete="email" required>
              <button type="submit" class="btn btn-gold btn-sm mt-3">Notify Me!</button>
              <div class="newsletter-msg" aria-live="polite"></div>
            </form>
          </div>
          <div class="col-lg-4 col-md-6">
            <h5>Contact us</h5>
            <ul class="footer-contact">
              <li><i class="bi bi-building"></i><span>${COMPANY.legalName}</span></li>
              <li><i class="bi bi-geo-alt"></i><span>${COMPANY.address}</span></li>
              <li><i class="bi bi-envelope"></i><a href="mailto:${COMPANY.email}">${COMPANY.email}</a></li>
              <li><i class="bi bi-telephone"></i><span>${COMPANY.phones.map((p) => `<a href="tel:${p.tel}">${p.display}</a>`).join("<br>")}</span></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">Copyright 2013. All rights reserved.</div>
      </div>
    </footer>
    <button class="back-to-top" type="button" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
  }

  /* ------------------------------------------------------------------
     Login modal — original fields and text
     ------------------------------------------------------------------ */
  function renderLoginModal() {
    if ($("#loginModal")) return;
    document.body.insertAdjacentHTML("beforeend", `
    <div class="modal fade" id="loginModal" tabindex="-1" aria-labelledby="loginTitle" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 rounded-ulb">
          <div class="modal-header border-0 px-4 pt-4 pb-0">
            <h2 class="modal-title h3" id="loginTitle">Login</h2>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body px-4 pb-4">
            <form class="form-ulb js-form" data-form-title="Sign in" data-form-kind="auth">
              <div class="mb-3">
                <label class="form-label" for="lgEmail">Email address</label>
                <input class="form-control" id="lgEmail" name="email" type="email" placeholder="Enter email" autocomplete="email" required>
              </div>
              <div class="mb-3">
                <label class="form-label" for="lgPass">Password</label>
                <div class="pw-wrap">
                  <input class="form-control" id="lgPass" name="password" type="password" placeholder="Password" autocomplete="current-password" required>
                  <button class="pw-toggle" type="button" aria-label="Show password"><i class="bi bi-eye"></i></button>
                </div>
              </div>
              <div class="form-check mb-4">
                <input class="form-check-input" type="checkbox" id="lgRemember">
                <label class="form-check-label small" for="lgRemember">Remember me</label>
              </div>
              <button class="btn btn-green w-100" type="submit">Sign in</button>
            </form>
            <div class="signup-box mt-4">
              <h3 class="h5 mb-1">New User Sign Up</h3>
              <p class="small mb-3">Join today and get updated with all the properties deal happening around.</p>
              <a href="register.html" class="btn btn-outline-green btn-sm">Join Now <i class="bi bi-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </div>
    </div>`);
  }

  /* ------------------------------------------------------------------
     Navbar behaviour
     ------------------------------------------------------------------ */
  function initNav() {
    const nav = $(".ulb-nav");
    if (!nav) return;
    const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const collapse = $("#mainNav");
    if (collapse) {
      collapse.addEventListener("show.bs.collapse", () => nav.classList.add("is-open"));
      collapse.addEventListener("hidden.bs.collapse", () => nav.classList.remove("is-open"));
    }
  }

  /* ------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------ */
  function initReveal() {
    const els = $$("[data-reveal]");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------
     Rail carousel — [data-rail-wrap] containing [data-rail], prev/next
     ------------------------------------------------------------------ */
  function initRails() {
    $$("[data-rail-wrap]").forEach((wrap) => {
      const rail = $("[data-rail]", wrap);
      const prev = $("[data-rail-prev]", wrap);
      const next = $("[data-rail-next]", wrap);
      const bar = $(".rail-progress span", wrap);
      if (!rail) return;
      const step = () => { const c = rail.firstElementChild; return c ? c.getBoundingClientRect().width + 24 : rail.clientWidth; };
      const update = () => {
        const max = rail.scrollWidth - rail.clientWidth;
        if (prev) prev.disabled = rail.scrollLeft <= 4;
        if (next) next.disabled = rail.scrollLeft >= max - 4;
        if (bar) {
          bar.style.width = `${Math.max((rail.clientWidth / rail.scrollWidth) * 100, 8)}%`;
          bar.style.marginLeft = `${max > 0 ? (rail.scrollLeft / rail.scrollWidth) * 100 : 0}%`;
        }
      };
      prev && prev.addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
      next && next.addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));
      rail.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      rail.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); rail.scrollBy({ left: step(), behavior: "smooth" }); }
        if (e.key === "ArrowLeft") { e.preventDefault(); rail.scrollBy({ left: -step(), behavior: "smooth" }); }
      });
      update();
    });
  }

  /* ------------------------------------------------------------------
     Back to top
     ------------------------------------------------------------------ */
  function initBackToTop() {
    const btn = $(".back-to-top");
    if (!btn) return;
    const onScroll = () => btn.classList.toggle("is-visible", window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ------------------------------------------------------------------
     Smooth scroll for same-page anchors
     ------------------------------------------------------------------ */
  function initSmoothAnchors() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.matches("[data-bs-toggle]") || a.classList.contains("skip-link")) return;
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", id);
    });
  }

  /* ------------------------------------------------------------------
     Newsletter "Notify Me!" — front-end validation only (no list connected)
     ------------------------------------------------------------------ */
  function initNewsletter() {
    $$(".js-newsletter").forEach((form) => {
      const input = $("input", form);
      const msg = $(".newsletter-msg", form);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const value = input.value.trim();
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
        input.classList.toggle("is-invalid", !ok);
        msg.classList.remove("is-error", "is-ok");
        if (!ok) {
          msg.textContent = value ? "Please enter a valid email address." : "Please enter your email address.";
          msg.classList.add("is-error");
          input.focus();
          return;
        }
        // Backend hook: replace with a POST to the newsletter service.
        window.dispatchEvent(new CustomEvent("ulb:newsletter", { detail: { email: value } }));
        msg.innerHTML = `Online sign-up isn't connected yet. Please email <a href="mailto:${COMPANY.email}?subject=Notify%20Me" style="color:inherit;text-decoration:underline">${COMPANY.email}</a>.`;
        msg.classList.add("is-ok");
      });
      input.addEventListener("input", () => { input.classList.remove("is-invalid"); msg.textContent = ""; });
    });
  }

  /* ------------------------------------------------------------------
     Company placeholders on pages
     ------------------------------------------------------------------ */
  function fillCompany() {
    $$("[data-company='address']").forEach((el) => (el.textContent = COMPANY.address));
    $$("[data-company='legal']").forEach((el) => (el.textContent = COMPANY.legalName));
    $$("[data-company='phones']").forEach((el) => (el.innerHTML = COMPANY.phones.map((p) => `<a href="tel:${p.tel}">${p.display}</a>`).join("")));
    $$("[data-company='email']").forEach((el) => (el.innerHTML = `<a href="mailto:${COMPANY.email}">${COMPANY.email}</a>`));
    $$("[data-company='map']").forEach((el) => {
      el.innerHTML = `<iframe title="Urban Land Bank location map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(COMPANY.contactMapQuery)}&t=k&z=9&ie=UTF8&iwloc=&output=embed"></iframe>`;
    });
  }

  /* Boot — header/footer/modal render synchronously so later scripts can use them */
  renderHeader();
  renderFooter();
  renderLoginModal();
  fillCompany();

  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initReveal();
    initRails();
    initBackToTop();
    initSmoothAnchors();
    initNewsletter();
  });
})();
