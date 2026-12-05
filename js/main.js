/**
 * Nextocore Interactive Scripts
 */
(function () {
  "use strict";

  const root = document.documentElement;

  /* Smooth scroll to absolute top for #top links (prevents sticky header clipping) */
  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------------
     1. Dual Theme Toggle (Dark Default + Crisp Light)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("nextocore-theme-v2", next);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function setMobileMenu(open) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileDrawer.classList.toggle("open", open);
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.contains("open");
      setMobileMenu(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenu(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Hero Dual-Engine Console Switcher
     ------------------------------------------------------------------------ */
  const consoleTabs = document.querySelectorAll(".console-tab");
  const engineClient = document.getElementById("engine-client");
  const engineProduct = document.getElementById("engine-product");

  consoleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.engine;
      consoleTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (engineClient && engineProduct) {
        engineClient.classList.toggle("active", target === "client");
        engineProduct.classList.toggle("active", target === "product");
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. Subtle Interactive Hero Architecture Mesh Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("hero-mesh");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let nodes = [];
    const pointer = { x: -9999, y: -9999 };

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
      const count = Math.min(46, Math.max(20, Math.floor((width * height) / 26000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        r: Math.random() * 1.8 + 1.2
      }));
    }

    function drawMesh() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const isLight = root.getAttribute("data-theme") === "light";
      const nodeColor = isLight ? "rgba(79, 70, 229, 0.45)" : "rgba(56, 189, 248, 0.5)";
      const lineBase = isLight ? "79, 70, 229" : "99, 102, 241";

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * (isLight ? 0.16 : 0.24);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        const pdx = n.x - pointer.x;
        const pdy = n.y - pointer.y;
        const pdist = Math.hypot(pdx, pdy);
        if (pdist < 160) {
          const alpha = (1 - pdist / 160) * 0.35;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      }

      requestAnimationFrame(drawMesh);
    }

    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });

    canvas.parentElement.addEventListener("mouseleave", () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    drawMesh();
  }

  /* ------------------------------------------------------------------------
     5. Proprietary Products Rendering, Filtering & Modal
     ------------------------------------------------------------------------ */
  const productsGrid = document.getElementById("products-grid");
  const filterButtons = document.querySelectorAll("#product-filters .filter-pill");
  const productModal = document.getElementById("product-modal");
  const modalContent = document.getElementById("modal-content");
  const modalClose = document.getElementById("modal-close");
  const products = Array.isArray(window.NEXTOCORE_PRODUCTS) ? window.NEXTOCORE_PRODUCTS : [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderProducts(filter = "all") {
    if (!productsGrid) return;
    const filtered =
      filter === "all" ? products : products.filter((p) => p.category === filter);

    productsGrid.innerHTML = filtered
      .map(
        (product) => `
      <article class="product-card" data-category="${escapeHtml(product.category)}">
        <div class="product-visual">
          <div class="product-visual-top">
            <span class="product-status-badge">${escapeHtml(product.status)}</span>
            <span class="mono-label muted-label">${escapeHtml(product.deployment)}</span>
          </div>
          <div class="product-mockup-bars" aria-hidden="true">
            <div class="mock-widget">
              <div class="mock-line accent"></div>
              <div class="mock-line"></div>
              <div class="mock-line short"></div>
            </div>
            <div class="mock-widget">
              <div class="mock-line"></div>
              <div class="mock-line accent"></div>
            </div>
          </div>
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span class="product-category mono-label">${escapeHtml(product.categoryLabel)}</span>
            <span class="product-price">${escapeHtml(product.price)}</span>
          </div>
          <h3>${escapeHtml(product.name)}</h3>
          <p class="product-tagline">${escapeHtml(product.tagline)}</p>
          <ul class="product-highlights">
            ${product.highlights.map((item) => `<li>✓ ${escapeHtml(item)}</li>`).join("")}
          </ul>
          <div class="product-actions">
            <button type="button" class="btn btn-secondary" data-view-product="${escapeHtml(product.id)}">
              View Details
            </button>
            <button type="button" class="btn btn-primary" data-demo-product="${escapeHtml(product.name)}">
              Request Demo
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function openProductModal(productId) {
    const product = products.find((p) => p.id === productId);
    if (!product || !productModal || !modalContent) return;

    modalContent.innerHTML = `
      <div class="modal-meta">
        <span class="product-status-badge">${escapeHtml(product.status)}</span>
        <span class="mono-label muted-label">${escapeHtml(product.categoryLabel)} · ${escapeHtml(product.price)}</span>
      </div>
      <h3 id="modal-title">${escapeHtml(product.name)}</h3>
      <p class="modal-desc">${escapeHtml(product.description)}</p>
      <div class="mono-label muted-label">KEY CAPABILITIES</div>
      <div class="modal-feature-grid">
        ${product.features.map((f) => `<div class="modal-feature-item">✓ ${escapeHtml(f)}</div>`).join("")}
      </div>
      <div class="modal-footer-actions">
        <button type="button" class="btn btn-primary" data-modal-demo="${escapeHtml(product.name)}">
          Request Demo / License →
        </button>
        <span class="mono-label muted-label" style="align-self:center;">Deployment: ${escapeHtml(product.deployment)}</span>
      </div>
    `;

    productModal.classList.add("open");
    productModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
    if (!productModal) return;
    productModal.classList.remove("open");
    productModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  renderProducts("all");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.filter);
    });
  });

  if (productsGrid) {
    productsGrid.addEventListener("click", (e) => {
      const viewBtn = e.target.closest("[data-view-product]");
      if (viewBtn) {
        openProductModal(viewBtn.dataset.viewProduct);
        return;
      }
      const demoBtn = e.target.closest("[data-demo-product]");
      if (demoBtn) {
        window.location.href = `contact.html?mode=product&product=${encodeURIComponent(demoBtn.dataset.demoProduct)}`;
      }
    });
  }

  /* Home Page Bento Product Spotlight Switcher */
  const bentoTabsWrap = document.getElementById("bento-product-tabs");
  const bentoStage = document.getElementById("bento-product-stage");

  function renderBentoProduct(idx) {
    const product = products[idx];
    if (!product || !bentoStage) return;
    bentoStage.innerHTML = `
      <div class="bento-product-meta">
        <span class="mono-label" style="color:var(--accent-indigo);">${escapeHtml(product.categoryLabel)}</span>
        <span class="product-price">${escapeHtml(product.price)}</span>
      </div>
      <strong>${escapeHtml(product.name)}</strong>
      <p>${escapeHtml(product.tagline)}</p>
      <a href="contact.html?mode=product&product=${encodeURIComponent(product.name)}" class="mini-action" style="margin-top:auto;">
        Request Demo for ${escapeHtml(product.name)} →
      </a>
    `;
  }

  if (bentoTabsWrap && bentoStage && products.length) {
    bentoTabsWrap.innerHTML = products
      .map(
        (p, idx) => `
      <button type="button" class="bento-tab ${idx === 0 ? "active" : ""}" role="tab" aria-selected="${idx === 0}" data-bento-idx="${idx}">
        ${escapeHtml(p.name)}
      </button>
    `
      )
      .join("");
    renderBentoProduct(0);

    bentoTabsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-bento-idx]");
      if (!btn) return;
      const idx = Number(btn.dataset.bentoIdx || 0);
      bentoTabsWrap.querySelectorAll(".bento-tab").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderBentoProduct(idx);
    });
  }

  if (productModal) {
    productModal.addEventListener("click", (e) => {
      if (e.target === productModal) closeProductModal();
      const modalDemoBtn = e.target.closest("[data-modal-demo]");
      if (modalDemoBtn) {
        closeProductModal();
        window.location.href = `contact.html?mode=product&product=${encodeURIComponent(modalDemoBtn.dataset.modalDemo)}`;
      }
    });
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeProductModal);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && productModal && productModal.classList.contains("open")) {
      closeProductModal();
    }
  });

  /* ------------------------------------------------------------------------
     6. Engineering Process Interactive Switcher
     ------------------------------------------------------------------------ */
  const processStepsData = [
    {
      badge: "STEP 01 · ARCHITECTURE FIRST",
      title: "Discovery, Scope & Technical Blueprint",
      description:
        "We align on business outcomes, user personas, and core system architecture before writing a single line of production code—preventing costly pivots midway.",
      deliverables: [
        { title: "System Architecture Map", desc: "Database schema, API contracts & cloud topology" },
        { title: "Milestone Roadmap", desc: "Clear sprint breakdown with realistic launch dates" },
        { title: "Risk & Security Review", desc: "Compliance, auth model & scale bottlenecks" },
        { title: "Transparent Estimate", desc: "Fixed milestone or dedicated sprint pricing" }
      ]
    },
    {
      badge: "STEP 02 · DESIGN & VALIDATION",
      title: "UI/UX Design & Interactive Prototyping",
      description:
        "Our designers translate complex workflows into clean, intuitive interfaces and clickable Figma prototypes so you experience the product early.",
      deliverables: [
        { title: "User Flow Wireframes", desc: "Friction-free onboarding and core task paths" },
        { title: "Clickable Figma Prototype", desc: "Test screens with stakeholders before dev starts" },
        { title: "Design Token System", desc: "Reusable dark/light components & typography" },
        { title: "Responsive Breakpoints", desc: "Pixel-accurate layouts from mobile to desktop" }
      ]
    },
    {
      badge: "STEP 03 · AGILE DELIVERY",
      title: "Full-Stack Engineering in 2-Week Sprints",
      description:
        "Senior engineers ship clean, modular code into a live staging environment every sprint, backed by automated testing and pull-request reviews.",
      deliverables: [
        { title: "Live Staging Previews", desc: "Inspect real working features every two weeks" },
        { title: "Clean Git Repositories", desc: "Well-documented codebase with CI pipelines" },
        { title: "Automated QA & Tests", desc: "API, integration & end-to-end verification" },
        { title: "Direct Slack / Call Sync", desc: "Zero middlemen—talk directly with builders" }
      ]
    },
    {
      badge: "STEP 04 · LAUNCH & BEYOND",
      title: "Cloud Hardening, Release & Continuous Scale",
      description:
        "We orchestrate zero-downtime production rollouts, configure observability alerts, and transfer 100% of IP—with optional ongoing support or team handover.",
      deliverables: [
        { title: "Production Cloud Setup", desc: "Auto-scaling, SSL, CDN & encrypted backups" },
        { title: "Observability & Alerts", desc: "Real-time uptime, error & latency dashboards" },
        { title: "100% IP & Code Handover", desc: "Full ownership of source code & infra scripts" },
        { title: "Post-Launch Retainer", desc: "Optional SLA support & feature iterations" }
      ]
    }
  ];

  const processButtons = document.querySelectorAll(".process-step");
  const processDetail = document.getElementById("process-detail");

  function renderProcessStep(index) {
    const item = processStepsData[index];
    if (!item || !processDetail) return;

    processDetail.innerHTML = `
      <div>
        <span class="mono-label" style="color:var(--accent-cyan);">${escapeHtml(item.badge)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </div>
      <div class="detail-deliverables">
        ${item.deliverables
          .map(
            (d) => `
          <div class="deliverable-box">
            <strong>${escapeHtml(d.title)}</strong>
            <span>${escapeHtml(d.desc)}</span>
          </div>`
          )
          .join("")}
      </div>
    `;
  }

  renderProcessStep(0);

  processButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const stepIdx = Number(btn.dataset.step || 0);
      processButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderProcessStep(stepIdx);
    });
  });

  /* ------------------------------------------------------------------------
     7. Contact Form Tabs, Prefill Helpers & Validation
     ------------------------------------------------------------------------ */
  const inquiryTabs = document.querySelectorAll(".inquiry-tab");
  const inquiryTypeInput = document.getElementById("inquiry-type");
  const topicLabel = document.getElementById("topic-label");
  const projectFocusSelect = document.getElementById("project-focus");
  const detailsTextarea = document.getElementById("project-details");
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  const clientOptions = [
    "Custom Web & SaaS Development",
    "Mobile Apps (iOS & Android)",
    "Cloud, DevOps & Cybersecurity",
    "UI/UX & Product Design",
    "Full Product Team (Multiple)",
    "Other"
  ];

  const productOptions = [
    ...products.map((p) => `${p.name} (${p.categoryLabel})`),
    "Enterprise / Custom Product Licensing"
  ];

  function setInquiryMode(mode) {
    const isProduct = mode === "product";
    inquiryTabs.forEach((t) => {
      const active = t.dataset.tab === mode;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });

    if (inquiryTypeInput) {
      inquiryTypeInput.value = isProduct ? "Product Demo / License" : "Client Project";
    }
    if (topicLabel) {
      topicLabel.textContent = isProduct ? "Product of Interest" : "Primary Service";
    }
    if (projectFocusSelect) {
      const list = isProduct ? productOptions : clientOptions;
      projectFocusSelect.innerHTML = list
        .map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
        .join("");
    }
  }

  function prefillContactForm(mode, messageText, focusValue) {
    setInquiryMode(mode);
    if (focusValue && projectFocusSelect) {
      const match = Array.from(projectFocusSelect.options).find(
        (o) => o.value === focusValue || o.value.startsWith(focusValue)
      );
      if (match) projectFocusSelect.value = match.value;
    }
    if (detailsTextarea && messageText) {
      detailsTextarea.value = messageText;
    }
  }

  inquiryTabs.forEach((tab) => {
    tab.addEventListener("click", () => setInquiryMode(tab.dataset.tab));
  });

  if (contactForm) {
    const params = new URLSearchParams(window.location.search);
    const modeParam = params.get("mode");
    const productParam = params.get("product");
    const serviceParam = params.get("service");

    if (modeParam === "product" || productParam) {
      const msg = productParam
        ? `Interested in a live demo / licensing details for ${productParam}.`
        : "We would like to schedule a Nextocore product demo.";
      prefillContactForm("product", msg, productParam || undefined);
    } else if (serviceParam) {
      prefillContactForm(
        "client",
        `We are interested in ${serviceParam} for our upcoming project.`,
        serviceParam
      );
    }
  }

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("full-name").value.trim();
      const email = document.getElementById("work-email").value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      formFeedback.className = "form-feedback";

      if (!name || !emailValid) {
        formFeedback.classList.add("error");
        formFeedback.textContent = "Please enter your name and a valid work email.";
        return;
      }

      const inquiryType = inquiryTypeInput ? inquiryTypeInput.value : "Inquiry";
      formFeedback.classList.add("success");
      formFeedback.textContent = `Thank you, ${name}! Your ${inquiryType} brief is validated and ready. You can also reach us directly at dgtakale@gmail.com, sumityelmar734@gmail.com, or 7709091013 / 9604032236.`;
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     8. Scroll Reveal & Dynamic Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => entry.target.classList.add("visible"), delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
})();
