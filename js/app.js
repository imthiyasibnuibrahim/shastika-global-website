/* Shastika Global Impex Private Limited — Shared UI & Interactivity */

(function () {
  const D = window.SHASTIKA_DATA;
  if (!D) return;

  const ICONS = {
    arrowRight: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12"/><path d="m11 5 5 5-5 5"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
    close: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5l10 10M15 5 5 15"/></svg>`,
    plus: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M10 4v12M4 10h12"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    sprout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M12 20v-9"/><path d="M12 11C12 7 9.5 4.5 5 4c0 4.5 2.5 7 7 7Z"/><path d="M12 13c0-3.5 2.5-6 7-6 0 3.5-2.5 6-7 6Z"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg>`,
    thermometer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V5a2 2 0 1 0-4 0v9.76a4 4 0 1 0 4 0Z"/></svg>`,
    document: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>`,
    box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m21 8-9-5-9 5v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg>`
  };

  window.SHASTIKA_ICONS = ICONS;

  const pageKey = document.body.dataset.page || "home";

  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount) return;

    const navHtml = D.nav
      .map(
        (item) =>
          `<a href="${item.href}" class="${item.key === pageKey ? "active" : ""}">${item.label}</a>`
      )
      .join("");

    mount.innerHTML = `
      <a href="#main" class="skip-link">Skip to content</a>
      <header class="site-header">
        <div class="nav-inner">
          <a href="index.html" class="brand" aria-label="${D.company.legalName} Home">
            <img src="assets/logo.png" alt="${D.company.name} Logo" height="30" />
            <div class="brand-text">
              <span class="brand-name">${D.company.name}</span>
              <span class="brand-sub">Private Limited</span>
            </div>
          </a>
          <nav class="nav-links" aria-label="Primary Navigation">
            ${navHtml}
          </nav>
          <div class="nav-actions">
            <a href="contact.html" class="nav-cta">Get a Quote</a>
            <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Toggle Menu" aria-expanded="false">
              ${ICONS.menu}
            </button>
          </div>
        </div>
      </header>
      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <a href="index.html" class="${pageKey === "home" ? "active" : ""}">Home</a>
        ${navHtml}
        <a href="contact.html" class="btn btn-dark">Get a Quote ${ICONS.arrowRight}</a>
      </div>
    `;

    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        drawer.setAttribute("aria-hidden", String(!isOpen));
        toggle.innerHTML = isOpen ? ICONS.close : ICONS.menu;
        document.body.style.overflow = isOpen ? "hidden" : "";
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount) return;

    const c = D.company;
    const socials = c.socials
      .map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener noreferrer">${s.label}</a></li>`)
      .join("");

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand">
                <img src="assets/logo.png" alt="${c.name} Logo" height="34" />
                <div class="brand-text">
                  <span class="brand-name">${c.name}</span>
                  <span class="brand-sub">Private Limited</span>
                </div>
              </a>
              <p class="footer-brand-desc">${c.tagline} ${c.subTagline}</p>
              <form class="footer-quick-form" id="footer-quick-form">
                <input type="email" id="footer-email" placeholder="Enter your email" required aria-label="Business email for quote" />
                <button type="submit">Get Quote</button>
              </form>
            </div>
            <div>
              <div class="footer-heading">Explore</div>
              <ul class="footer-links">
                <li><a href="about.html">About Us</a></li>
                <li><a href="products.html">Products</a></li>
                <li><a href="gallery.html">Gallery</a></li>
                <li><a href="process.html">Export Process</a></li>
                <li><a href="certifications.html">Certifications</a></li>
                <li><a href="leadership.html">Leadership</a></li>
              </ul>
            </div>
            <div>
              <div class="footer-heading">Follow Us</div>
              <ul class="footer-links">
                <li><a href="contact.html">Contact &amp; RFQ</a></li>
                <li><a href="contact.html#faq">FAQ</a></li>
                ${socials}
              </ul>
            </div>
            <div>
              <div class="footer-heading">Reach Us</div>
              <div class="footer-contact-block">
                <strong>${c.headOffice.label}</strong>
                ${c.headOffice.lines.join("<br>")}
              </div>
              <div class="footer-contact-block">
                <strong>${c.branchOffice.label}</strong>
                ${c.branchOffice.lines.join("<br>")}
              </div>
              <div class="footer-contact-block">
                <a href="tel:${c.phoneHref}">${c.phoneDisplay}</a><br>
                <a href="mailto:${c.email}">${c.email}</a>
              </div>
            </div>
          </div>
          <div class="footer-wordmark" aria-hidden="true">Shastika</div>
        </div>
        <div class="footer-bottom-bar">
          <div class="container footer-bottom">
            <span>&copy; ${c.year} ${c.legalName}. All rights reserved.</span>
            <div class="footer-legal-links">
              <a href="${c.legal.privacy}" target="_blank" rel="noopener noreferrer">Privacy</a>
              <a href="${c.legal.terms}" target="_blank" rel="noopener noreferrer">Terms</a>
              <span class="mono">${c.udyam}</span>
              <span class="mono">IEC ${c.iec}</span>
            </div>
          </div>
        </div>
      </footer>
      <a class="whatsapp-fab" href="https://api.whatsapp.com/send?phone=${c.whatsappNumber}&text=${encodeURIComponent("Hi Shastika Global Impex, I would like to request a quote.")}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        ${ICONS.whatsapp}
        <span>Export Desk</span>
      </a>
    `;

    const quickForm = document.getElementById("footer-quick-form");
    if (quickForm) {
      quickForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("footer-email").value.trim();
        window.location.href = `mailto:${c.email}?subject=${encodeURIComponent("Export Inquiry from Website")}&body=${encodeURIComponent(`Hello Shastika Global Impex,\n\nPlease share product pricing and export specifications.\nReply to: ${email}`)}`;
      });
    }
  }

  function renderProductCard(product) {
    const hasDetails = Array.isArray(product.varietyDetails) && product.varietyDetails.length > 0;
    const chips = product.varieties.length > 1
      ? `<div class="variety-chips">${product.varieties
          .map((v) =>
            hasDetails
              ? `<button type="button" class="variety-chip" data-product-id="${product.id}" data-variety-name="${v}">${v}</button>`
              : `<a class="variety-chip" href="contact.html?product=${encodeURIComponent(v)}" onclick="event.stopPropagation();">${v}</a>`
          )
          .join("")}</div>`
      : "";

    return `
      <div class="product-card" role="button" tabindex="0" data-product-id="${product.id}" aria-label="View specifications for ${product.name}">
        <div class="product-card-media">
          <img src="${product.image}" alt="${product.name} — Export Grade Indian Produce" loading="lazy" />
          <span class="product-badge">${product.grade}</span>
        </div>
        <div class="product-card-body">
          <div class="product-origin">${product.origin}</div>
          <h3>${product.name}</h3>
          <p>${product.shortDesc}</p>
          ${chips}
          <div class="product-card-footer">
            <span>${product.shipment}</span>
            <span>Specifications ${ICONS.arrowRight}</span>
          </div>
        </div>
      </div>
    `;
  }

  function setupProductModal() {
    if (document.getElementById("product-modal-backdrop")) return;
    const wrap = document.createElement("div");
    wrap.id = "product-modal-backdrop";
    wrap.className = "modal-backdrop";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.innerHTML = `
      <div class="modal" id="product-modal">
        <button type="button" class="modal-close" id="modal-close" aria-label="Close product details">
          ${ICONS.close}
        </button>

        <!-- Step 1: Variety Category Picker (for products with varietyDetails, e.g., Coconut) -->
        <div class="modal-picker-view" id="modal-picker-view">
          <div class="modal-picker-head">
            <span class="eyebrow" id="picker-eyebrow"></span>
            <h2 id="picker-title"></h2>
            <p id="picker-desc"></p>
          </div>
          <div class="variety-picker-grid" id="variety-picker-grid"></div>
        </div>

        <!-- Step 2: Detailed View (single product OR selected variety category) -->
        <div class="modal-media">
          <img id="modal-img" src="" alt="" />
        </div>
        <div class="modal-content">
          <div class="modal-content-top">
            <button type="button" class="modal-back-btn" id="modal-back-btn">&larr; All Categories</button>
            <span class="eyebrow" id="modal-category"></span>
          </div>
          <h2 id="modal-title" style="font-size: 1.7rem;"></h2>
          <p class="modal-aka" id="modal-aka"></p>
          <p id="modal-desc" style="font-size: 14px; line-height: 1.6;"></p>
          <div class="modal-price-box" id="modal-price-box">
            <div class="modal-price-row">
              <span class="modal-price-label" id="modal-price-label"></span>
              <span class="modal-price-value" id="modal-price-value"></span>
            </div>
            <p class="modal-price-note" id="modal-price-note"></p>
          </div>
          <div class="spec-list" id="modal-spec-list"></div>
          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:8px;">
            <a id="modal-rfq" href="contact.html" class="btn btn-primary btn-sm">Request Quote ${ICONS.arrowRight}</a>
            <a id="modal-wa" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">WhatsApp Inquiry</a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    const modalEl = document.getElementById("product-modal");
    const backBtn = document.getElementById("modal-back-btn");
    const pickerGrid = document.getElementById("variety-picker-grid");
    const specList = document.getElementById("modal-spec-list");
    let currentProduct = null;
    let inVarietyDetail = false;

    const closeModal = () => {
      wrap.classList.remove("open");
      modalEl.classList.remove("varieties-mode");
      document.body.style.overflow = "";
      inVarietyDetail = false;
    };

    const renderSpecRows = (rows) => {
      specList.innerHTML = rows
        .map(
          (r) => `
          <div class="spec-row">
            <span class="spec-label">${r.label}</span>
            <span class="spec-value">${r.value}</span>
          </div>
        `
        )
        .join("");
    };

    const showVarietyPicker = (p) => {
      currentProduct = p;
      inVarietyDetail = false;
      document.getElementById("picker-eyebrow").textContent = `${p.category} · ${p.varietyDetails.length} Categories`;
      document.getElementById("picker-title").textContent = `Select a ${p.name} category.`;
      document.getElementById("picker-desc").textContent = p.fullDesc;
      pickerGrid.innerHTML = p.varietyDetails
        .map(
          (v) => `
          <button type="button" class="variety-picker-card" data-pick-variety="${v.id}">
            <div class="variety-picker-media">
              <img src="${v.pickerImage || v.image}" alt="${v.name}" />
            </div>
            <div class="variety-picker-body">
              <div class="variety-picker-top">
                <h3>${v.name}</h3>
                <span class="variety-picker-tag">${v.tag}</span>
              </div>
              ${v.aka ? `<span class="variety-picker-aka">${v.aka}</span>` : ""}
              <p>${v.shortDesc}</p>
              <div class="variety-picker-cta">
                ${v.price ? `<span class="variety-picker-price">${v.price}</span>` : `<span></span>`}
                <span class="variety-picker-cta-link">View Details ${ICONS.arrowRight}</span>
              </div>
            </div>
          </button>
        `
        )
        .join("");
      modalEl.classList.add("varieties-mode");
    };

    const showDetailView = (p, variety) => {
      currentProduct = p;
      modalEl.classList.remove("varieties-mode");
      const priceBox = document.getElementById("modal-price-box");
      const akaEl = document.getElementById("modal-aka");
      if (variety) {
        inVarietyDetail = true;
        backBtn.textContent = `← All ${p.name} Categories`;
        backBtn.classList.add("visible");
        document.getElementById("modal-img").src = variety.image;
        document.getElementById("modal-img").alt = variety.name;
        document.getElementById("modal-category").textContent = `${p.name} · ${variety.tag}`;
        document.getElementById("modal-title").textContent = variety.name;
        if (akaEl) {
          akaEl.textContent = variety.aka || "";
          akaEl.classList.toggle("visible", Boolean(variety.aka));
        }
        document.getElementById("modal-desc").textContent = variety.fullDesc;
        if (variety.price) {
          document.getElementById("modal-price-label").textContent = variety.name;
          document.getElementById("modal-price-value").textContent = variety.price;
          document.getElementById("modal-price-note").textContent = `* ${variety.priceNote || ""}`;
          priceBox.classList.add("visible");
        } else {
          priceBox.classList.remove("visible");
        }
        renderSpecRows([
          { label: "Origin", value: variety.origin },
          { label: "Product Form", value: variety.form },
          { label: "Typical Applications", value: variety.uses },
          { label: "Packaging Formats", value: variety.packaging },
          { label: "Shipping Options", value: variety.shipment }
        ]);
        document.getElementById("modal-rfq").href = `contact.html?product=${encodeURIComponent(variety.name)}`;
        document.getElementById("modal-wa").href = `https://api.whatsapp.com/send?phone=${D.company.whatsappNumber}&text=${encodeURIComponent(`Hi Shastika Global Impex, I would like a detailed export quote for ${variety.name} (${variety.price || "indicative"}).`)}`;
      } else {
        inVarietyDetail = false;
        backBtn.classList.remove("visible");
        document.getElementById("modal-img").src = p.image;
        document.getElementById("modal-img").alt = p.name;
        document.getElementById("modal-category").textContent = `${p.category} · ${p.grade}`;
        document.getElementById("modal-title").textContent = p.name;
        if (akaEl) {
          akaEl.textContent = p.aka || "";
          akaEl.classList.toggle("visible", Boolean(p.aka));
        }
        document.getElementById("modal-desc").textContent = p.fullDesc;
        if (p.price) {
          document.getElementById("modal-price-label").textContent = p.name;
          document.getElementById("modal-price-value").textContent = p.price;
          document.getElementById("modal-price-note").textContent = `* ${p.priceNote || ""}`;
          priceBox.classList.add("visible");
          renderSpecRows([
            { label: "Origin", value: p.origin },
            { label: "Packaging Formats", value: p.packaging },
            { label: "Shipping Options", value: p.shipment }
          ]);
          document.getElementById("modal-wa").href = `https://api.whatsapp.com/send?phone=${D.company.whatsappNumber}&text=${encodeURIComponent(`Hi Shastika Global Impex, I would like a detailed export quote for ${p.name} (${p.price}).`)}`;
        } else {
          priceBox.classList.remove("visible");
          renderSpecRows([
            { label: "Origin", value: p.origin },
            { label: "Varieties", value: p.varieties.join(", ") },
            { label: "Packaging Formats", value: p.packaging },
            { label: "Shipping Options", value: p.shipment },
            { label: "Pricing & Lead Time", value: "Available on RFQ (FOB / CIF tailored per port)" }
          ]);
          document.getElementById("modal-wa").href = `https://api.whatsapp.com/send?phone=${D.company.whatsappNumber}&text=${encodeURIComponent(`Hi Shastika Global Impex, I would like pricing and export specs for ${p.name}.`)}`;
        }
        document.getElementById("modal-rfq").href = `contact.html?product=${encodeURIComponent(p.name)}`;
      }
    };

    wrap.addEventListener("click", (e) => {
      if (e.target === wrap) closeModal();
      const pick = e.target.closest("[data-pick-variety]");
      if (pick && currentProduct && currentProduct.varietyDetails) {
        const v = currentProduct.varietyDetails.find((item) => item.id === pick.dataset.pickVariety);
        if (v) showDetailView(currentProduct, v);
      }
    });
    backBtn.addEventListener("click", () => {
      if (currentProduct && currentProduct.varietyDetails) {
        showVarietyPicker(currentProduct);
      }
    });
    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && wrap.classList.contains("open")) {
        if (inVarietyDetail && currentProduct && currentProduct.varietyDetails) {
          showVarietyPicker(currentProduct);
        } else {
          closeModal();
        }
      }
    });

    window.openProductModal = function (productId, varietyName) {
      const p = D.products.find((item) => item.id === productId);
      if (!p) return;
      if (Array.isArray(p.varietyDetails) && p.varietyDetails.length > 0) {
        if (varietyName) {
          const v = p.varietyDetails.find((item) => item.name === varietyName);
          showDetailView(p, v || null);
        } else {
          showVarietyPicker(p);
        }
      } else {
        showDetailView(p, null);
      }
      wrap.classList.add("open");
      document.body.style.overflow = "hidden";
    };

    document.addEventListener("click", (e) => {
      const chipBtn = e.target.closest("button.variety-chip[data-variety-name]");
      if (chipBtn) {
        e.stopPropagation();
        window.openProductModal(chipBtn.dataset.productId, chipBtn.dataset.varietyName);
        return;
      }
      if (e.target.closest("a.variety-chip")) return;
      const card = e.target.closest("[data-product-id]");
      if (card) {
        window.openProductModal(card.dataset.productId);
      }
    });
    document.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-product-id]")) {
        e.preventDefault();
        window.openProductModal(e.target.dataset.productId, e.target.dataset.varietyName);
      }
    });
  }

  function renderProductsSections() {
    const featuredMount = document.getElementById("featured-products-grid");
    if (featuredMount) {
      featuredMount.innerHTML = D.products
        .filter((p) => p.featured)
        .map(renderProductCard)
        .join("");
    }

    const catalogMount = document.getElementById("catalog-products-grid");
    const filterBar = document.getElementById("catalog-filter-bar");
    if (catalogMount) {
      const renderList = (cat) => {
        const list = cat === "All" ? D.products : D.products.filter((p) => p.category === cat);
        catalogMount.innerHTML = list.map(renderProductCard).join("");
      };
      renderList("All");

      if (filterBar) {
        const categories = ["All", "Coconut", "Fruits", "Vegetables"];
        filterBar.innerHTML = categories
          .map((cat) => `<button type="button" class="filter-btn ${cat === "All" ? "active" : ""}" data-filter="${cat}">${cat}</button>`)
          .join("");
        filterBar.addEventListener("click", (e) => {
          const btn = e.target.closest(".filter-btn");
          if (!btn) return;
          filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          renderList(btn.dataset.filter);
        });
      }
    }
  }

  function renderGallery() {
    const mount = document.getElementById("gallery-grid");
    const filterBar = document.getElementById("gallery-filter-bar");
    if (!mount || !D.gallery) return;

    const renderList = (cat) => {
      const list = cat === "All" ? D.gallery : D.gallery.filter((g) => g.category === cat);
      mount.innerHTML = list
        .map(
          (g) => `
          <figure class="gallery-card" style="margin:0;">
            <img src="${g.image}" alt="${g.title}" loading="lazy" />
            <figcaption class="gallery-card-body">
              <div class="product-origin">${g.category}</div>
              <h3>${g.title}</h3>
              <p>${g.note}</p>
            </figcaption>
          </figure>
        `
        )
        .join("");
    };
    renderList("All");

    if (filterBar) {
      const cats = ["All", ...new Set(D.gallery.map((g) => g.category))];
      filterBar.innerHTML = cats
        .map((c) => `<button type="button" class="filter-btn ${c === "All" ? "active" : ""}" data-gfilter="${c}">${c}</button>`)
        .join("");
      filterBar.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderList(btn.dataset.gfilter);
      });
    }
  }

  function renderCredentials() {
    const mount = document.getElementById("credentials-grid");
    if (!mount) return;
    mount.innerHTML = D.credentials
      .map(
        (item) => `
        <div class="credential-item">
          <span class="credential-label">${item.label}</span>
          <span class="credential-detail">${item.detail}</span>
        </div>
      `
      )
      .join("");
  }

  function renderAdvantages() {
    const mount = document.getElementById("advantages-grid");
    if (!mount) return;
    const limit = Number(mount.dataset.limit || D.whyChooseUs.length);
    mount.innerHTML = D.whyChooseUs
      .slice(0, limit)
      .map(
        (item) => `
        <div class="advantage-card">
          <div class="advantage-icon">${ICONS[item.icon] || ICONS.shield}</div>
          <span class="advantage-meta">${item.number} · ${item.subtitle}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      `
      )
      .join("");
  }

  function renderProcess() {
    const mount = document.getElementById("process-grid");
    if (!mount) return;
    const limit = Number(mount.dataset.limit || D.processSteps.length);
    mount.innerHTML = D.processSteps
      .slice(0, limit)
      .map(
        (step) => `
        <div class="process-card">
          <span class="process-num">STAGE ${step.step}</span>
          <h3>${step.title}</h3>
          <p>${step.description}</p>
        </div>
      `
      )
      .join("");
  }

  function renderLeaders() {
    const mount = document.getElementById("leaders-grid");
    if (!mount) return;
    mount.innerHTML = D.leaders
      .map(
        (leader, idx) => `
        <article class="leader-card" data-open-leadership="${idx}" role="button" tabindex="0" aria-label="Open profile for ${leader.name}">
          <div class="leader-photo">
            <img src="${leader.image}" alt="${leader.name}, ${leader.role}" />
          </div>
          <div class="leader-body">
            <span class="leader-role">${leader.role}</span>
            <h3>${leader.name}</h3>
            <blockquote class="leader-quote">&ldquo;${leader.quote}&rdquo;</blockquote>
            <p class="leader-bio">${leader.bio}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderDocuments() {
    const mount = document.getElementById("documents-table");
    if (!mount) return;
    const head = `
      <div class="doc-row doc-head">
        <span>Ref</span>
        <span>Document</span>
        <span>Issuing Authority</span>
        <span>Export Purpose</span>
      </div>
    `;
    const rows = D.documents
      .map(
        (d) => `
        <div class="doc-row">
          <span class="mono" style="color:var(--ink-muted); font-size:12.5px;">${d.code}</span>
          <span class="doc-title">${d.title}</span>
          <span class="doc-auth">${d.authority}</span>
          <span class="doc-desc">${d.description}</span>
        </div>
      `
      )
      .join("");
    mount.innerHTML = head + rows;
  }

  function renderFaqs() {
    const mount = document.getElementById("faq-list");
    if (!mount) return;
    mount.innerHTML = D.faqs
      .map(
        (faq, idx) => `
        <div class="faq-item ${idx === 0 ? "open" : ""}">
          <button type="button" class="faq-question" aria-expanded="${idx === 0}">
            <span>${faq.question}</span>
            <span class="faq-icon">${ICONS.plus}</span>
          </button>
          <div class="faq-answer">${faq.answer}</div>
        </div>
      `
      )
      .join("");

    mount.addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-question");
      if (!btn) return;
      const item = btn.closest(".faq-item");
      const willOpen = !item.classList.contains("open");
      mount.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("open");
        el.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  }

  function setupRfqForm() {
    const form = document.getElementById("rfq-form");
    if (!form) return;

    const params = new URLSearchParams(window.location.search);
    const productParam = params.get("product");
    const productSelect = document.getElementById("rfq-product");
    if (productSelect) {
      D.products.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.name;
        opt.textContent = p.name;
        productSelect.appendChild(opt);
        if (p.varieties.length > 1) {
          p.varieties.forEach((v) => {
            const vopt = document.createElement("option");
            vopt.value = v;
            vopt.textContent = `${p.name} — ${v}`;
            productSelect.appendChild(vopt);
          });
        }
      });
      const mixed = document.createElement("option");
      mixed.value = "Multiple / Mixed Container";
      mixed.textContent = "Multiple / Mixed Container";
      productSelect.appendChild(mixed);
      if (productParam) productSelect.value = productParam;
    }

    const status = document.getElementById("rfq-status");
    const waBtn = document.getElementById("rfq-whatsapp-btn");

    const buildSummary = () => {
      const data = new FormData(form);
      return [
        `Export Inquiry — Shastika Global Impex`,
        `Name: ${data.get("name") || ""}`,
        `Company: ${data.get("company") || "N/A"}`,
        `Email: ${data.get("email") || ""}`,
        `Phone / WhatsApp: ${data.get("phone") || ""}`,
        `Product: ${data.get("product") || ""}`,
        `Shipment Mode: ${data.get("shipment") || ""}`,
        `Destination Port / Country: ${data.get("destination") || ""}`,
        `Requirements: ${data.get("message") || "Requesting FOB / CIF quotation."}`
      ].join("\n");
    };

    if (waBtn) {
      waBtn.addEventListener("click", () => {
        if (!form.reportValidity()) return;
        const text = buildSummary();
        window.open(
          `https://wa.me/${D.company.whatsappNumber}?text=${encodeURIComponent(text)}`,
          "_blank",
          "noopener,noreferrer"
        );
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const summary = buildSummary();
      const subject = `RFQ: ${new FormData(form).get("product")} — ${new FormData(form).get("destination")}`;
      const mailto = `mailto:${D.company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
      if (status) {
        status.innerHTML = `<strong>Inquiry prepared for ${D.company.email}.</strong> Your default email client should open shortly. You can also send this inquiry directly via <a href="https://wa.me/${D.company.whatsappNumber}?text=${encodeURIComponent(summary)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline; font-weight:600;">WhatsApp Export Desk</a>.`;
        status.classList.add("visible");
      }
      window.location.href = mailto;
    });
  }

  function setupShowcaseTabs() {
    const tabWrap = document.getElementById("showcase-tabs");
    if (!tabWrap) return;

    const views = {
      sourcing: {
        img: "assets/erode-farm.jpg",
        alt: "Coconut groves and agricultural farmland in Erode, Tamil Nadu",
        title: "Direct Farm Sourcing",
        desc: "Partnering directly with certified farms across Erode and Tamil Nadu to harvest peak-maturity produce with full traceability.",
        cta: "Explore About",
        href: "about.html"
      },
      packaging: {
        img: "assets/packhouse.jpg",
        alt: "Modern food-safe export packhouse and ventilated corrugated cartons",
        title: "Export Grading & Packaging",
        desc: "Eco-friendly mesh bags, ventilated master cartons, heavy-duty crates, and vacuum-packed protection inserts built for ocean transit.",
        cta: "View Process",
        href: "process.html"
      },
      shipping: {
        img: "assets/port-logistics.jpg",
        alt: "Normal and refrigerated reefer containers at maritime port terminal",
        title: "Normal & Reefer Sea Freight",
        desc: "FCL normal and reefer container shipping (Reefer for Banana, Tomato & Watermelon; Normal for all other products), backed by Phytosanitary Certificates, Certificate of Origin, and complete customs documentation.",
        cta: "View Compliance",
        href: "certifications.html"
      }
    };

    const imgEl = document.getElementById("showcase-img");
    const titleEl = document.getElementById("showcase-title");
    const descEl = document.getElementById("showcase-desc");
    const ctaEl = document.getElementById("showcase-cta");

    tabWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-showcase]");
      if (!btn) return;
      const v = views[btn.dataset.showcase];
      if (!v) return;
      tabWrap.querySelectorAll(".showcase-tab").forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      imgEl.src = v.img;
      imgEl.alt = v.alt;
      titleEl.textContent = v.title;
      descEl.textContent = v.desc;
      ctaEl.textContent = v.cta;
      ctaEl.href = v.href;
    });
  }

  function setupLeadershipNotchModal() {
    if (document.getElementById("leader-notch-backdrop")) return;

    const cardsHtml = D.leaders
      .map(
        (leader, idx) => `
        <article class="notch-person-card ${idx === 1 ? "lime" : ""}" data-select-leader="${idx}" role="button" tabindex="0" aria-label="View ${leader.name} profile">
          <div class="notch-person-photo">
            <img src="${leader.image}" alt="${leader.name}, ${leader.role}" />
          </div>
          <div class="notch-person-meta">
            <div class="notch-person-quote">&ldquo;${leader.quote}&rdquo;</div>
            <div class="notch-person-name">${leader.name}</div>
            <div class="notch-person-role">${leader.role}</div>
            <span class="notch-person-hint">Click to view profile ${ICONS.arrowRight}</span>
          </div>
        </article>
      `
      )
      .join("");

    const wrap = document.createElement("div");
    wrap.id = "leader-notch-backdrop";
    wrap.className = "leader-notch-backdrop";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-label", "Shastika Global Impex Leadership");
    wrap.innerHTML = `
      <div class="leader-notch-card" id="leader-notch-card">
        <button type="button" class="leader-notch-back" id="leader-notch-back" aria-label="Back to both leaders">&larr; All Leaders</button>
        <div class="water-notch-pill" id="leader-notch-pill"><span class="eyebrow-dot"></span> Leadership · Shastika Global</div>
        <button type="button" class="leader-notch-close" id="leader-notch-close" aria-label="Close leadership view">
          ${ICONS.close}
        </button>
        <div class="leader-notch-body">
          <div class="leader-notch-head">
            <h2>The minds behind <span class="tone-earth">Shastika Global Impex</span> Private Limited.</h2>
            <p>Select either leader to open their individual profile card.</p>
          </div>
          <div class="leader-notch-grid">
            ${cardsHtml}
          </div>
          <div class="leader-notch-single" id="leader-notch-single">
            <div class="single-leader-photo">
              <img id="single-leader-img" src="" alt="" />
            </div>
            <div class="single-leader-info">
              <span class="eyebrow-pill" style="align-self:flex-start; margin-bottom:2px;"><span class="eyebrow-dot"></span> <span id="single-leader-role"></span></span>
              <h2 id="single-leader-name"></h2>
              <blockquote class="single-leader-quote" id="single-leader-quote"></blockquote>
              <p class="single-leader-bio" id="single-leader-bio"></p>
              <div class="leader-notch-actions" style="margin-top:8px;">
                <a href="contact.html" class="btn btn-dark btn-sm">Request a Quote ${ICONS.arrowRight}</a>
                <a href="mailto:${D.company.email}" class="btn btn-secondary btn-sm">Email Export Desk</a>
                <a id="single-leader-wa" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-olive btn-sm">WhatsApp</a>
              </div>
            </div>
          </div>
          <div class="leader-notch-footer">
            <span>Direct Export Desk: <strong>${D.company.email}</strong> &middot; ${D.company.phoneDisplay}</span>
            <div class="leader-notch-actions">
              <a href="leadership.html" class="btn btn-secondary btn-sm">Full Leadership Page</a>
              <a href="contact.html" class="btn btn-dark btn-sm">Get a Quote ${ICONS.arrowRight}</a>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    const cardEl = document.getElementById("leader-notch-card");
    const pillEl = document.getElementById("leader-notch-pill");

    const showOverview = () => {
      cardEl.classList.remove("single-mode");
      pillEl.innerHTML = `<span class="eyebrow-dot"></span> Leadership · Shastika Global`;
    };

    const showSingleLeader = (idx) => {
      const leader = D.leaders[idx];
      if (!leader) return showOverview();
      document.getElementById("single-leader-img").src = leader.image;
      document.getElementById("single-leader-img").alt = `${leader.name}, ${leader.role}`;
      document.getElementById("single-leader-role").textContent = leader.role;
      document.getElementById("single-leader-name").textContent = leader.name;
      document.getElementById("single-leader-quote").textContent = `“${leader.quote}”`;
      document.getElementById("single-leader-bio").textContent = leader.bio;
      document.getElementById("single-leader-wa").href = `https://api.whatsapp.com/send?phone=${D.company.whatsappNumber}&text=${encodeURIComponent(`Hi ${leader.name}, I would like to connect regarding agricultural exports with Shastika Global Impex.`)}`;
      pillEl.innerHTML = `<span class="eyebrow-dot"></span> ${leader.role}`;
      cardEl.classList.add("single-mode");
    };

    const closeNotch = () => {
      wrap.classList.remove("open");
    };

    window.openLeadershipModal = (focusIdx) => {
      if (typeof focusIdx === "number" && D.leaders[focusIdx]) {
        showSingleLeader(focusIdx);
      } else {
        showOverview();
      }
      wrap.classList.add("open");
    };

    document.getElementById("leader-notch-back").addEventListener("click", showOverview);
    wrap.addEventListener("click", (e) => {
      if (e.target === wrap) closeNotch();
      const selectCard = e.target.closest("[data-select-leader]");
      if (selectCard) {
        showSingleLeader(Number(selectCard.dataset.selectLeader));
      }
    });
    document.getElementById("leader-notch-close").addEventListener("click", closeNotch);
    document.addEventListener("keydown", (e) => {
      if (!wrap.classList.contains("open")) return;
      if (e.key === "Escape") {
        if (cardEl.classList.contains("single-mode")) {
          showOverview();
        } else {
          closeNotch();
        }
      }
      if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-select-leader]")) {
        e.preventDefault();
        showSingleLeader(Number(e.target.dataset.selectLeader));
      }
    });

    // Intercept clicks on Leadership links in navbar/drawer/footer to open the 80% water-notch card
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href="leadership.html"]');
      if (link && !link.closest(".leader-notch-card")) {
        e.preventDefault();
        const drawer = document.getElementById("mobile-drawer");
        const toggle = document.getElementById("menu-toggle");
        if (drawer && drawer.classList.contains("open")) {
          drawer.classList.remove("open");
          drawer.setAttribute("aria-hidden", "true");
          if (toggle) {
            toggle.setAttribute("aria-expanded", "false");
            toggle.innerHTML = ICONS.menu;
          }
          document.body.style.overflow = "";
        }
        window.openLeadershipModal();
        return;
      }

      const cardTrigger = e.target.closest("[data-open-leadership]");
      if (cardTrigger) {
        const idx = cardTrigger.dataset.openLeadership !== "" ? Number(cardTrigger.dataset.openLeadership) : undefined;
        window.openLeadershipModal(Number.isNaN(idx) ? undefined : idx);
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-open-leadership]")) {
        e.preventDefault();
        const idx = e.target.dataset.openLeadership !== "" ? Number(e.target.dataset.openLeadership) : undefined;
        window.openLeadershipModal(Number.isNaN(idx) ? undefined : idx);
      }
    });
  }

  function setupProgramSelection() {
    const grid = document.getElementById("program-grid");
    const indicator = document.getElementById("program-indicator");
    if (!grid || !indicator) return;

    const cards = Array.from(grid.querySelectorAll("[data-program-card]"));
    if (!cards.length) return;

    let selectedCard = grid.querySelector(".program-card.is-selected") || cards[1] || cards[0];
    let activeCard = selectedCard;

    const positionIndicator = (target, instant) => {
      if (!target) return;
      const gridRect = grid.getBoundingClientRect();
      const cardRect = target.getBoundingClientRect();
      const x = cardRect.left - gridRect.left;
      const y = cardRect.top - gridRect.top;

      if (instant) {
        const prev = indicator.style.transition;
        indicator.style.transition = "none";
        indicator.style.width = `${cardRect.width}px`;
        indicator.style.height = `${cardRect.height}px`;
        indicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        indicator.offsetHeight; // force reflow before restoring transition
        indicator.style.transition = prev;
      } else {
        indicator.style.width = `${cardRect.width}px`;
        indicator.style.height = `${cardRect.height}px`;
        indicator.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      indicator.classList.add("ready");
    };

    const setActive = (target, instant) => {
      activeCard = target;
      cards.forEach((c) => c.classList.toggle("is-active", c === target));
      positionIndicator(target, instant);
    };

    const selectCard = (target) => {
      selectedCard = target;
      cards.forEach((c) => {
        const isSel = c === target;
        c.classList.toggle("is-selected", isSel);
        c.setAttribute("aria-pressed", String(isSel));
      });
      setActive(target, false);
    };

    cards.forEach((card) => {
      card.addEventListener("pointerenter", () => setActive(card, false));
      card.addEventListener("focusin", () => setActive(card, false));
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) {
          selectCard(card);
          return;
        }
        selectCard(card);
      });
      card.addEventListener("keydown", (e) => {
        if ((e.key === "Enter" || e.key === " ") && e.target === card) {
          e.preventDefault();
          selectCard(card);
        }
      });
    });

    grid.addEventListener("pointerleave", () => setActive(selectedCard, false));
    grid.addEventListener("focusout", (e) => {
      if (!grid.contains(e.relatedTarget)) {
        setActive(selectedCard, false);
      }
    });

    const syncLayout = () => positionIndicator(activeCard, true);
    requestAnimationFrame(() => setActive(selectedCard, true));
    window.addEventListener("resize", syncLayout);
    if (window.ResizeObserver) {
      new ResizeObserver(syncLayout).observe(grid);
    }
  }

  function setupCopyButtons() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy-id]");
      if (!btn) return;
      const val = btn.dataset.copyId;
      if (!val) return;

      const markCopied = () => {
        const orig = btn.textContent;
        btn.textContent = "Copied";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove("copied");
        }, 1600);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(markCopied).catch(markCopied);
      } else {
        const ta = document.createElement("textarea");
        ta.value = val;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (_) {}
        document.body.removeChild(ta);
        markCopied();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    setupProductModal();
    setupLeadershipNotchModal();
    setupShowcaseTabs();
    setupProgramSelection();
    setupCopyButtons();
    renderProductsSections();
    renderGallery();
    renderCredentials();
    renderAdvantages();
    renderProcess();
    renderLeaders();
    renderDocuments();
    renderFaqs();
    setupRfqForm();
  });
})();
