/* ==========================================================================
   Urban Land Bank — forms.js
   Client-side validation for every <form class="js-form">.

   BACKEND INTEGRATION
   No server is connected. On a valid submit this script:
     1. builds a plain object of the form's fields,
     2. dispatches `ulb:form-submit` on window ({ detail: { form, title, data } }),
     3. tells the visitor honestly that online submission is not live yet and
        offers to send the same details by email (mailto) or phone.
   To connect a backend, set data-endpoint="https://…" on the form — it will
   then POST JSON to that URL and show a real success/error state instead.
   ========================================================================== */
(function () {
  "use strict";
  const { $, $$, esc } = window.ULB;
  const COMPANY = window.ULB_COMPANY;

  const PATTERNS = {
    phone: { re: /^(?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/, msg: "Enter a valid 10-digit Indian mobile number." },
    email: { re: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, msg: "Enter a valid email address, e.g. name@example.com." },
    name: { re: /^[A-Za-zÀ-ɏऀ-૿ .'-]{2,60}$/, msg: "Please enter your full name (letters only)." },
    area: { re: /^\d+(\.\d+)?$/, msg: "Enter the land area as a number." }
  };

  function labelFor(field) {
    if (field.dataset.label) return field.dataset.label;
    const l = field.id && $(`label[for="${field.id}"]`);
    return l ? l.textContent.replace("*", "").trim().replace(/\s*:$/, "") : field.name;
  }

  function feedbackEl(field) {
    const holder = field.closest(".pw-wrap, .input-group") || field;
    let fb = holder.parentElement.querySelector(":scope > .invalid-feedback");
    if (!fb) {
      fb = document.createElement("div");
      fb.className = "invalid-feedback";
      if (field.type === "checkbox") holder.parentElement.appendChild(fb);
      else holder.insertAdjacentElement("afterend", fb);
    }
    if (!fb.id) fb.id = `${field.id || field.name}-error`;
    return fb;
  }

  function validateField(field) {
    if (field.disabled || field.type === "hidden" || field.type === "submit") return true;
    const v = field.type === "checkbox" ? field.checked : field.value.trim();
    let msg = "";

    if (field.required && !v) {
      msg = field.type === "checkbox" ? (field.dataset.msg || "Please confirm to continue.") : `${labelFor(field)} is required.`;
      if (field.tagName === "SELECT") msg = `Please choose ${labelFor(field).toLowerCase()}.`;
    } else if (v && field.type !== "checkbox") {
      const rule = field.dataset.validate || (field.type === "email" ? "email" : "");
      if (rule && PATTERNS[rule] && !PATTERNS[rule].re.test(v)) msg = PATTERNS[rule].msg;
      if (!msg && field.minLength > 0 && v.length < field.minLength) msg = `Use at least ${field.minLength} characters.`;
      if (!msg && field.dataset.match) {
        const other = $(field.dataset.match);
        if (other && other.value !== field.value) msg = "Passwords do not match.";
      }
    }
    if (!msg && field.type === "file" && field.files.length) {
      const max = Number(field.dataset.maxMb || 10) * 1024 * 1024;
      const big = Array.from(field.files).find((f) => f.size > max);
      if (big) msg = `“${big.name}” is larger than ${field.dataset.maxMb || 10} MB.`;
    }

    const fb = feedbackEl(field);
    fb.textContent = msg;
    field.classList.toggle("is-invalid", !!msg);
    field.classList.toggle("is-valid", !msg && !!v && field.type !== "checkbox" && field.type !== "file");
    if (msg) { field.setAttribute("aria-invalid", "true"); field.setAttribute("aria-describedby", fb.id); }
    else field.removeAttribute("aria-invalid");
    return !msg;
  }

  function collect(form) {
    const data = {};
    $$("input, select, textarea", form).forEach((f) => {
      if (!f.name || f.type === "password" || f.type === "submit") return;
      let val;
      if (f.type === "checkbox") { if (!f.checked) return; val = f.value === "on" ? "Yes" : f.value; }
      else if (f.type === "radio") { if (!f.checked) return; val = f.value; }
      else if (f.type === "file") { if (!f.files.length) return; val = Array.from(f.files).map((x) => x.name).join(", "); }
      else if (f.tagName === "SELECT") { val = f.value ? f.options[f.selectedIndex].text : ""; }
      else val = f.value.trim();
      if (!val) return;
      const key = labelFor(f);
      data[key] = data[key] ? `${data[key]}, ${val}` : val;
    });
    return data;
  }

  function statusEl(form) {
    let s = $(".form-status", form);
    if (!s) {
      s = document.createElement("div");
      s.className = "form-status";
      s.setAttribute("role", "status");
      s.setAttribute("aria-live", "polite");
      form.appendChild(s);
    }
    return s;
  }

  function showStatus(form, html, isError = false) {
    const s = statusEl(form);
    s.classList.toggle("is-error", isError);
    s.innerHTML = html;
    s.classList.add("is-visible");
    s.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function offlineMessage(form, title, data) {
    const kind = form.dataset.formKind;
    if (kind === "auth") {
      showStatus(form, `<i class="bi bi-info-circle"></i><div><strong>Online accounts aren't live yet.</strong>
        <p>Your details look good, but member sign-in hasn't been connected to a server yet, so nothing was saved. Please contact us directly.</p>
        <div class="d-flex flex-wrap gap-2"><a class="btn btn-green btn-sm" href="contact.html">Contact the team</a><a class="btn btn-outline-green btn-sm" href="tel:${COMPANY.phones[0].tel}"><i class="bi bi-telephone"></i>${COMPANY.phones[0].display}</a></div></div>`);
      return;
    }
    const lines = Object.entries(data).map(([k, v]) => `${k}: ${v}`);
    const hasFiles = $$('input[type="file"]', form).some((f) => f.files.length);
    const body = `${lines.join("\n")}\n\n— Sent from the Urban Land Bank website`;
    const mailto = `mailto:${COMPANY.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
    showStatus(form, `<i class="bi bi-envelope-paper"></i><div><strong>Your ${esc(title.toLowerCase())} is ready to send.</strong>
      <p>Online submission isn't connected yet, so nothing has been sent. Use the button below to send these details from your email app${hasFiles ? " — please attach your photos or documents there" : ""}, or call us.</p>
      <div class="d-flex flex-wrap gap-2"><a class="btn btn-green btn-sm" href="${mailto}"><i class="bi bi-send"></i>Send by email</a><a class="btn btn-outline-green btn-sm" href="tel:${COMPANY.phones[0].tel}"><i class="bi bi-telephone"></i>${COMPANY.phones[0].display}</a></div></div>`);
  }

  async function submitToEndpoint(form, title, data) {
    const btn = $('[type="submit"]', form);
    const original = btn ? btn.innerHTML : "";
    if (btn) { btn.disabled = true; btn.innerHTML = `<span class="spinner-border spinner-border-sm" aria-hidden="true"></span> Sending…`; }
    try {
      const res = await fetch(form.dataset.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ form: title, ...data }) });
      if (!res.ok) throw new Error(res.status);
      showStatus(form, `<i class="bi bi-check2-circle"></i><div><strong>Thank you — we've received your ${esc(title.toLowerCase())}.</strong><p>A consultant will get back to you shortly.</p></div>`);
      form.reset();
      $$(".is-valid", form).forEach((f) => f.classList.remove("is-valid"));
    } catch (err) {
      showStatus(form, `<i class="bi bi-exclamation-triangle"></i><div><strong>We couldn't send your message.</strong><p>Please try again, or call <a href="tel:${COMPANY.phones[0].tel}">${COMPANY.phones[0].display}</a>.</p></div>`, true);
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = original; }
    }
  }

  $$("form.js-form").forEach((form) => {
    form.setAttribute("novalidate", "");
    const fields = () => $$("input, select, textarea", form).filter((f) => f.name || f.required);

    fields().forEach((f) => {
      const evt = f.type === "checkbox" || f.tagName === "SELECT" || f.type === "file" ? "change" : "blur";
      f.addEventListener(evt, () => validateField(f));
      f.addEventListener("input", () => { if (f.classList.contains("is-invalid")) validateField(f); });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const invalid = fields().filter((f) => !validateField(f));
      if (invalid.length) {
        showStatus(form, `<i class="bi bi-exclamation-circle"></i><div><strong>Please check ${invalid.length === 1 ? "one field" : `${invalid.length} fields`}.</strong><p class="mb-0">The highlighted fields need your attention.</p></div>`, true);
        invalid[0].focus();
        return;
      }
      const title = form.dataset.formTitle || "Enquiry";
      const data = collect(form);
      window.dispatchEvent(new CustomEvent("ulb:form-submit", { detail: { form, title, data } }));
      if (form.dataset.endpoint) submitToEndpoint(form, title, data);
      else offlineMessage(form, title, data);
    });
  });

  /* Password show/hide */
  $$(".pw-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = btn.parentElement.querySelector("input");
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.innerHTML = `<i class="bi ${show ? "bi-eye-slash" : "bi-eye"}"></i>`;
      btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
    });
  });

})();
