(function () {
  const D = window.AUTOLUXE_DATA;
  if (!D) return;

  const ICONS = {
    search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    arrowRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    phone: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    wa: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`,
    flag: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`,
    fuel: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" x2="15" y1="22" y2="22"/><line x1="4" x2="14" y1="9" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/></svg>`,
    pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    chevDown: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>`,
    chevLeft: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>`,
    chevRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>`,
    sliders: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>`,
    car: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`,
    tag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>`,
    building: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>`,
    plus: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
    up: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6-6-6 6"/></svg>`,
    insta: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`
  };

  window.AL_ICONS = ICONS;

  // Render Shared Header + Burger Drawer + Mobile Bottom Pill
  window.renderChrome = function (activePage) {
    const headerHost = document.getElementById("site-header-root");
    if (!headerHost) return;

    const tabs = [
      { id: "All", label: "All", href: "collection.html" },
      { id: "Bestsellers", label: "Top Picks", href: "collection.html?filter=bestsellers" },
      { id: "SUV", label: "SUVs", href: "collection.html?category=SUV" },
      { id: "Sedan", label: "Sedans", href: "collection.html?category=Sedan" },
      { id: "Sports & Coupe", label: "Sports & Coupe", href: "collection.html?category=Sports+%26+Coupe" }
    ];

    headerHost.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-link">
            <div class="brand-logo-wrap"><img src="${D.showroom.logo}" alt="Auto Luxe Logo"></div>
            <div class="brand-wordmark">
              <span class="brand-title">AUTO LUXE</span>
              <span class="brand-sub">Lucknow</span>
            </div>
          </a>

          <nav class="header-tabs" aria-label="Primary Categories">
            ${tabs.map(t => `<button type="button" class="header-tab" data-cat="${t.id}" data-href="${t.href}">${t.label}</button>`).join("")}
          </nav>

          <div class="header-actions">
            <form class="search-pill" id="desktop-search-form">
              <span style="color:rgba(255,255,255,0.6);display:flex">${ICONS.search}</span>
              <input type="text" id="desktop-search-input" placeholder="Search by model..." aria-label="Search by model">
              <button type="submit" class="search-submit-btn" aria-label="Search">${ICONS.arrowRight}</button>
            </form>

            <button type="button" class="mobile-search-trigger" id="mob-search-toggle" aria-label="Toggle Search">${ICONS.search}</button>

            <button type="button" class="burger-btn" id="burger-toggle" aria-label="Open menu" aria-expanded="false">
              <div class="burger-lines"><span></span><span></span><span></span></div>
            </button>
          </div>
        </div>
        <div class="mobile-search-bar" id="mob-search-bar">
          <form class="mobile-search-form" id="mob-search-form">
            <input type="text" id="mob-search-input" placeholder="Search BMW, Audi, Fortuner, Mustang...">
            <button type="submit">Search</button>
          </form>
        </div>
      </header>

      <div class="drawer-backdrop" id="drawer-backdrop"></div>
      <aside class="burger-drawer" id="burger-drawer" aria-label="Full Navigation">
        <div class="drawer-top">
          <div class="drawer-head">
            <div style="display:flex;align-items:center;gap:12px">
              <img src="${D.showroom.logo}" alt="Auto Luxe" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:1px solid rgba(201,168,76,0.5)">
              <div>
                <div style="font-family:'Raleway',sans-serif;font-weight:600;letter-spacing:0.2em;font-size:15px">AUTO LUXE</div>
                <div style="font-size:11px;color:rgba(255,255,255,0.5)">Lucknow Luxury Showroom</div>
              </div>
            </div>
            <button type="button" class="drawer-close" id="drawer-close" aria-label="Close menu">${ICONS.close}</button>
          </div>

          <div class="drawer-section">
            <p class="drawer-section-title">Explore Collection</p>
            <ul class="drawer-links">
              <li><a href="collection.html">All Luxury Vehicles ${ICONS.arrowRight}</a></li>
              <li><a href="collection.html?filter=bestsellers">Top Picks &amp; Bestsellers ${ICONS.arrowRight}</a></li>
              <li><a href="collection.html?category=SUV">Luxury SUVs ${ICONS.arrowRight}</a></li>
              <li><a href="collection.html?category=Sedan">Executive Sedans ${ICONS.arrowRight}</a></li>
              <li><a href="collection.html?category=Sports+%26+Coupe">Sports &amp; Muscle Coupes ${ICONS.arrowRight}</a></li>
            </ul>
          </div>

          <div class="drawer-section">
            <p class="drawer-section-title">Showroom Services</p>
            <ul class="drawer-links">
              <li><a href="sell-car.html">Sell Your Luxury Car ${ICONS.arrowRight}</a></li>
              <li><a href="about.html">About Auto Luxe Lucknow ${ICONS.arrowRight}</a></li>
              <li><a href="contact.html">Book Showroom Visit ${ICONS.arrowRight}</a></li>
              <li><a href="${D.showroom.mapsUrl}" target="_blank" rel="noopener noreferrer">Get Directions (Faizabad Rd) ${ICONS.arrowRight}</a></li>
            </ul>
          </div>
        </div>

        <div class="drawer-footer">
          <p class="drawer-address">${D.showroom.address}</p>
          <div class="drawer-pills">
            <a href="${D.showroom.telHref}" class="pill-btn pill-white">${ICONS.phone} ${D.showroom.phonePrimary}</a>
            <a href="${D.showroom.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-green">${ICONS.wa} WhatsApp</a>
            <a href="${D.showroom.instagramUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-outline">${ICONS.insta} ${D.showroom.instagramHandle}</a>
          </div>
        </div>
      </aside>

      <nav class="mobile-bottom-nav" aria-label="Mobile Quick Navigation">
        <a href="collection.html" class="mob-nav-item ${activePage === 'collection' || activePage === 'home' ? 'active' : ''}">${ICONS.car}<span>Buy Cars</span></a>
        <a href="sell-car.html" class="mob-nav-item ${activePage === 'sell' ? 'active' : ''}">${ICONS.tag}<span>Sell Car</span></a>
        <a href="about.html" class="mob-nav-item ${activePage === 'about' ? 'active' : ''}">${ICONS.building}<span>Showroom</span></a>
        <a href="${D.showroom.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="mob-nav-item">${ICONS.wa}<span>WhatsApp</span></a>
        <button type="button" class="mob-nav-item" id="mob-more-btn">${ICONS.plus}<span>More</span></button>
      </nav>
    `;

    const burgerBtn = document.getElementById("burger-toggle");
    const drawer = document.getElementById("burger-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const closeBtn = document.getElementById("drawer-close");
    const mobMoreBtn = document.getElementById("mob-more-btn");

    function setDrawer(open) {
      if (!drawer || !backdrop || !burgerBtn) return;
      drawer.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      burgerBtn.classList.toggle("is-open", open);
      burgerBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    burgerBtn?.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")));
    closeBtn?.addEventListener("click", () => setDrawer(false));
    backdrop?.addEventListener("click", () => setDrawer(false));
    mobMoreBtn?.addEventListener("click", () => setDrawer(true));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setDrawer(false); });

    const mobToggle = document.getElementById("mob-search-toggle");
    const mobBar = document.getElementById("mob-search-bar");
    mobToggle?.addEventListener("click", () => mobBar?.classList.toggle("open"));

    function handleSearch(val) {
      if (window.onGlobalSearch) {
        window.onGlobalSearch(val);
        document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = `collection.html?q=${encodeURIComponent(val.trim())}`;
      }
    }

    document.getElementById("desktop-search-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      handleSearch(document.getElementById("desktop-search-input").value);
    });
    document.getElementById("mob-search-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      handleSearch(document.getElementById("mob-search-input").value);
      mobBar?.classList.remove("open");
    });

    document.querySelectorAll(".header-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.cat;
        const href = btn.dataset.href;
        if (window.onGlobalCategory) {
          window.onGlobalCategory(cat);
          document.querySelectorAll(".header-tab").forEach(b => b.classList.toggle("active", b.dataset.cat === cat));
          document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = href;
        }
      });
    });
  };

  // Render Shared Footer
  window.renderFooter = function () {
    const footerHost = document.getElementById("site-footer-root");
    if (!footerHost) return;
    footerHost.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <h4 class="footer-heading">Auto Luxe World</h4>
              <ul class="footer-links">
                <li><a href="about.html">About Us</a></li>
                <li><a href="collection.html">All Collections</a></li>
                <li><a href="sell-car.html">Sell Your Car</a></li>
                <li><a href="contact.html">Contact &amp; Visit</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">Brands</h4>
              <ul class="footer-links">
                ${D.brands.slice(0, 6).map(b => `<li><a href="collection.html?brand=${encodeURIComponent(b)}">${b}</a></li>`).join("")}
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">Body Styles</h4>
              <ul class="footer-links">
                ${D.bodyStyles.map(s => `<li><a href="collection.html?category=${encodeURIComponent(s)}">${s}</a></li>`).join("")}
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">Showroom &amp; Direct Lines</h4>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px">
                <div style="background:rgba(255,255,255,0.05);padding:16px;border-radius:12px;border:1px solid rgba(255,255,255,0.1)">
                  <div style="font-size:11px;color:rgba(255,255,255,0.5);text-transform:uppercase">Buy / Sales Desk</div>
                  <a href="${D.showroom.telHref}" style="display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-weight:700;font-size:14px;color:#fff">${D.showroom.phonePrimary}</a>
                  <div style="font-size:11px;color:rgba(255,255,255,0.5);margin-top:8px">Secondary: ${D.showroom.phoneSecondary}</div>
                </div>
                <div style="background:rgba(255,255,255,0.05);padding:16px;border-radius:12px;border:1px solid rgba(255,255,255,0.1)">
                  <div style="font-size:11px;color:rgba(255,255,255,0.5);text-transform:uppercase">Lucknow Showroom</div>
                  <p style="margin:6px 0 8px;font-size:12px;color:rgba(255,255,255,0.8);line-height:1.5">${D.showroom.address}</p>
                  <a href="${D.showroom.mapsUrl}" target="_blank" rel="noopener noreferrer" style="font-size:12px;font-weight:700;color:var(--gold)">Get Directions →</a>
                </div>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <div style="display:flex;align-items:center;gap:10px">
              <img src="${D.showroom.logo}" alt="Auto Luxe" style="width:28px;height:28px;border-radius:50%;object-fit:cover;border:1px solid rgba(201,168,76,0.4)">
              <span>© 2026 Auto Luxe Lucknow. Curated Luxury Pre-Owned Cars.</span>
            </div>
            <div style="display:flex;align-items:center;gap:10px">
              <a href="${D.showroom.instagramUrl}" target="_blank" rel="noopener noreferrer" class="quick-circle" style="background:rgba(255,255,255,0.1)" aria-label="Instagram">${ICONS.insta}</a>
              <a href="${D.showroom.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="quick-circle quick-wa" aria-label="WhatsApp">${ICONS.wa}</a>
              <button type="button" id="back-to-top" class="quick-circle" style="background:var(--gold);color:#000;border:none;cursor:pointer" aria-label="Back to top">${ICONS.up}</button>
            </div>
          </div>
        </div>
      </footer>
    `;
    document.getElementById("back-to-top")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  // Build Vehicle Card HTML
  window.createVehicleCard = function (v) {
    const isRecent = v.year === "2025" || v.year === "2023";
    const badgeCls = v.badge === "NEW ARRIVAL" ? "new" : v.badge === "LIMITED" ? "limited" : "";
    const waText = encodeURIComponent(`Hi Auto Luxe Lucknow, I am interested in the ${v.name} (${v.year}). Please share price and availability.`);
    return `
      <article class="vehicle-card">
        <div class="card-top">
          <span class="year-pill ${isRecent ? "recent" : ""}">Reg.Year : ${v.year}</span>
          <a href="car.html?slug=${encodeURIComponent(v.slug)}"><h3 class="card-title">${v.name}</h3></a>
          <p class="card-price">${v.priceLabel}</p>
        </div>
        <div class="card-media">
          <a href="car.html?slug=${encodeURIComponent(v.slug)}" style="display:block;width:100%;height:100%">
            <img src="${v.images[0]}" alt="${v.name}" loading="lazy">
          </a>
          ${v.badge ? `<span class="card-badge ${badgeCls}">${v.badge}</span>` : ""}
          <span class="photo-counter">01/${String(v.images.length).padStart(2, "0")}</span>
          <div class="card-quick-actions">
            <a href="${D.showroom.telHref}" class="quick-circle quick-call" aria-label="Call Auto Luxe">${ICONS.phone}</a>
            <a href="${D.showroom.whatsappUrl}?text=${waText}" target="_blank" rel="noopener noreferrer" class="quick-circle quick-wa" aria-label="WhatsApp Auto Luxe">${ICONS.wa}</a>
          </div>
        </div>
        <div class="card-specs">
          <div class="spec-cell">${ICONS.flag}<span>${v.kms}</span></div>
          <div class="spec-cell">${ICONS.fuel}<span>${v.fuel}</span></div>
          <div class="spec-cell">${ICONS.pin}<span>${v.location}</span></div>
        </div>
      </article>
    `;
  };
})();
