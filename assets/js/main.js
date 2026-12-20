/* ==========================================================================
   PANACEA AGRO INDIA PVT. LTD. — Interactive UI Engine (Vanilla JS + BS5)
   Handles animations, counters, mega menu, enquiry basket, product modals,
   catalogue filtering, crop tabs, gallery lightbox, brochures & forms.
   ========================================================================== */

(function () {
  'use strict';

  const BASKET_KEY = 'panacea_enquiry_basket_v1';
  /* Set false to re-enable links to about.html / products.html / gallery.html / contact.html */
  const HOME_ONLY_MODE = true;

  const escapeHTML = (str) =>
    String(str ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));

  const getCategoryById = (id) =>
    (window.PANACEA_CATEGORIES || []).find((c) => c.id === id) || null;

  const getProductById = (id) =>
    (window.PANACEA_PRODUCTS || []).find((p) => p.id === id) || null;

  /* ------------------------------------------------------------------------
     Toast Notification System
     ------------------------------------------------------------------------ */
  function ensureToastContainer() {
    let wrap = document.getElementById('panaceaToastWrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'panaceaToastWrap';
      wrap.className = 'toast-container position-fixed bottom-0 start-0 p-3';
      wrap.style.zIndex = '1100';
      document.body.appendChild(wrap);
    }
    return wrap;
  }

  window.showPanaceaToast = function (message, type = 'success') {
    const wrap = ensureToastContainer();
    const icon = type === 'success' ? 'bi-check-circle-fill text-lime' : type === 'warning' ? 'bi-exclamation-triangle-fill text-warning' : 'bi-info-circle-fill text-info';
    const el = document.createElement('div');
    el.className = 'toast align-items-center text-bg-dark border-0 shadow-lg rounded-3';
    el.setAttribute('role', 'alert');
    el.setAttribute('aria-live', 'polite');
    el.style.backgroundColor = '#072b17';
    el.innerHTML = `
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center gap-2 py-3">
          <i class="bi ${icon} fs-5"></i>
          <span>${escapeHTML(message)}</span>
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>`;
    wrap.appendChild(el);
    if (window.bootstrap && bootstrap.Toast) {
      const toast = new bootstrap.Toast(el, { delay: 3400 });
      toast.show();
      el.addEventListener('hidden.bs.toast', () => el.remove());
    } else {
      setTimeout(() => el.remove(), 3500);
    }
  };

  /* ------------------------------------------------------------------------
     Preloader (Brief & Non-Blocking)
     ------------------------------------------------------------------------ */
  function initPreloader() {
    const preloader = document.getElementById('panaceaPreloader');
    if (!preloader) return;
    const hide = () => preloader.classList.add('is-hidden');
    if (document.readyState === 'complete') {
      setTimeout(hide, 220);
    } else {
      window.addEventListener('load', () => setTimeout(hide, 260), { once: true });
      setTimeout(hide, 1200);
    }
  }

  /* ------------------------------------------------------------------------
     Scroll Progress Bar, Sticky Navbar & Circular Back-to-Top Ring
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const bar = document.getElementById('scrollProgressBar');
    const nav = document.getElementById('siteNavbar');
    const backBtn = document.getElementById('fabBackTop');
    const ring = backBtn ? backBtn.querySelector('circle.progress') : null;
    const circumference = 138.2;

    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (bar) bar.style.width = (ratio * 100).toFixed(2) + '%';
      if (nav) nav.classList.toggle('is-scrolled', scrollTop > 40);
      if (backBtn) {
        backBtn.classList.toggle('is-visible', scrollTop > 320);
        if (ring) ring.style.strokeDashoffset = (circumference * (1 - ratio)).toFixed(2);
      }
    };

    window.addEventListener('scroll', update, { passive: true });
    update();

    if (backBtn) {
      backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function observeReveals(root = document) {
    const els = root.querySelectorAll('.reveal:not(.is-revealed)');
    if (!els.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Animated Number Counters
     ------------------------------------------------------------------------ */
  function initCounters() {
    const counters = document.querySelectorAll('.counter-num[data-target]');
    if (!counters.length) return;

    const animate = (el) => {
      const target = parseFloat(el.dataset.target || '0');
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const duration = 1400;
      const start = performance.now();
      const isDecimal = !Number.isInteger(target);

      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = target * eased;
        el.textContent = prefix + (isDecimal ? val.toFixed(1) : Math.round(val).toLocaleString('en-IN')) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach((el) => {
        el.textContent = (el.dataset.prefix || '') + el.dataset.target + (el.dataset.suffix || '');
      });
      return;
    }

    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((c) => obs.observe(c));
  }

  /* ------------------------------------------------------------------------
     Populate Products Mega Menu (12 Categories)
     ------------------------------------------------------------------------ */
  function initMegaMenu() {
    const grid = document.getElementById('megaProductsGrid');
    if (!grid || !window.PANACEA_CATEGORIES) return;
    grid.innerHTML = window.PANACEA_CATEGORIES.map((cat) => {
      const count = (window.PANACEA_PRODUCTS || []).filter((p) => p.category === cat.id).length;
      return `
        <div class="col-12 col-sm-6 col-lg-4">
          <a href="products.html?cat=${encodeURIComponent(cat.id)}" class="mega-cat-link">
            <span class="mega-cat-icon"><i class="bi ${escapeHTML(cat.icon)}"></i></span>
            <span class="d-flex flex-column">
              <span>${escapeHTML(cat.name)}</span>
              <small class="text-muted fw-normal">${count} Formulation${count === 1 ? '' : 's'}</small>
            </span>
          </a>
        </div>`;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Enquiry Basket (localStorage + Offcanvas Drawer)
     ------------------------------------------------------------------------ */
  function readBasket() {
    try {
      const raw = localStorage.getItem(BASKET_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeBasket(items) {
    try {
      localStorage.setItem(BASKET_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors in private mode
    }
    syncBasketUI();
  }

  window.addToEnquiryBasket = function (productId) {
    const prod = getProductById(productId);
    if (!prod) return;
    const basket = readBasket();
    if (!basket.includes(productId)) {
      basket.push(productId);
      writeBasket(basket);
      window.showPanaceaToast(`${prod.name} added to your Enquiry List.`, 'success');
    } else {
      window.showPanaceaToast(`${prod.name} is already in your Enquiry List.`, 'info');
    }
  };

  window.removeFromEnquiryBasket = function (productId) {
    const next = readBasket().filter((id) => id !== productId);
    writeBasket(next);
  };

  window.clearEnquiryBasket = function () {
    writeBasket([]);
    window.showPanaceaToast('Enquiry list cleared.', 'info');
  };

  function ensureBasketDrawer() {
    let drawer = document.getElementById('enquiryBasketDrawer');
    if (drawer) return drawer;
    drawer = document.createElement('div');
    drawer.className = 'offcanvas offcanvas-end';
    drawer.tabIndex = -1;
    drawer.id = 'enquiryBasketDrawer';
    drawer.setAttribute('aria-labelledby', 'enquiryBasketLabel');
    drawer.innerHTML = `
      <div class="offcanvas-header bg-emerald text-white py-3">
        <div>
          <h5 class="offcanvas-title text-white mb-0" id="enquiryBasketLabel">
            <i class="bi bi-bag-check text-lime me-2"></i>Enquiry Shortlist
          </h5>
          <small class="text-white-50">Select products for bulk pricing or dealer quote</small>
        </div>
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body d-flex flex-column">
        <div id="basketItemsWrap" class="flex-grow-1 overflow-auto pe-1"></div>
        <div class="border-top pt-3 mt-3">
          <div class="d-grid gap-2">
            ${HOME_ONLY_MODE ? '' : `<a href="contact.html?from=basket" class="btn btn-panacea" id="basketSubmitLink"><i class="bi bi-send-check"></i> Request Quote for Shortlist</a>`}
            <a href="#" target="_blank" rel="noopener" class="btn ${HOME_ONLY_MODE ? 'btn-panacea' : 'btn-outline-panacea'}" id="basketWhatsappLink">
              <i class="bi bi-whatsapp"></i> Send Shortlist on WhatsApp
            </a>
            <button type="button" class="btn btn-link btn-sm text-muted text-decoration-none" id="basketClearBtn">
              <i class="bi bi-trash3 me-1"></i>Clear all items
            </button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(drawer);
    drawer.querySelector('#basketClearBtn').addEventListener('click', window.clearEnquiryBasket);
    return drawer;
  }

  function syncBasketUI() {
    const ids = readBasket().filter((id) => !!getProductById(id));
    document.querySelectorAll('.basket-count').forEach((badge) => {
      badge.textContent = ids.length;
      badge.classList.toggle('is-empty', ids.length === 0);
    });

    const wrap = document.getElementById('basketItemsWrap');
    if (!wrap) return;
    const submitLink = document.getElementById('basketSubmitLink');
    const waLink = document.getElementById('basketWhatsappLink');
    const clearBtn = document.getElementById('basketClearBtn');

    if (!ids.length) {
      wrap.innerHTML = `
        <div class="text-center py-5">
          <div class="info-icon-circle mx-auto mb-3"><i class="bi bi-basket"></i></div>
          <h6 class="fw-bold mb-1">Your enquiry list is empty</h6>
          <p class="small text-muted mb-3">Browse our 12 agro-input categories and shortlist formulations to request pricing or dealership info.</p>
          <a href="${HOME_ONLY_MODE ? '#featuredProducts' : 'products.html'}" ${HOME_ONLY_MODE ? 'data-bs-dismiss="offcanvas"' : ''} class="btn btn-outline-panacea btn-sm">Explore Catalogue</a>
        </div>`;
      if (submitLink) submitLink.classList.add('disabled');
      if (waLink) waLink.classList.add('disabled');
      if (clearBtn) clearBtn.classList.add('d-none');
      return;
    }

    if (submitLink) submitLink.classList.remove('disabled');
    if (waLink) waLink.classList.remove('disabled');
    if (clearBtn) clearBtn.classList.remove('d-none');

    wrap.innerHTML = ids.map((id) => {
      const p = getProductById(id);
      const cat = getCategoryById(p.category);
      return `
        <div class="d-flex gap-3 align-items-center p-2 mb-2 rounded-3 border bg-soft">
          <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" class="rounded-2 object-fit-cover flex-shrink-0" style="width:62px;height:52px;">
          <div class="flex-grow-1 min-w-0">
            <div class="fw-bold text-heading small text-truncate">${escapeHTML(p.name)}</div>
            <div class="text-muted" style="font-size:0.75rem;">${escapeHTML(cat ? cat.shortName : '')} · ${escapeHTML(p.code)}</div>
          </div>
          <button type="button" class="btn btn-sm btn-outline-danger rounded-circle" style="width:30px;height:30px;padding:0;" onclick="removeFromEnquiryBasket('${escapeHTML(p.id)}')" aria-label="Remove ${escapeHTML(p.name)}">
            <i class="bi bi-x-lg" style="font-size:0.72rem;"></i>
          </button>
        </div>`;
    }).join('');

    const waBase = (window.PANACEA_COMPANY && window.PANACEA_COMPANY.whatsappHref) || 'https://wa.me/919822000000';
    const names = ids.map((id, i) => `${i + 1}. ${getProductById(id).name} (${getProductById(id).code})`).join('\n');
    if (waLink) {
      waLink.href = `${waBase}?text=${encodeURIComponent('Hello Panacea Agro India Pvt. Ltd., I would like enquiry details & pricing for:\n' + names)}`;
    }
  }

  /* ------------------------------------------------------------------------
     Product Card HTML Renderer (Reusable on Home & Catalogue)
     ------------------------------------------------------------------------ */
  function renderProductCardHTML(p, delayIdx = 0) {
    const cat = getCategoryById(p.category);
    const delayClass = delayIdx ? `delay-${(delayIdx % 4) + 1}` : '';
    const packs = (p.packs || []).slice(0, 3).map((pk) => `<span class="pack-pill">${escapeHTML(pk)}</span>`).join('');
    return `
      <div class="col-12 col-sm-6 col-lg-4 col-xl-3 product-col reveal reveal-up ${delayClass}">
        <article class="product-card">
          <div class="product-thumb">
            <span class="product-cat-badge"><i class="bi ${escapeHTML(cat ? cat.icon : 'bi-box')} me-1"></i>${escapeHTML(cat ? cat.shortName : '')}</span>
            ${p.tag ? `<span class="product-tag-badge">${escapeHTML(p.tag)}</span>` : ''}
            <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" loading="lazy">
            <div class="product-hover-actions">
              <button type="button" class="btn btn-light btn-sm rounded-pill flex-grow-1 fw-semibold shadow-sm" onclick="openProductDetail('${escapeHTML(p.id)}')">
                <i class="bi bi-eye me-1"></i>Details
              </button>
              <button type="button" class="btn btn-lime btn-sm rounded-pill px-3" onclick="addToEnquiryBasket('${escapeHTML(p.id)}')" title="Add to Enquiry List">
                <i class="bi bi-plus-lg"></i>
              </button>
            </div>
          </div>
          <div class="product-body">
            <h3 class="product-title">${escapeHTML(p.name)}</h3>
            <div class="product-comp"><i class="bi bi-eyedropper me-1"></i>${escapeHTML(p.composition)}</div>
            <p class="product-desc">${escapeHTML(p.summary)}</p>
            <div class="d-flex flex-wrap gap-1 mb-3">${packs}</div>
            <div class="product-footer-bar">
              <button type="button" class="btn btn-outline-panacea btn-sm py-1 px-3" onclick="openProductDetail('${escapeHTML(p.id)}')">
                Quick View
              </button>
              <button type="button" class="btn btn-sm btn-link text-brand fw-bold text-decoration-none p-0" onclick="addToEnquiryBasket('${escapeHTML(p.id)}')">
                <i class="bi bi-bag-plus me-1"></i>Enquire
              </button>
            </div>
          </div>
        </article>
      </div>`;
  }

  /* ------------------------------------------------------------------------
     Product Quick-View Modal
     ------------------------------------------------------------------------ */
  function ensureProductModal() {
    let modal = document.getElementById('productDetailModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'productDetailModal';
    modal.tabIndex = -1;
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
          <div class="modal-header border-0 bg-emerald text-white px-4 py-3">
            <div>
              <span class="badge bg-white bg-opacity-25 text-white rounded-pill mb-1" id="pdCategory">Category</span>
              <h5 class="modal-title text-white fw-bold mb-0" id="pdName">Product Name</h5>
            </div>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body p-4" id="pdBody"></div>
          <div class="modal-footer bg-soft border-top px-4 py-3 justify-content-between">
            <small class="text-muted"><i class="bi bi-info-circle me-1"></i>Verify exact dosage on statutory product label.</small>
            <div class="d-flex flex-wrap gap-2">
              <button type="button" class="btn btn-outline-panacea btn-sm" id="pdAddBasketBtn">
                <i class="bi bi-bag-plus"></i> Add to Shortlist
              </button>
              <a href="${HOME_ONLY_MODE ? 'https://wa.me/919822000000' : 'contact.html'}" ${HOME_ONLY_MODE ? 'target="_blank" rel="noopener"' : ''} class="btn btn-panacea btn-sm" id="pdEnquireBtn">
                <i class="bi ${HOME_ONLY_MODE ? 'bi-whatsapp' : 'bi-send'}"></i> ${HOME_ONLY_MODE ? 'WhatsApp Enquiry' : 'Send Enquiry'}
              </a>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    return modal;
  }

  window.openProductDetail = function (productId) {
    const p = getProductById(productId);
    if (!p) return;
    const cat = getCategoryById(p.category);
    const modal = ensureProductModal();

    modal.querySelector('#pdCategory').textContent = `${cat ? cat.name : 'Agro Input'} · ${p.code}`;
    modal.querySelector('#pdName').textContent = p.name;
    modal.querySelector('#pdAddBasketBtn').onclick = () => window.addToEnquiryBasket(p.id);
    const enqBtn = modal.querySelector('#pdEnquireBtn');
    if (HOME_ONLY_MODE) {
      const waBase = (window.PANACEA_COMPANY && window.PANACEA_COMPANY.whatsappHref) || 'https://wa.me/919822000000';
      enqBtn.href = `${waBase}?text=${encodeURIComponent(`Hello Panacea Agro India Pvt. Ltd., please share details & pricing for ${p.name} (${p.code}).`)}`;
    } else {
      enqBtn.href = `contact.html?product=${encodeURIComponent(p.name)}`;
    }

    const benefitsHTML = (p.benefits || [])
      .map((b) => `<li class="d-flex gap-2 mb-2"><i class="bi bi-check-circle-fill text-brand mt-1 flex-shrink-0"></i><span>${escapeHTML(b)}</span></li>`)
      .join('');
    const packsHTML = (p.packs || [])
      .map((pk) => `<span class="badge bg-tint text-heading border px-3 py-2 rounded-pill fw-semibold">${escapeHTML(pk)}</span>`)
      .join('');

    modal.querySelector('#pdBody').innerHTML = `
      <div class="row g-4 align-items-start">
        <div class="col-md-5">
          <div class="rounded-4 overflow-hidden border shadow-sm">
            <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" class="w-100 object-fit-cover" style="aspect-ratio:4/3;">
          </div>
          <div class="mt-3 p-3 rounded-3 bg-soft border">
            <div class="small text-muted text-uppercase fw-bold mb-1">Recommended Dosage</div>
            <div class="fw-semibold text-heading small">${escapeHTML(p.dosage)}</div>
          </div>
        </div>
        <div class="col-md-7">
          <div class="small fw-bold text-brand text-uppercase mb-1"><i class="bi bi-eyedropper me-1"></i>Formulation</div>
          <p class="fw-semibold text-heading mb-2">${escapeHTML(p.composition)}</p>
          <p class="text-body mb-3">${escapeHTML(p.summary)}</p>

          <h6 class="fw-bold mb-2">Key Benefits</h6>
          <ul class="list-unstyled small mb-3">${benefitsHTML}</ul>

          <div class="p-3 rounded-3 bg-soft border mb-3">
            <div class="small text-muted text-uppercase fw-bold mb-1"><i class="bi bi-flower2 me-1"></i>Recommended Crops</div>
            <div class="small text-heading fw-medium">${escapeHTML(p.crops)}</div>
          </div>

          <div>
            <div class="small text-muted text-uppercase fw-bold mb-2">Available Pack Sizes</div>
            <div class="d-flex flex-wrap gap-2">${packsHTML}</div>
          </div>
        </div>
      </div>`;

    if (window.bootstrap && bootstrap.Modal) {
      bootstrap.Modal.getOrCreateInstance(modal).show();
    }
  };

  /* ------------------------------------------------------------------------
     Lightbox Modal (Gallery Photos & Video Demo Preview)
     ------------------------------------------------------------------------ */
  function ensureLightboxModal() {
    let modal = document.getElementById('lightboxModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'lightboxModal';
    modal.tabIndex = -1;
    modal.innerHTML = `
      <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content border-0 bg-deepest text-white rounded-4 overflow-hidden shadow-lg">
          <div class="modal-header border-0 px-4 pt-3 pb-2">
            <div>
              <h5 class="modal-title text-white fw-bold mb-0" id="lbTitle">Preview</h5>
              <small class="text-lime" id="lbMeta"></small>
            </div>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body p-3 pt-1">
            <div class="rounded-3 overflow-hidden position-relative">
              <img id="lbImage" src="" alt="" class="w-100 object-fit-cover" style="max-height:62vh;">
              <div id="lbVideoBanner" class="d-none position-absolute bottom-0 start-0 end-0 p-3 bg-dark bg-opacity-75 text-center">
                <span class="badge bg-lime text-dark rounded-pill px-3 py-2 fw-bold">
                  <i class="bi bi-camera-video me-1"></i>Demo Video Preview Placeholder — Embed your official YouTube / MP4 link here
                </span>
              </div>
            </div>
            <p class="small text-white-50 mt-3 mb-1 px-1" id="lbCaption"></p>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    return modal;
  }

  window.openGalleryLightbox = function (itemId) {
    const item = (window.PANACEA_GALLERY || []).find((g) => g.id === itemId);
    if (!item) return;
    const modal = ensureLightboxModal();
    modal.querySelector('#lbTitle').textContent = item.title;
    modal.querySelector('#lbMeta').textContent = item.type === 'video' ? `Video Guide · ${item.duration}` : 'Field & Quality Gallery';
    modal.querySelector('#lbImage').src = item.image;
    modal.querySelector('#lbImage').alt = item.title;
    modal.querySelector('#lbCaption').textContent = item.caption;
    modal.querySelector('#lbVideoBanner').classList.toggle('d-none', item.type !== 'video');
    if (window.bootstrap && bootstrap.Modal) {
      bootstrap.Modal.getOrCreateInstance(modal).show();
    }
  };

  /* ------------------------------------------------------------------------
     Brochure Preview Modal (Downloads Page & Home CTA)
     ------------------------------------------------------------------------ */
  function ensureBrochureModal() {
    let modal = document.getElementById('brochurePreviewModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'brochurePreviewModal';
    modal.tabIndex = -1;
    modal.innerHTML = `
      <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
          <div class="modal-header bg-emerald text-white border-0 px-4 py-3">
            <div>
              <span class="badge bg-white bg-opacity-25 text-white rounded-pill mb-1" id="brCat">Catalogue</span>
              <h5 class="modal-title text-white fw-bold mb-0" id="brTitle">Document Preview</h5>
            </div>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body p-4" id="brBody"></div>
          <div class="modal-footer bg-soft border-top px-4 py-3">
            <button type="button" class="btn btn-outline-panacea btn-sm" onclick="window.print()">
              <i class="bi bi-printer"></i> Print / Save as PDF
            </button>
            <a href="${HOME_ONLY_MODE ? 'https://wa.me/919822000000?text=Hello%20Panacea%20Agro%20India%20Pvt.%20Ltd.%2C%20please%20share%20your%20official%20product%20brochure%20PDF.' : 'contact.html'}" ${HOME_ONLY_MODE ? 'target="_blank" rel="noopener"' : ''} class="btn btn-panacea btn-sm">
              <i class="bi ${HOME_ONLY_MODE ? 'bi-whatsapp' : 'bi-envelope'}"></i> Request Official Copy
            </a>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    return modal;
  }

  window.openBrochurePreview = function (id) {
    const doc = (window.PANACEA_DOWNLOADS || []).find((d) => d.id === id) || (window.PANACEA_DOWNLOADS || [])[0];
    if (!doc) return;
    const modal = ensureBrochureModal();
    modal.querySelector('#brCat').textContent = `${doc.category} · ${doc.pages}`;
    modal.querySelector('#brTitle').textContent = doc.title;

    const highlights = (doc.highlights || [])
      .map((h) => `<li class="d-flex gap-2 mb-2"><i class="bi bi-check2-circle text-brand mt-1"></i><span>${escapeHTML(h)}</span></li>`)
      .join('');

    const miniCatalog = doc.id === 'master-catalogue'
      ? `<div class="mt-4 pt-3 border-top">
           <h6 class="fw-bold mb-3">Catalogue Snapshot (12 Categories)</h6>
           <div class="row g-2">
             ${(window.PANACEA_CATEGORIES || []).map((c) => `
               <div class="col-6 col-md-4"><div class="p-2 rounded-2 bg-soft border small fw-semibold text-heading"><i class="bi ${escapeHTML(c.icon)} text-brand me-1"></i>${escapeHTML(c.name)}</div></div>
             `).join('')}
           </div>
         </div>`
      : '';

    modal.querySelector('#brBody').innerHTML = `
      <div class="print-brochure-sheet">
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 pb-3 mb-3 border-bottom">
          <img src="assets/img/panacea-logo.png" alt="Panacea Agro India Pvt. Ltd." style="height:46px;">
          <div class="text-md-end small text-muted">
            <div class="fw-bold text-heading">Panacea Agro India Pvt. Ltd.</div>
            <div>Panchvati, Nashik, Maharashtra - 422003</div>
          </div>
        </div>
        <h4 class="fw-bold text-heading mb-2">${escapeHTML(doc.title)}</h4>
        <p class="text-body mb-3">${escapeHTML(doc.summary)}</p>
        <h6 class="fw-bold mb-2">Inside This Document</h6>
        <ul class="list-unstyled mb-0">${highlights}</ul>
        ${miniCatalog}
        <div class="alert alert-light border mt-4 mb-0 small text-muted">
          <i class="bi bi-info-circle text-brand me-1"></i>
          This is an interactive web preview sheet. Replace with your finalized official PDF file in the <code>downloads</code> folder before production launch, or click <strong>Print / Save as PDF</strong> to export this preview.
        </div>
      </div>`;

    if (window.bootstrap && bootstrap.Modal) {
      bootstrap.Modal.getOrCreateInstance(modal).show();
    }
  };

  /* ------------------------------------------------------------------------
     Home Page: Featured Categories, Filterable Products & Crop Tabs
     ------------------------------------------------------------------------ */
  function initHomeSections() {
    // 1. Continuous Auto-Scrolling Categories Slider (All 12 Categories)
    const catSliderTrack = document.getElementById('homeCategoriesSlider');
    if (catSliderTrack && window.PANACEA_CATEGORIES) {
      const buildCatCard = (c, isClone = false) => {
        const count = (window.PANACEA_PRODUCTS || []).filter((p) => p.category === c.id).length;
        const href = HOME_ONLY_MODE ? '#featuredProducts' : `products.html?cat=${encodeURIComponent(c.id)}`;
        const clickAttr = HOME_ONLY_MODE ? `onclick="selectHomeCategory('${escapeHTML(c.id)}')"` : '';
        return `
          <div class="cslider-item-cat" ${isClone ? 'aria-hidden="true"' : ''}>
            <a href="${href}" ${clickAttr} class="text-decoration-none d-block h-100" ${isClone ? 'tabindex="-1"' : ''}>
              <article class="cat-card">
                <div class="cat-card-media">
                  <span class="cat-card-count">${count} Items</span>
                  <img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.name)}" loading="lazy">
                  <span class="cat-card-icon"><i class="bi ${escapeHTML(c.icon)}"></i></span>
                </div>
                <div class="cat-card-body p-3">
                  <h3 class="fs-6 fw-bold mb-1">${escapeHTML(c.name)}</h3>
                  <p class="small mb-2" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${escapeHTML(c.description)}</p>
                  <span class="cat-card-link small">Explore <i class="bi bi-arrow-right"></i></span>
                </div>
              </article>
            </a>
          </div>`;
      };
      const originals = window.PANACEA_CATEGORIES.map((c) => buildCatCard(c, false)).join('');
      const clones = window.PANACEA_CATEGORIES.map((c) => buildCatCard(c, true)).join('');
      catSliderTrack.innerHTML = originals + clones;
    }

    // 2. Continuous Auto-Scrolling Featured Formulations Slider with Filter Chips
    const homeProdTrack = document.getElementById('homeProductsSlider');
    const homeChips = document.querySelectorAll('#homeProductFilters .filter-chip');
    if (homeProdTrack && window.PANACEA_PRODUCTS) {
      const buildProdSlide = (p, isClone = false) => {
        const cat = getCategoryById(p.category);
        const packs = (p.packs || []).slice(0, 2).map((pk) => `<span class="pack-pill">${escapeHTML(pk)}</span>`).join('');
        return `
          <div class="cslider-item-prod" ${isClone ? 'aria-hidden="true"' : ''}>
            <article class="product-card h-100">
              <div class="product-thumb">
                <span class="product-cat-badge"><i class="bi ${escapeHTML(cat ? cat.icon : 'bi-box')} me-1"></i>${escapeHTML(cat ? cat.shortName : '')}</span>
                ${p.tag ? `<span class="product-tag-badge">${escapeHTML(p.tag)}</span>` : ''}
                <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" loading="lazy">
                <div class="product-hover-actions">
                  <button type="button" class="btn btn-light btn-sm rounded-pill flex-grow-1 fw-semibold shadow-sm" onclick="openProductDetail('${escapeHTML(p.id)}')" ${isClone ? 'tabindex="-1"' : ''}>
                    <i class="bi bi-eye me-1"></i>Details
                  </button>
                  <button type="button" class="btn btn-lime btn-sm rounded-pill px-3" onclick="addToEnquiryBasket('${escapeHTML(p.id)}')" ${isClone ? 'tabindex="-1"' : ''} title="Add to Enquiry List">
                    <i class="bi bi-plus-lg"></i>
                  </button>
                </div>
              </div>
              <div class="product-body p-3">
                <h3 class="product-title fs-6">${escapeHTML(p.name)}</h3>
                <div class="product-comp text-truncate"><i class="bi bi-eyedropper me-1"></i>${escapeHTML(p.composition)}</div>
                <p class="product-desc small mb-2" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${escapeHTML(p.summary)}</p>
                <div class="d-flex flex-wrap gap-1 mb-2">${packs}</div>
                <div class="product-footer-bar pt-2">
                  <button type="button" class="btn btn-outline-panacea btn-sm py-1 px-3" onclick="openProductDetail('${escapeHTML(p.id)}')" ${isClone ? 'tabindex="-1"' : ''}>Quick View</button>
                  <button type="button" class="btn btn-sm btn-link text-brand fw-bold text-decoration-none p-0" onclick="addToEnquiryBasket('${escapeHTML(p.id)}')" ${isClone ? 'tabindex="-1"' : ''}><i class="bi bi-bag-plus me-1"></i>Enquire</button>
                </div>
              </div>
            </article>
          </div>`;
      };

      const renderHomeProds = (filter) => {
        let items = window.PANACEA_PRODUCTS;
        if (filter === 'all') {
          const picks = [
            'pana-neemguard', 'panamyco-root', 'panacure-dual', 'panamicro-max',
            'panasol-191919', 'panaseed-onion', 'panaedta-fe12', 'panaamino-cab',
            'panafulvic-gold', 'pananpk-126100'
          ];
          items = picks.map(getProductById).filter(Boolean);
        } else {
          items = items.filter((p) => p.category === filter);
        }

        if (items.length <= 3) {
          // Display static centered row when few items match a specific category
          homeProdTrack.classList.add('is-static');
          homeProdTrack.innerHTML = items.map((p) => buildProdSlide(p, false)).join('');
        } else {
          homeProdTrack.classList.remove('is-static');
          homeProdTrack.style.setProperty('--cslider-duration', `${Math.max(24, items.length * 4.5)}s`);
          homeProdTrack.innerHTML =
            items.map((p) => buildProdSlide(p, false)).join('') +
            items.map((p) => buildProdSlide(p, true)).join('');
        }
      };

      window.selectHomeCategory = (catId) => {
        homeChips.forEach((c) => c.classList.toggle('active', c.dataset.filter === catId));
        renderHomeProds(catId);
      };

      renderHomeProds('all');
      homeChips.forEach((chip) => {
        chip.addEventListener('click', () => {
          homeChips.forEach((c) => c.classList.remove('active'));
          chip.classList.add('active');
          renderHomeProds(chip.dataset.filter || 'all');
        });
      });
    }

    // 3. Continuous Auto-Scrolling Why Choose Us Strip
    const whyTrack = document.getElementById('homeWhySlider');
    if (whyTrack) {
      const whyPillars = [
        { icon: 'bi-flower1', title: 'Residue-Free Bio Tech', text: 'Botanical & microbial solutions safeguarding beneficial insects and export harvests.' },
        { icon: 'bi-clipboard2-check', title: 'Batch Quality Focus', text: 'Consistent solubility, stable pH, and tamper-safe packaging across every line.' },
        { icon: 'bi-moisture', title: 'Drip & Foliar Precision', text: 'Clean crystalline and liquid grades designed to protect drip emitters from scaling.' },
        { icon: 'bi-graph-up-arrow', title: 'Living Soil Longevity', text: 'VAM, PSB, KMB, humic & fulvic chelates revive organic vitality season after season.' },
        { icon: 'bi-compass', title: 'Crop-Stage Guidance', text: 'Clear stage schedules tailored for grapes, pomegranate, onion, tomato, cane & cotton.' },
        { icon: 'bi-truck', title: 'Dealer-Ready Supply', text: 'Responsive Nashik dispatch with pack sizes ranging cleanly from 10 g to 25 kg.' }
      ];
      const buildWhy = (w, isClone = false) => `
        <div class="cslider-item-why" ${isClone ? 'aria-hidden="true"' : ''}>
          <div class="glass-feature-card p-4">
            <div class="glass-feature-icon mb-3" style="width:48px;height:48px;font-size:1.3rem;"><i class="bi ${w.icon}"></i></div>
            <h3 class="fs-6 fw-bold mb-2">${escapeHTML(w.title)}</h3>
            <p class="small mb-0">${escapeHTML(w.text)}</p>
          </div>
        </div>`;
      whyTrack.innerHTML =
        whyPillars.map((w) => buildWhy(w, false)).join('') +
        whyPillars.map((w) => buildWhy(w, true)).join('');
    }

    // 4. Continuous Auto-Scrolling Field Gallery Slider (Lightbox Clickable)
    const galTrack = document.getElementById('homeGallerySlider');
    if (galTrack && window.PANACEA_GALLERY) {
      const galItems = window.PANACEA_GALLERY.slice(0, 8);
      const buildGal = (item, isClone = false) => `
        <div class="cslider-item-gallery" ${isClone ? 'aria-hidden="true"' : ''}>
          <div class="gallery-tile" role="button" tabindex="${isClone ? '-1' : '0'}" onclick="openGalleryLightbox('${escapeHTML(item.id)}')" onkeydown="if(event.key==='Enter')openGalleryLightbox('${escapeHTML(item.id)}')">
            <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" loading="lazy">
            ${item.type === 'video' ? `<span class="video-play-btn" style="width:52px;height:52px;font-size:1.3rem;"><i class="bi bi-play-fill"></i></span>` : `<span class="gallery-zoom-icon"><i class="bi bi-arrows-fullscreen"></i></span>`}
            <div class="gallery-tile-overlay p-3">
              <span class="badge bg-lime text-dark rounded-pill align-self-start mb-1 text-uppercase" style="font-size:0.65rem;">${item.type === 'video' ? escapeHTML(item.duration) : escapeHTML(item.category)}</span>
              <h3 class="text-white fs-6 fw-bold mb-0">${escapeHTML(item.title)}</h3>
            </div>
          </div>
        </div>`;
      galTrack.innerHTML =
        galItems.map((g) => buildGal(g, false)).join('') +
        galItems.map((g) => buildGal(g, true)).join('');
    }

    // 5. Continuous Auto-Scrolling Testimonials Slider
    const testiTrack = document.getElementById('homeTestimonialsSlider');
    if (testiTrack) {
      const quotes = [
        { init: 'RP', name: 'Progressive Vineyard Grower', place: 'Dindori, Nashik · Sample Review', text: 'Clean water-soluble grades keep our drip emitters spotless throughout the grape cycle while berry shine and foliage balance stay strong.' },
        { init: 'SK', name: 'Pomegranate Orchardist', place: 'Malegaon, Maharashtra · Sample Review', text: 'Pairing mycorrhizal bio-fertilizer with amino calcium-boron delivered stronger white root push and cleaner fruit rinds before harvest.' },
        { init: 'MJ', name: 'Authorized Agri Dealer', place: 'Panchvati Region · Sample Review', text: 'Offering all 12 categories under one trusted brand makes retail inventory easy and builds long-term farmer loyalty.' },
        { init: 'VP', name: 'Export Onion Cultivator', place: 'Lasalgaon Belt · Sample Review', text: 'Balanced thrips protection and potash mobilization supported uniform red bulbs with dependable storage firmness.' },
        { init: 'AD', name: 'Vegetable Farm Partner', place: 'Sinnar, Nashik · Sample Review', text: 'Stage-wise crop schedules took the guesswork out of micronutrient spraying and cut unnecessary tank mixes.' }
      ];
      const buildTesti = (q, isClone = false) => `
        <div class="cslider-item-testi" ${isClone ? 'aria-hidden="true"' : ''}>
          <div class="testimonial-card p-4 d-flex flex-column h-100">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <div class="text-gold small"><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i></div>
              <span class="testimonial-quote-mark" style="font-size:2rem;">“</span>
            </div>
            <p class="small mb-3 flex-grow-1">${escapeHTML(q.text)}</p>
            <div class="d-flex align-items-center gap-2 pt-2 border-top">
              <div class="avatar-circle" style="width:40px;height:40px;font-size:0.82rem;">${escapeHTML(q.init)}</div>
              <div>
                <div class="fw-bold text-heading small">${escapeHTML(q.name)}</div>
                <div class="text-muted" style="font-size:0.74rem;">${escapeHTML(q.place)}</div>
              </div>
            </div>
          </div>
        </div>`;
      testiTrack.innerHTML =
        quotes.map((q) => buildTesti(q, false)).join('') +
        quotes.map((q) => buildTesti(q, true)).join('');
    }

    // 6. Crop Solutions Interactive Tabs
    const cropNav = document.getElementById('cropSolutionsNav');
    const cropContent = document.getElementById('cropSolutionsContent');
    if (cropNav && cropContent && window.PANACEA_CROPS) {
      cropNav.innerHTML = window.PANACEA_CROPS.map((crop, i) => `
        <li class="nav-item" role="presentation">
          <button class="nav-link ${i === 0 ? 'active' : ''}" id="tab-${escapeHTML(crop.id)}" data-bs-toggle="pill" data-bs-target="#pane-${escapeHTML(crop.id)}" type="button" role="tab">
            <i class="bi ${escapeHTML(crop.icon)}"></i> ${escapeHTML(crop.name)}
          </button>
        </li>`).join('');

      cropContent.innerHTML = window.PANACEA_CROPS.map((crop, i) => `
        <div class="tab-pane fade ${i === 0 ? 'show active' : ''}" id="pane-${escapeHTML(crop.id)}" role="tabpanel">
          <div class="bg-white border rounded-4 p-3 p-md-4 shadow-sm">
            <div class="row g-4 align-items-center">
              <div class="col-lg-4">
                <div class="rounded-4 overflow-hidden position-relative shadow-sm">
                  <img src="${escapeHTML(crop.image)}" alt="${escapeHTML(crop.name)} Crop Program" class="w-100 object-fit-cover" style="aspect-ratio:4/3;">
                  <div class="position-absolute bottom-0 start-0 end-0 p-3" style="background:linear-gradient(to top, rgba(4,25,13,0.88), transparent);">
                    <h4 class="text-white fw-bold mb-1">${escapeHTML(crop.name)} Program</h4>
                    <p class="small text-white-50 mb-0">${escapeHTML(crop.tagline)}</p>
                  </div>
                </div>
              </div>
              <div class="col-lg-8">
                <div class="row g-3">
                  ${crop.stages.map((st) => `
                    <div class="col-12 col-sm-6">
                      <div class="crop-stage-card">
                        <span class="crop-stage-label">${escapeHTML(st.stage)}</span>
                        <h5 class="fs-6 fw-bold mb-2">${escapeHTML(st.focus)}</h5>
                        <ul class="list-unstyled mb-0 small">
                          ${st.products.map((pn) => `<li class="d-flex align-items-center gap-2 py-1"><i class="bi bi-check-circle-fill text-brand"></i><span>${escapeHTML(pn)}</span></li>`).join('')}
                        </ul>
                      </div>
                    </div>`).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>`).join('');
    }
  }

  /* ------------------------------------------------------------------------
     Products Catalogue Page Engine (products.html)
     ------------------------------------------------------------------------ */
  function initCataloguePage() {
    const grid = document.getElementById('catalogueGrid');
    const chipsWrap = document.getElementById('catalogueCategoryChips');
    if (!grid || !chipsWrap || !window.PANACEA_PRODUCTS) return;

    const searchInput = document.getElementById('catalogueSearch');
    const sortSelect = document.getElementById('catalogueSort');
    const resultCount = document.getElementById('catalogueResultCount');
    const gridBtn = document.getElementById('viewGridBtn');
    const listBtn = document.getElementById('viewListBtn');
    const mobileCatsCollapse = document.getElementById('catalogueChipsCollapse');
    const mobileCatsLabel = document.getElementById('mobileActiveCatLabel');
    const mobileCatsState = document.getElementById('mobileCatsStateLabel');
    const params = new URLSearchParams(window.location.search);

    const syncMobileCatLabel = (catId) => {
      if (!mobileCatsLabel) return;
      const obj = catId === 'all' ? null : getCategoryById(catId);
      mobileCatsLabel.textContent = obj ? obj.shortName : 'All';
    };

    if (mobileCatsCollapse) {
      mobileCatsCollapse.addEventListener('show.bs.collapse', () => {
        if (mobileCatsState) mobileCatsState.textContent = 'Close';
      });
      mobileCatsCollapse.addEventListener('hide.bs.collapse', () => {
        if (mobileCatsState) mobileCatsState.textContent = 'Open';
      });
    }

    const state = {
      category: params.get('cat') || 'all',
      query: (params.get('q') || '').trim(),
      sort: 'featured'
    };

    if (searchInput && state.query) searchInput.value = state.query;
    syncMobileCatLabel(state.category);

    // Render all 12 category filter chips
    const allChip = `<button type="button" class="filter-chip ${state.category === 'all' ? 'active' : ''}" data-cat="all"><i class="bi bi-grid"></i> All (${window.PANACEA_PRODUCTS.length})</button>`;
    const catChips = (window.PANACEA_CATEGORIES || []).map((c) => {
      const cnt = window.PANACEA_PRODUCTS.filter((p) => p.category === c.id).length;
      return `<button type="button" class="filter-chip ${state.category === c.id ? 'active' : ''}" data-cat="${escapeHTML(c.id)}"><i class="bi ${escapeHTML(c.icon)}"></i> ${escapeHTML(c.shortName)} (${cnt})</button>`;
    }).join('');
    chipsWrap.innerHTML = allChip + catChips;

    const render = () => {
      let list = [...window.PANACEA_PRODUCTS];
      if (state.category !== 'all') {
        list = list.filter((p) => p.category === state.category);
      }
      if (state.query) {
        const q = state.query.toLowerCase();
        list = list.filter((p) =>
          p.name.toLowerCase().includes(q) ||
          p.composition.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.crops.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q)
        );
      }
      if (state.sort === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
      if (state.sort === 'name-desc') list.sort((a, b) => b.name.localeCompare(a.name));
      if (state.sort === 'code') list.sort((a, b) => a.code.localeCompare(b.code));

      if (resultCount) {
        const catObj = state.category === 'all' ? null : getCategoryById(state.category);
        resultCount.textContent = `Showing ${list.length} formulation${list.length === 1 ? '' : 's'}${catObj ? ' in ' + catObj.name : ''}`;
      }

      if (!list.length) {
        grid.innerHTML = `
          <div class="col-12">
            <div class="text-center py-5 bg-soft rounded-4 border">
              <div class="info-icon-circle mx-auto mb-3"><i class="bi bi-search"></i></div>
              <h5 class="fw-bold mb-1">No formulations match your filter</h5>
              <p class="text-muted small mb-3">Try clearing your search term or switching to another agro-input category.</p>
              <button type="button" class="btn btn-panacea btn-sm" id="resetFiltersBtn"><i class="bi bi-arrow-counterclockwise"></i> Reset Filters</button>
            </div>
          </div>`;
        const resetBtn = document.getElementById('resetFiltersBtn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            state.category = 'all';
            state.query = '';
            if (searchInput) searchInput.value = '';
            chipsWrap.querySelectorAll('.filter-chip').forEach((b) => b.classList.toggle('active', b.dataset.cat === 'all'));
            syncMobileCatLabel('all');
            render();
          });
        }
        return;
      }

      grid.innerHTML = list.map((p, i) => renderProductCardHTML(p, i)).join('');
      observeReveals(grid);
    };

    chipsWrap.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.cat || 'all';
        chipsWrap.querySelectorAll('.filter-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const nextUrl = new URL(window.location.href);
        if (state.category === 'all') nextUrl.searchParams.delete('cat');
        else nextUrl.searchParams.set('cat', state.category);
        window.history.replaceState({}, '', nextUrl.toString());
        syncMobileCatLabel(state.category);
        if (mobileCatsCollapse && window.innerWidth < 768 && window.bootstrap && bootstrap.Collapse) {
          bootstrap.Collapse.getOrCreateInstance(mobileCatsCollapse).hide();
        }
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.query = e.target.value.trim();
        render();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        state.sort = e.target.value;
        render();
      });
    }

    if (gridBtn && listBtn) {
      gridBtn.addEventListener('click', () => {
        grid.classList.remove('product-list-mode');
        gridBtn.classList.add('active');
        listBtn.classList.remove('active');
      });
      listBtn.addEventListener('click', () => {
        grid.classList.add('product-list-mode');
        listBtn.classList.add('active');
        gridBtn.classList.remove('active');
      });
    }

    render();
  }

  /* ------------------------------------------------------------------------
     Gallery Page Engine (gallery.html)
     ------------------------------------------------------------------------ */
  function initGalleryPage() {
    const grid = document.getElementById('galleryGrid');
    const filters = document.querySelectorAll('#galleryFilters .filter-chip');
    if (!grid || !window.PANACEA_GALLERY) return;

    const render = (cat) => {
      const items = cat === 'all' ? window.PANACEA_GALLERY : window.PANACEA_GALLERY.filter((g) => g.category === cat);
      grid.innerHTML = items.map((item, idx) => `
        <div class="col-12 col-sm-6 col-lg-4 reveal reveal-zoom delay-${(idx % 3) + 1}">
          <div class="gallery-tile" role="button" tabindex="0" onclick="openGalleryLightbox('${escapeHTML(item.id)}')" onkeydown="if(event.key==='Enter')openGalleryLightbox('${escapeHTML(item.id)}')">
            <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" loading="lazy">
            ${item.type === 'video' ? `<span class="video-play-btn"><i class="bi bi-play-fill"></i></span>` : `<span class="gallery-zoom-icon"><i class="bi bi-arrows-fullscreen"></i></span>`}
            <div class="gallery-tile-overlay">
              <span class="badge bg-lime text-dark rounded-pill align-self-start mb-2 text-uppercase" style="font-size:0.68rem;">${item.type === 'video' ? escapeHTML(item.duration) : escapeHTML(item.category)}</span>
              <h5 class="text-white fw-bold fs-6 mb-1">${escapeHTML(item.title)}</h5>
              <p class="small text-white-50 mb-0">${escapeHTML(item.caption)}</p>
            </div>
          </div>
        </div>`).join('');
      observeReveals(grid);
    };

    render('all');
    filters.forEach((btn) => {
      btn.addEventListener('click', () => {
        filters.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.filter || 'all');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Downloads Page Engine (downloads.html)
     ------------------------------------------------------------------------ */
  function initDownloadsPage() {
    const grid = document.getElementById('downloadsGrid');
    const filters = document.querySelectorAll('#downloadFilters .filter-chip');
    if (!grid || !window.PANACEA_DOWNLOADS) return;

    const render = (cat) => {
      const items = cat === 'all' ? window.PANACEA_DOWNLOADS : window.PANACEA_DOWNLOADS.filter((d) => d.category === cat);
      grid.innerHTML = items.map((d, idx) => `
        <div class="col-12 col-md-6 col-lg-4 reveal reveal-up delay-${(idx % 3) + 1}">
          <div class="download-card">
            <div class="d-flex align-items-start justify-content-between mb-2">
              <div class="download-icon-box mb-0"><i class="bi ${escapeHTML(d.icon)}"></i></div>
              <span class="badge bg-tint text-brand border rounded-pill px-3 py-2 fw-semibold">${escapeHTML(d.category)}</span>
            </div>
            <h3 class="fs-5 fw-bold mt-3 mb-2">${escapeHTML(d.title)}</h3>
            <p class="small text-body flex-grow-1">${escapeHTML(d.summary)}</p>
            <div class="small text-muted mb-3"><i class="bi bi-file-earmark-pdf text-danger me-1"></i>${escapeHTML(d.pages)} · ${escapeHTML(d.size)}</div>
            <button type="button" class="btn btn-panacea btn-sm w-100" onclick="openBrochurePreview('${escapeHTML(d.id)}')">
              <i class="bi bi-eye"></i> Preview & Print PDF
            </button>
          </div>
        </div>`).join('');
      observeReveals(grid);
    };

    render('all');
    filters.forEach((btn) => {
      btn.addEventListener('click', () => {
        filters.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.filter || 'all');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form + Careers Modal + Footer Newsletter
     ------------------------------------------------------------------------ */
  function initForms() {
    // Contact Enquiry Form
    const contactForm = document.getElementById('panaceaContactForm');
    if (contactForm) {
      const msgBox = contactForm.querySelector('#enquiryMessage');
      const params = new URLSearchParams(window.location.search);
      const singleProd = params.get('product');
      const fromBasket = params.get('from') === 'basket';

      if (msgBox && singleProd) {
        msgBox.value = `Hello Panacea Agro team,\nPlease share details, availability, and quotation for: ${singleProd}.`;
      } else if (msgBox && fromBasket) {
        const names = readBasket().map(getProductById).filter(Boolean).map((p) => `- ${p.name} (${p.code})`);
        if (names.length) {
          msgBox.value = `Hello Panacea Agro team,\nPlease share bulk / dealer quotation and technical details for the following shortlisted products:\n${names.join('\n')}`;
        }
      }

      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!contactForm.checkValidity()) {
          contactForm.classList.add('was-validated');
          window.showPanaceaToast('Please fill in all required fields correctly.', 'warning');
          return;
        }
        const alertBox = document.getElementById('contactSuccessAlert');
        if (alertBox) {
          alertBox.classList.remove('d-none');
          alertBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        contactForm.reset();
        contactForm.classList.remove('was-validated');
        window.showPanaceaToast('Demo enquiry captured! Connect this form to your backend/Formspree before launch.', 'success');
      });
    }

    // Careers Application Form
    const careerForm = document.getElementById('careerApplyForm');
    if (careerForm) {
      const roleButtons = document.querySelectorAll('[data-apply-role]');
      const roleField = careerForm.querySelector('#applyRoleInput');
      roleButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (roleField) roleField.value = btn.dataset.applyRole || '';
        });
      });
      careerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!careerForm.checkValidity()) {
          careerForm.classList.add('was-validated');
          return;
        }
        const modalEl = document.getElementById('careerApplyModal');
        if (modalEl && window.bootstrap && bootstrap.Modal) {
          bootstrap.Modal.getInstance(modalEl)?.hide();
        }
        careerForm.reset();
        careerForm.classList.remove('was-validated');
        window.showPanaceaToast('Application saved locally (demo). Connect HR email endpoint for live submissions.', 'success');
      });
    }

    // Footer Newsletter Mini-Forms
    document.querySelectorAll('.footer-newsletter-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (!input || !input.value.trim() || !input.checkValidity()) {
          window.showPanaceaToast('Please enter a valid email address.', 'warning');
          return;
        }
        input.value = '';
        window.showPanaceaToast('Subscribed to Panacea Agro crop updates!', 'success');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Auto-update Copyright Year
     ------------------------------------------------------------------------ */
  function initYear() {
    document.querySelectorAll('.js-current-year').forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ------------------------------------------------------------------------
     Premium Motion FX: Ambient Particles, 3D Tilt Spotlight, Parallax &
     Magnetic Buttons (Automatically respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  function initAmbientParticles() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = document.querySelectorAll('.hero-section, .page-hero, .section-emerald-glow');
    targets.forEach((sec) => {
      if (sec.querySelector('.ambient-fx-canvas')) return;
      const canvas = document.createElement('canvas');
      canvas.className = 'ambient-fx-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      sec.appendChild(canvas);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let w = 0;
      let h = 0;
      let particles = [];
      let rafId = null;

      const resize = () => {
        const rect = sec.getBoundingClientRect();
        w = canvas.width = Math.max(1, Math.floor(rect.width));
        h = canvas.height = Math.max(1, Math.floor(rect.height));
        const count = Math.min(28, Math.max(12, Math.floor(w / 52)));
        particles = Array.from({ length: count }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1.4 + Math.random() * 2.8,
          vx: (Math.random() - 0.5) * 0.35,
          vy: -0.18 - Math.random() * 0.42,
          a: 0.2 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2
        }));
      };

      const draw = (t) => {
        ctx.clearRect(0, 0, w, h);
        for (const p of particles) {
          p.x += p.vx + Math.sin(t * 0.001 + p.phase) * 0.16;
          p.y += p.vy;
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;

          const pulse = 0.72 + Math.sin(t * 0.0025 + p.phase) * 0.28;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(175, 238, 68, ${(p.a * pulse).toFixed(3)})`;
          ctx.fill();
        }
        rafId = requestAnimationFrame(draw);
      };

      resize();
      window.addEventListener('resize', resize, { passive: true });
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting && !rafId) rafId = requestAnimationFrame(draw);
            else if (!e.isIntersecting && rafId) { cancelAnimationFrame(rafId); rafId = null; }
          });
        });
        io.observe(sec);
      } else {
        rafId = requestAnimationFrame(draw);
      }
    });
  }

  function initCardTiltAndSpotlight() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const selector = '.cat-card, .product-card, .info-card, .glass-feature-card, .testimonial-card, .pipeline-step';
    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest(selector);
      if (!card) return;
      card.classList.add('fx-tilt-card');
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;
      const rx = (0.5 - py) * 6;
      const ry = (px - 0.5) * 6;
      card.style.setProperty('--mx', `${x.toFixed(1)}px`);
      card.style.setProperty('--my', `${y.toFixed(1)}px`);
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    });

    document.addEventListener('mouseout', (e) => {
      const card = e.target.closest(selector);
      if (!card) return;
      if (card.contains(e.relatedTarget)) return;
      card.style.transform = '';
    });
  }

  function initMagneticButtons() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    document.querySelectorAll('.btn-panacea, .btn-lime').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 2).toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  function initScrollParallax() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const layers = document.querySelectorAll('.hero-bg, .page-hero-bg');
    if (!layers.length) return;
    let ticking = false;
    const update = () => {
      const y = window.scrollY || 0;
      if (y < 900) {
        layers.forEach((el) => {
          el.style.backgroundPosition = `center calc(50% + ${(y * 0.16).toFixed(1)}px)`;
        });
      }
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
  }

  /* V3 Glossy FX: Floating Hero Glass Cluster, Trailing Cursor Aura & Click Ripples */
  function initHeroGlassCluster() {
    const hero = document.querySelector('.hero-section');
    if (!hero || hero.querySelector('.hero-float-cluster')) return;
    const cluster = document.createElement('div');
    cluster.className = 'hero-float-cluster';
    cluster.setAttribute('aria-hidden', 'true');
    cluster.innerHTML = `
      <div class="hero-glass-chip">
        <span class="chip-ico"><i class="bi bi-flower1"></i></span>
        <div><div class="chip-title">Residue-Free Bio Tech</div><div class="chip-sub">Export-crop safe formulas</div></div>
      </div>
      <div class="hero-glass-chip">
        <span class="chip-ico"><i class="bi bi-moisture"></i></span>
        <div><div class="chip-title">100% Drip Soluble</div><div class="chip-sub">Zero emitter clogging</div></div>
      </div>
      <div class="hero-glass-chip">
        <span class="chip-ico"><i class="bi bi-shield-check"></i></span>
        <div><div class="chip-title">12 Specialized Lines</div><div class="chip-sub">31+ quality-tested items</div></div>
      </div>`;
    hero.appendChild(cluster);
  }

  function initCursorGlowAura() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const aura = document.createElement('div');
    aura.className = 'fx-cursor-glow';
    aura.setAttribute('aria-hidden', 'true');
    document.body.appendChild(aura);

    let tx = -300, ty = -300, cx = -300, cy = -300;
    let running = false;

    const tick = () => {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      aura.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - cx) > 0.4 || Math.abs(ty - cy) > 0.4) {
        requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    document.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      aura.classList.add('is-active');
      const interactive = e.target.closest('a, button, .cat-card, .product-card, .gallery-tile');
      aura.classList.toggle('is-hovering', !!interactive);
      if (!running) {
        running = true;
        requestAnimationFrame(tick);
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => aura.classList.remove('is-active'));
  }

  function initClickRipples() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const selector = '.btn-panacea, .btn-lime, .btn-outline-panacea, .btn-glass-light, .filter-chip, .crop-nav-pills .nav-link';
    document.addEventListener('click', (e) => {
      const target = e.target.closest(selector);
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'fx-ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      target.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  }

  /* Mobile dropdown submenu toggle (keeps parent About Us / Products links clickable) */
  function initMobileSubToggles() {
    document.querySelectorAll('.mobile-sub-toggle').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const navItem = btn.closest('.nav-item.dropdown');
        const menu = navItem ? navItem.querySelector(':scope > .dropdown-menu') : null;
        if (!menu) return;
        const willOpen = !menu.classList.contains('show');
        // Close sibling dropdowns
        document.querySelectorAll('.site-navbar .dropdown-menu.show').forEach((m) => {
          if (m !== menu) m.classList.remove('show');
        });
        document.querySelectorAll('.mobile-sub-toggle').forEach((b) => {
          if (b !== btn) b.setAttribute('aria-expanded', 'false');
        });
        menu.classList.toggle('show', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });
  }

  /* Native Interactive Leaflet Map (Avoids Chromium OOPIF iframe scaling bug) */
  function initContactMap() {
    const mapEl = document.getElementById('panaceaLeafletMap');
    if (!mapEl) return;
    if (!window.L) {
      mapEl.innerHTML = `
        <div class="d-flex flex-column align-items-center justify-content-center h-100 p-4 text-center">
          <div class="info-icon-circle mb-2"><i class="bi bi-geo-alt-fill"></i></div>
          <div class="fw-bold text-heading mb-1">Panacea Agro India Pvt. Ltd.</div>
          <div class="small text-muted mb-3">Shop No. 6, Sr. No. 1560/1, Panchvati, Nashik - 422003</div>
          <a href="https://maps.google.com/?q=Panchvati+Nashik+Maharashtra+422003" target="_blank" rel="noopener" class="btn btn-panacea btn-sm">Open Google Maps</a>
        </div>`;
      return;
    }

    const coords = [20.00669, 73.79357];
    const map = window.L.map(mapEl, {
      center: coords,
      zoom: 15,
      scrollWheelZoom: false
    });

    const isFileProtocol = window.location.protocol === 'file:';
    const osmLayer = window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    });
    const esriLayer = window.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
      attribution: 'Tiles &copy; Esri'
    });

    const primaryLayer = isFileProtocol ? esriLayer : osmLayer;
    const backupLayer = isFileProtocol ? osmLayer : esriLayer;

    primaryLayer.addTo(map);
    let fallbackAdded = false;
    primaryLayer.on('tileerror', () => {
      if (fallbackAdded) return;
      fallbackAdded = true;
      map.removeLayer(primaryLayer);
      backupLayer.addTo(map);
    });

    const pinIcon = window.L.divIcon({
      className: 'panacea-map-pin',
      html: '<div class="panacea-pin-dot"></div>',
      iconSize: [34, 34],
      iconAnchor: [17, 34],
      popupAnchor: [0, -34]
    });

    const marker = window.L.marker(coords, { icon: pinIcon }).addTo(map);
    marker.bindPopup(`
      <div style="min-width:190px;">
        <div style="font-weight:700;color:#0a6a1e;margin-bottom:4px;">Panacea Agro India Pvt. Ltd.</div>
        <div style="font-size:12px;color:#465b4e;margin-bottom:6px;">Shop No. 6, Sr. No. 1560/1, Near English School, Panchvati, Nashik - 422003</div>
        <a href="https://maps.google.com/?q=Panchvati+Nashik+Maharashtra+422003" target="_blank" rel="noopener" style="font-size:12px;font-weight:700;color:#0a6a1e;">Get Directions &rarr;</a>
      </div>
    `).openPopup();

    setTimeout(() => map.invalidateSize(), 250);
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => map.invalidateSize()).observe(mapEl);
    }
  }

  /* ------------------------------------------------------------------------
     Initialize Everything
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initScrollChrome();
    initMegaMenu();
    initMobileSubToggles();
    initContactMap();
    ensureBasketDrawer();
    syncBasketUI();
    initHomeSections();
    initCataloguePage();
    initGalleryPage();
    initDownloadsPage();
    initForms();
    initYear();
    observeReveals(document);
    initCounters();
    initAmbientParticles();
    initCardTiltAndSpotlight();
    initMagneticButtons();
    initScrollParallax();
    initHeroGlassCluster();
    initCursorGlowAura();
    initClickRipples();
  });
})();
