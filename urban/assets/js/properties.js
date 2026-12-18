/* ==========================================================================
   Urban Land Bank — properties.js
   Property data copied verbatim from urbanlandbank.com (listing cards and
   property-detail.php?pid=N pages). Do not edit wording here unless the
   source data changes.

   Fields
     id       original pid
     title    property name as shown on the original cards
     type     land type as shown on the original cards
     area     land area in Sqyrd
     zoning   zoning label from the original card ("" where the original is blank)
     price    price text from the original detail page
     address  "located at …" text from the original description
     city / state  from the original description
     desc     original "Properties Detail" paragraph, verbatim
     map      original Google Maps query
   ========================================================================== */
(function () {
  "use strict";
  const { $, $$, fmt, esc } = window.ULB;

  const CONTACT = { name: "Dilip Sakhwala", phone: "(+91)9374637937", tel: "+919374637937" };

  const PROPERTIES = [
    { id: 1, title: "Vinjol (TP 73 FP 12,55,56)", type: "Residential Land", area: 43000, zoning: "Residential R1(2.7 FSI)", price: "On meeting", address: "36 meter Ring road touch", city: "Ahmedabad", state: "Gujarat", map: "Vinjol, Ahmedabad, gujrat, india",
      desc: "This property is 43000 Sqyrd Residential Land with zoning of Residential R1(2.7 FSI) which is located at 36 meter Ring road touch Vinjol (TP 73 FP 12,55,56) Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 2, title: "Ramol (157,158)", type: "Residential Land", area: 16500, zoning: "Affordable-R1", price: "On Meeting", address: "Nr. Ramol-Toll Tax, 36 meter Ring Road", city: "Ahmedabad", state: "Gujarat", map: "Ramol, ahmedabad, gujarat, India",
      desc: "This property is 16500 Sqyrd Residential Land with zoning of Affordable-R1 which is located at Nr. Ramol-Toll Tax, 36 meter Ring Road Ramol (157,158) Ahmedabad Gujarat India. The price of this land will be discuss On Meeting." },
    { id: 4, title: "Vatva (33)", type: "Residential Land", area: 6421, zoning: "Residential R1", price: "On Meeting", address: "On 100 ft road and 60 ft road, TP-84", city: "Ahmedabad", state: "Gujarat", map: "Vatva, Ahmedabad, gujarat, India",
      desc: "This property is 6421 Sqyrd Residential Land with zoning of Residential R1 which is located at On 100 ft road and 60 ft road, TP-84 Vatva (33) Ahmedabad Gujarat India. The price of this land will be discuss On Meeting." },
    { id: 5, title: "Lambha (853, 854)", type: "Residential Land", area: 27700, zoning: "Residential R2", price: "On meeting", address: "Nr. Lambha Village, 60 ft road", city: "Ahmedabad", state: "Gujarat", map: "Lambha , ahmedabad, gujarat, India",
      desc: "This property is 27700 Sqyrd Residential Land with zoning of Residential R2 which is located at Nr. Lambha Village, 60 ft road Lambha (853, 854) Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 7, title: "Mankol", type: "Agriculture Land", area: 65412, zoning: "Open", price: "On meeting", address: "Nr. Mankol Village, 150 ft Neno Road", city: "Ahmedabad", state: "Gujarat", map: "Mankol , ahmedabad, gujarat, India",
      desc: "This property is 65412 Sqyrd Agriculture Land with zoning of Open which is located at Nr. Mankol Village, 150 ft Neno Road Mankol Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 8, title: "Mankol (1963/62/a)", type: "Agriculture Land", area: 281556, zoning: "Industrial and Residential both", price: "On Meeting", address: "150 ft Nalsarovar road, neno road", city: "Ahmedabad", state: "Gujarat", map: "Mankol , ahmedabad, gujarat, India",
      desc: "This property is 281556 Sqyrd Agriculture Land with zoning of Industrial and Residential both which is located at 150 ft Nalsarovar road, neno road Mankol (1963/62/a) Ahmedabad Gujarat India. The price of this land will be discuss On Meeting." },
    { id: 9, title: "Makhiyav (442)", type: "Agriculture Land", area: 102384, zoning: "Open (Industrial/Residential Both)", price: "On meeting", address: "Nr. Mankol chokdi, Nano 100 ft road", city: "Ahmedabad", state: "Gujarat", map: "Makhiyav, ahmedabad, gujarat, India",
      desc: "This property is 102384 Sqyrd Agriculture Land with zoning of Open (Industrial/Residential Both) which is located at Nr. Mankol chokdi, Nano 100 ft road Makhiyav (442) Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 10, title: "Kundal", type: "Agriculture Land", area: 45504, zoning: "Open (Industrial/Residential Both)", price: "On Meeting", address: "Nr. Surmya Abod. Residency Scheam, Nalsarovar road", city: "Ahmedabad", state: "Gujarat", map: "Kundal, ahmedabad, gujarat, India",
      desc: "This property is 45504 Sqyrd Agriculture Land with zoning of Open (Industrial/Residential Both) which is located at Nr. Surmya Abod. Residency Scheam, Nalsarovar road Kundal Ahmedabad Gujarat India. The price of this land will be discuss On Meeting." },
    { id: 11, title: "Sakod (598)", type: "Agriculture Land", area: 113760, zoning: "Open (Industrial/Residential Both)", price: "On meeting", address: "Opp. Vansh Villa Scheam, Nr. Sakod Village", city: "Ahmedabad", state: "Gujarat", map: "Sakod, ahmedabad, gujarat, India",
      desc: "This property is 113760 Sqyrd Agriculture Land with zoning of Open (Industrial/Residential Both) which is located at Opp. Vansh Villa Scheam, Nr. Sakod Village Sakod (598) Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 12, title: "Dumali", type: "Agriculture Land", area: 921456, zoning: "Open (Industrial/Residential Both)", price: "On Meeting", address: "On 100 ft Bagodra to Nalsarovar Road", city: "Ahmedabad", state: "Gujarat", map: "Dumali, ahmedabad, gujarat, India",
      desc: "This property is 921456 Sqyrd Agriculture Land with zoning of Open (Industrial/Residential Both) which is located at On 100 ft Bagodra to Nalsarovar Road Dumali Ahmedabad Gujarat India. The price of this land will be discuss On Meeting." },
    { id: 13, title: "Moraiya", type: "Industrial Land", area: 90000, zoning: "Open (Industrial/Residential Both)", price: "On meeting", address: "On 60 ft Ring Road", city: "Ahmedabad", state: "Gujarat", map: "Moraiya, ahmedabad, gujarat, India",
      desc: "This property is 90000 Sqyrd Industrial Land with zoning of Open (Industrial/Residential Both) which is located at On 60 ft Ring Road Moraiya Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 14, title: "Gota", type: "Residential Land", area: 6215, zoning: "Residential R1", price: "On Meeting", address: "Nr. gota, Tp-32, 100 ft road", city: "Ahmedabad", state: "Gujarat", map: "Gota, ahmedabad, gujarat, India",
      desc: "This property is 6215 Sqyrd Residential Land with zoning of Residential R1 which is located at Nr. gota, Tp-32, 100 ft road Gota Ahmedabad Gujarat India. The price of this land will be discuss On Meeting." },
    { id: 15, title: "Timba", type: "Agriculture Land", area: 24000, zoning: "Industrial Zoning", price: "On meeting", address: "Nr. Balaji Industrial Park", city: "Ahmedabad", state: "Gujarat", map: "Timba, ahmedabad, gujarat, India",
      desc: "This property is 24000 Sqyrd Agriculture Land with zoning of Industrial Zoning which is located at Nr. Balaji Industrial Park Timba Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 16, title: "Kanottar", type: "Residential Land", area: 96000, zoning: "Residential (NA)", price: "On Meeting", address: "Nr. Film city, Opp. Shital Varsha Scheam", city: "Ahmedabad", state: "Gujarat", map: "Kanottar, ahmedabad, gujarat, India",
      desc: "This property is 96000 Sqyrd Residential Land with zoning of Residential (NA) which is located at Nr. Film city, Opp. Shital Varsha Scheam Kanottar Ahmedabad Gujarat India. The price of this land will be discuss On Meeting." },
    { id: 35, title: "Bhadaj", type: "Residential Land", area: 19495, zoning: "Residential R3", price: "On meeting", address: "Bhadaj, Ahmedabad, Gujarat, India", city: "Ahmedabad", state: "Gujarat", map: "Bhadaj, ahmedabad, gujarat, India",
      desc: "This property is 19495 Sqyrd Residential Land with zoning of Residential R3 which is located at Bhadaj, Ahmedabad, Gujarat, India Bhadaj Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 38, title: "Ramol (615)", type: "Residential Land", area: 6458.4, zoning: "Affordable R1", price: "On meeting", address: "Ramol, Ahmedabad, Gujarat, India.", city: "Ahmedabad", state: "Gujarat", map: "Ramol, ahmedabad, gujarat, India",
      desc: "This property is 6458.4 Sqyrd Residential Land with zoning of Affordable R1 which is located at Ramol, Ahmedabad, Gujarat, India. Ramol (615) Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 40, title: "Mankol (868)", type: "Agriculture Land", area: 47003, zoning: "Open", price: "On meeting", address: "Nr. Mankol Village, 150 ft Neno Road", city: "Ahmedabad", state: "Gujarat", map: "Mankol , ahmedabad, gujarat, India",
      desc: "This property is 47003 Sqyrd Agriculture Land with zoning of Open which is located at Nr. Mankol Village, 150 ft Neno Road Mankol (868) Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 41, title: "Mankol (861)", type: "Agriculture Land", area: 26073, zoning: "Open", price: "On meeting", address: "Nr. Mankol Village, 150 ft Neno Road", city: "Ahmedabad", state: "Gujarat", map: "Mankol , ahmedabad, gujarat, India",
      desc: "This property is 26073 Sqyrd Agriculture Land with zoning of Open which is located at Nr. Mankol Village, 150 ft Neno Road Mankol (861) Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 42, title: "Sakod (484)", type: "Agriculture Land", area: 2033, zoning: "Open (Industrial/Residential Both)", price: "On meeting", address: "Opp. Vansh Villa Scheam, Nr. Sakod Village", city: "Ahmedabad", state: "Gujarat", map: "Sakod, ahmedabad, gujarat, India",
      desc: "This property is 2033 Sqyrd Agriculture Land with zoning of Open (Industrial/Residential Both) which is located at Opp. Vansh Villa Scheam, Nr. Sakod Village Sakod (484) Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 43, title: "Sakod (570)", type: "Agriculture Land", area: 8731, zoning: "Open (Industrial/Residential Both)", price: "On meeting", address: "Opp. Vansh Villa Scheam, Nr. Sakod Village", city: "Ahmedabad", state: "Gujarat", map: "Sakod, ahmedabad, gujarat, India",
      desc: "This property is 8731 Sqyrd Agriculture Land with zoning of Open (Industrial/Residential Both) which is located at Opp. Vansh Villa Scheam, Nr. Sakod Village Sakod (570) Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 44, title: "Shiyal (784, 284)", type: "Agriculture Land", area: 67335, zoning: "", price: "On meeting", address: "Shiyal, Ahmedabad, Gujarat, India", city: "Ahmedabad", state: "Gujarat", map: "Shiyal, ahmedabad, gujarat, India",
      desc: "This property is 67335 Sqyrd Agriculture Land with zoning of which is located at Shiyal, Ahmedabad, Gujarat, India Shiyal (784, 284) Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 45, title: "Memnagar (Tp29 541,544)", type: "Com./Res. Land", area: 6750, zoning: "Residential R1", price: "On meeting", address: "Nr BRTS Ring Road, Memnagar, Ahmedabad.", city: "Ahmedabad", state: "Gujarat", map: "Memnagar , ahmedabad, gujarat, India",
      desc: "This property is 6750 Sqyrd Com./Res. Land with zoning of Residential R1 which is located at Nr BRTS Ring Road, Memnagar, Ahmedabad. Memnagar (Tp29 541,544) Ahmedabad Gujarat India. The price of this land will be discuss On meeting." },
    { id: 46, title: "Adivali (42)", type: "Com./Res. Land", area: 538200, zoning: "Residential R1", price: "On meeting", address: "Road Touch, Adivali, Panvel Raigadh Dist.", city: "Mumbai", state: "Maharashtra", map: "Adivali, Mumbai, Maharastra, India",
      desc: "This property is 538200 Sqyrd Com./Res. Land with zoning of Residential R1 which is located at Road Touch, Adivali, Panvel Raigadh Dist. Adivali (42) Mumbai Maharashtra India. The price of this land will be discuss On meeting." },
    { id: 47, title: "Pimpri Thane (5,6,7,8,9,10)", type: "Com./Res. Land", area: 1349088, zoning: "Residential R1", price: "On meeting", address: "Old Pune Highway,Nr. Taloja/Kalmboli,Pimpri villag", city: "New Mumbai", state: "Maharashtra", map: "pimpri, Mumbai, Maharastra, India",
      desc: "This property is 1349088 Sqyrd Com./Res. Land with zoning of Residential R1 which is located at Old Pune Highway,Nr. Taloja/Kalmboli,Pimpri villag Pimpri Thane (5,6,7,8,9,10) New Mumbai Maharashtra India. The price of this land will be discuss On meeting." },
    { id: 49, title: "Memnagar(191/1 TP-29 FP-154)", type: "Com./Res. Land", area: 1379, zoning: "Residential R1", price: "On Meeting", address: "Nr BRTS Ring Road, Memnagar, Ahmedabad.", city: "Ahmedabad", state: "Gujarat", map: "Memnagar , ahmedabad, gujarat, India",
      desc: "This property is 1379 Sqyrd Com./Res. Land with zoning of Residential R1 which is located at Nr BRTS Ring Road, Memnagar, Ahmedabad. Memnagar(191/1 TP-29 FP-154) Ahmedabad Gujarat India. The price of this land will be discuss On Meeting." },
    { id: 50, title: "Chainpur 152/1", type: "Residential Land", area: 13190, zoning: "Residential R1", price: "On Meeting", address: "Nr. New ranip", city: "Ahmedabad", state: "Gujarat", map: "chainpur, ahmedabad, gujarat, india",
      desc: "This property is 13190 Sqyrd Residential Land with zoning of Residential R1 which is located at Nr. New ranip Chainpur 152/1 Ahmedabad Gujarat India. The price of this land will be discuss On Meeting." },
    { id: 51, title: "Shivlakha", type: "Ind./Com. Land", area: 1353250, zoning: "Open", price: "On Meeting", address: "Shivlakha, Kutch, Gujarat, India", city: "Kutch", state: "Gujarat", map: "Shivlakha, kutch, gujarat, india",
      desc: "This property is 1353250 Sqyrd Ind./Com. Land with zoning of Open which is located at Shivlakha, Kutch, Gujarat, India Shivlakha Kutch Gujarat India. The price of this land will be discuss On Meeting." }
  ];

  /* Lists exactly as on the original site */
  const RECOMMENDED = [12, 1, 2, 4];   // Home › Recommended Properties
  const HOT = [1, 2, 4, 5];            // Buy / detail sidebar › Hot Properties

  /* Original property photos (the original site uses the same photos for every listing).
     Card photos rotate through them; the detail gallery uses the original 4-photo carousel. */
  const CARD_IMAGES = ["property-1.jpg", "property-2.jpg", "property-3.jpg", "property-4.jpg", "property-5.jpg", "property-6.jpg"];
  const GALLERY = ["property-5.jpg", "property-6.jpg", "property-3.jpg", "property-4.jpg"];
  PROPERTIES.forEach((p, i) => { p.image = `assets/images/${CARD_IMAGES[i % CARD_IMAGES.length]}`; });

  /* Land types offered in the original search forms */
  const LAND_TYPES = {
    agriculture: { label: "Agriculture Land", test: (p) => p.type === "Agriculture Land" },
    nonagriculture: { label: "Non Agriculture Land", test: (p) => p.type !== "Agriculture Land" },
    commercial: { label: "Commercial Land", test: (p) => /Com\./.test(p.type) },
    residential: { label: "Residential Land", test: (p) => /Residential|Res\./.test(p.type) },
    industrial: { label: "Industrial Land", test: (p) => /Industrial|Ind\./.test(p.type) }
  };

  const byId = (id) => PROPERTIES.find((p) => p.id === Number(id));
  const areaLabel = (a) => fmt(a, a % 1 ? 1 : 0);
  const place = (p) => `${p.city}, ${p.state}`;
  const detailUrl = (p) => `property-details.html?pid=${p.id}`;

  window.ULB_PROPERTIES = PROPERTIES;

  /* ---------- Shared property card ---------- */
  function card(p) {
    return `<article class="prop-card">
      <a class="prop-media" href="${detailUrl(p)}" tabindex="-1" aria-hidden="true">
        <img src="${p.image}" alt="" loading="lazy" width="600" height="450">
        ${p.zoning ? `<span class="prop-badge"><span class="dot"></span>${esc(p.zoning)}</span>` : ""}
        <span class="prop-area-tag">${areaLabel(p.area)}<small>SQYRD</small></span>
      </a>
      <div class="prop-body">
        <div class="prop-loc"><i class="bi bi-geo-alt"></i>${esc(place(p))}</div>
        <h3 class="prop-title"><a href="${detailUrl(p)}">${esc(p.title)}</a></h3>
        <dl class="spec-plate">
          <div><dt>Land type</dt><dd>${esc(p.type)}</dd></div>
          <div><dt>Area</dt><dd>${areaLabel(p.area)} Sqyrd</dd></div>
        </dl>
      </div>
      <div class="prop-foot">
        <div class="price-ask"><span>Price</span><strong>${esc(p.price)}</strong></div>
        <a class="btn btn-outline-green btn-sm" href="${detailUrl(p)}">View Details <i class="bi bi-arrow-right"></i></a>
      </div>
    </article>`;
  }

  function miniCard(p) {
    return `<a class="hot-item" href="${detailUrl(p)}">
      <img src="assets/images/property-2.jpg" alt="" loading="lazy">
      <span><strong>${esc(p.title)}</strong><small>${esc(p.city)}</small></span>
    </a>`;
  }

  /* ---------- Hot Properties sidebar ---------- */
  $$("[data-hot-properties]").forEach((el) => { el.innerHTML = HOT.map((id) => miniCard(byId(id))).join(""); });

  /* ---------- Land-type options in any select[data-fill="landtypes"] ---------- */
  $$('select[data-fill="landtypes"]').forEach((sel) => {
    sel.insertAdjacentHTML("beforeend", Object.entries(LAND_TYPES).map(([k, t]) => `<option value="${k}">${t.label}</option>`).join(""));
  });

  /* =====================================================================
     HOME — featured carousel (all listings, as on the original) + recommended
     ===================================================================== */
  const featured = $("#featuredRail");
  if (featured) featured.innerHTML = PROPERTIES.map((p) => `<div class="rail-slot">${card(p)}</div>`).join("");

  const recGrid = $("#recommendedGrid");
  if (recGrid) {
    recGrid.innerHTML = RECOMMENDED.map((id) => {
      const p = byId(id);
      return `<div class="col-md-6 col-lg-3"><a class="rec-card" href="${detailUrl(p)}">
        <img src="${p.image}" alt="" loading="lazy">
        <div class="rec-body"><h3>${esc(p.title)}</h3><span><i class="bi bi-geo-alt"></i>${esc(p.city)}</span><em>More Detail <i class="bi bi-arrow-right"></i></em></div>
      </a></div>`;
    }).join("");
  }

  /* Category tiles: listing counts */
  $$("[data-type-count]").forEach((el) => {
    const t = LAND_TYPES[el.dataset.typeCount];
    const n = t ? PROPERTIES.filter(t.test).length : 0;
    el.textContent = `${n} ${n === 1 ? "property" : "properties"}`;
  });

  /* Home "Buy & Sale" search → buy.html (Buy) or sell.html (Sale) */
  const heroSearch = $("#heroSearch");
  if (heroSearch) {
    heroSearch.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(heroSearch);
      if (fd.get("mode") === "sale") { window.location.href = "sell.html"; return; }
      const q = new URLSearchParams();
      ["q", "state", "city", "type"].forEach((k) => { const v = (fd.get(k) || "").toString().trim(); if (v) q.set(k, v); });
      window.location.href = `buy.html${q.toString() ? "?" + q : ""}#listings`;
    });
  }

  /* =====================================================================
     BUY — search of properties + property type (the original search form)
     ===================================================================== */
  const listGrid = $("#listingGrid");
  if (listGrid) {
    const params = new URLSearchParams(location.search);
    const state = {
      q: params.get("q") || "",
      type: LAND_TYPES[params.get("type")] ? params.get("type") : "",
      st: params.get("state") || "",
      city: params.get("city") || ""
    };
    const els = { q: $("#filterSearch"), type: $("#filterType"), count: $("#resultCount"), chips: $("#activeChips"), form: $("#buySearch") };
    els.q.value = state.q;
    els.type.value = state.type;

    const norm = (s) => s.toLowerCase().trim();
    function filtered() {
      const words = norm(state.q).split(/\s+/).filter(Boolean);
      return PROPERTIES.filter((p) => {
        if (state.type && !LAND_TYPES[state.type].test(p)) return false;
        if (state.st && !norm(p.state).includes(norm(state.st))) return false;
        if (state.city && !norm(p.city).includes(norm(state.city))) return false;
        if (words.length) {
          const hay = norm([p.title, p.type, p.zoning, p.address, p.city, p.state].join(" "));
          if (!words.every((w) => hay.includes(w))) return false;
        }
        return true;
      });
    }

    function render() {
      const list = filtered();
      els.count.innerHTML = `<strong>${list.length}</strong> ${list.length === 1 ? "property" : "properties"}`;
      listGrid.innerHTML = list.length
        ? list.map((p) => `<div class="col-md-6">${card(p)}</div>`).join("")
        : `<div class="col-12"><div class="empty-state"><i class="bi bi-search"></i><h3 class="mt-3 mb-3">No properties found</h3><button class="btn btn-green" type="button" data-reset>Show all properties</button></div></div>`;
      const chips = [];
      if (state.q) chips.push(["q", `“${state.q}”`]);
      if (state.type) chips.push(["type", LAND_TYPES[state.type].label]);
      if (state.st) chips.push(["st", state.st]);
      if (state.city) chips.push(["city", state.city]);
      els.chips.innerHTML = chips.map(([k, l]) => `<button type="button" class="chip" data-k="${k}" aria-label="Remove ${esc(l)}">${esc(l)} <i class="bi bi-x"></i></button>`).join("");
      const q = new URLSearchParams();
      if (state.q) q.set("q", state.q);
      if (state.type) q.set("type", state.type);
      if (state.st) q.set("state", state.st);
      if (state.city) q.set("city", state.city);
      history.replaceState(null, "", `${location.pathname}${q.toString() ? "?" + q : ""}`);
    }

    els.form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (els.form.mode && els.form.mode.value === "sale") { window.location.href = "sell.html"; return; }
      state.q = els.q.value.trim(); state.type = els.type.value; render();
    });
    els.type.addEventListener("change", () => { state.type = els.type.value; render(); });
    let t; els.q.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { state.q = els.q.value.trim(); render(); }, 200); });
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-reset]")) { Object.assign(state, { q: "", type: "", st: "", city: "" }); els.q.value = ""; els.type.value = ""; render(); return; }
      const chip = e.target.closest("#activeChips .chip");
      if (!chip) return;
      const k = chip.dataset.k;
      if (k === "q") { state.q = ""; els.q.value = ""; }
      if (k === "type") { state.type = ""; els.type.value = ""; }
      if (k === "st") state.st = "";
      if (k === "city") state.city = "";
      render();
    });
    render();
  }

  /* =====================================================================
     PROPERTY DETAILS
     ===================================================================== */
  const detailRoot = $("#propertyDetail");
  if (detailRoot) {
    const qs = new URLSearchParams(location.search);
    const p = byId(qs.get("pid") || qs.get("id")) || PROPERTIES[0];
    document.title = `${p.title} | Urban Land Bank`;
    const md = $('meta[name="description"]');
    if (md) md.setAttribute("content", p.desc);

    const set = (sel, html) => $$(sel).forEach((el) => (el.innerHTML = html));
    set("[data-p='title']", esc(p.title));
    set("[data-p='place']", `<i class="bi bi-geo-alt me-1 text-gold"></i>${esc(p.city)}, ${esc(p.state)}, India`);
    set("[data-p='type']", esc(p.type));
    set("[data-p='area']", `${areaLabel(p.area)} <small>Sqyrd</small>`);
    set("[data-p='zoning']", p.zoning ? esc(p.zoning) : "—");
    set("[data-p='price']", esc(p.price));
    set("[data-p='desc']", esc(p.desc));
    set("[data-p='address']", esc(p.address));
    set("[data-p='contact-name']", CONTACT.name);
    set("[data-p='contact-phone']", `<a href="tel:${CONTACT.tel}">${CONTACT.phone}</a>`);

    // Gallery (original 4-photo carousel) + lightbox
    const images = GALLERY.map((f) => `assets/images/${f}`);
    const gallery = $("#gallery");
    gallery.innerHTML = images.map((src, i) => `<button type="button" data-lb="${i}" aria-label="Open photo ${i + 1} of ${images.length}">
      <img src="${src}" alt="${esc(p.title)} — photo ${i + 1}" ${i ? 'loading="lazy"' : ""}>${i === images.length - 1 ? `<span class="more"><i class="bi bi-grid-3x3-gap"></i>View all ${images.length} photos</span>` : ""}
    </button>`).join("");

    const lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
    let current = 0, lastFocus = null;
    const show = (i) => { current = (i + images.length) % images.length; lbImg.src = images[current]; lbImg.alt = `${p.title} — photo ${current + 1}`; lbCap.textContent = `${current + 1} / ${images.length}`; };
    const open = (i) => { lastFocus = document.activeElement; show(i); lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; $(".lb-close", lb).focus(); };
    const close = () => { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };
    gallery.addEventListener("click", (e) => { const b = e.target.closest("[data-lb]"); if (b) open(Number(b.dataset.lb)); });
    $(".lb-prev", lb).addEventListener("click", () => show(current - 1));
    $(".lb-next", lb).addEventListener("click", () => show(current + 1));
    $(".lb-close", lb).addEventListener("click", close);
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
      if (e.key === "Tab") {
        const f = $$("button", lb), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    let tx = null;
    lb.addEventListener("touchstart", (e) => (tx = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", (e) => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1)); tx = null; });

    // Map — original query
    $("#propertyMap").innerHTML = `<iframe title="Map of ${esc(p.title)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(p.map)}&t=k&z=11&ie=UTF8&iwloc=&output=embed"></iframe>`;

    // Enquiry form — property reference
    const ref = $("#enqProperty");
    if (ref) ref.value = `${p.title} (pid ${p.id})`;
  }
})();
