/* ==========================================================================
   EXPOVERSE — Multi-Brand Advertisement Exhibition
   Interactive Logic, Slideshow & GSAP Animations
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Brand Advertisement Dataset (8 Unique Participating Brands)
     ------------------------------------------------------------------------ */
  const BRANDS = [
    {
      id: 'aurevia',
      name: 'AURÉVIA',
      industry: 'Premium Chocolate',
      category: 'Chocolate',
      headline: 'Single-Origin Cacao, Sculpted in Gold.',
      description:
        'Hand-tempered 72% dark couverture truffles infused with roasted hazelnut praline and 24-karat edible gold leaf.',
      offer: 'EXHIBITION TASTING · 15% OFF',
      image: 'assets/aurevia.jpg',
      alt: 'AURÉVIA sculpted dark chocolate truffles with gold leaf on a dark slate pedestal',
      booth: 'Booth C2 · Gastronomy Wing',
      specs: ['72% Madagascar Cacao', 'Small-Batch Tempered', 'Gift Coffret Edition'],
      monogram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 3 20 20 4 20 12 3"/></svg>`
    },
    {
      id: 'glow-beauty',
      name: 'GLOW BEAUTY',
      industry: 'Beauty & Skincare',
      category: 'Beauty',
      headline: 'Clinical Radiance Meets Botanical Science.',
      description:
        'Encapsulated 15% Vitamin-C elixir and barrier-repair peptide cream engineered for luminous, glass-skin hydration.',
      offer: 'VIP SAMPLE KIT · 20% OFF',
      image: 'assets/glow-beauty.jpg',
      alt: 'GLOW BEAUTY frosted glass serum dropper bottle and cream jar on dark obsidian glass',
      booth: 'Booth B1 · Beauty Atrium',
      specs: ['15% Stabilized Vitamin C', 'Dermatologist Tested', 'Refillable Glass'],
      monogram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>`
    },
    {
      id: 'tech-nova',
      name: 'TECH NOVA',
      industry: 'Electronics',
      category: 'Electronics',
      headline: 'Sound Sculpted in Pure Titanium.',
      description:
        'Adaptive spatial audio headphones and ultra-thin titanium wearables engineered for studio-grade clarity anywhere.',
      offer: 'EXHIBITION LAUNCH · 25% OFF',
      image: 'assets/tech-nova.jpg',
      alt: 'TECH NOVA matte-black wireless headphones and titanium smartwatch with subtle blue rim lighting',
      booth: 'Booth A1 · Flagship Pavilion',
      specs: ['360° Spatial Audio', '48h Battery Life', 'Aerospace Titanium'],
      monogram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
    },
    {
      id: 'urban-edge',
      name: 'URBAN EDGE',
      industry: 'Fashion & Lifestyle',
      category: 'Fashion',
      headline: 'Architectural Outerwear for Motion.',
      description:
        'Weather-sealed technical tailoring paired with full-grain minimalist sneakers built for modern metropolitan life.',
      offer: 'RUNWAY PREVIEW · 20% OFF',
      image: 'assets/urban-edge.jpg',
      alt: 'URBAN EDGE structured charcoal technical jacket and minimalist leather sneakers',
      booth: 'Booth F4 · Style Gallery',
      specs: ['Waterproof 3-Layer Shell', 'Italian Calfskin', 'Limited Capsule'],
      monogram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><line x1="4" y1="12" x2="20" y2="12"/></svg>`
    },
    {
      id: 'fresh-harvest',
      name: 'FRESH HARVEST',
      industry: 'Food & Beverages',
      category: 'Food',
      headline: 'Cold-Pressed Botanical Citrus Elixirs.',
      description:
        'Sun-ripened blood orange, wild rosemary, and cold-filtered mountain spring water bottled within six hours of harvest.',
      offer: 'TASTING BAR · BUY 2 GET 1',
      image: 'assets/fresh-harvest.jpg',
      alt: 'FRESH HARVEST cold-pressed blood orange botanical elixir with rosemary and ice',
      booth: 'Booth C5 · Gastronomy Wing',
      specs: ['100% Organic Press', 'Zero Added Sugar', 'Recyclable Glass'],
      monogram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
    },
    {
      id: 'pure-living',
      name: 'PURE LIVING',
      industry: 'Home & Lifestyle',
      category: 'Lifestyle',
      headline: 'Quiet Luxury for Intentional Spaces.',
      description:
        'Hand-thrown matte ceramic diffusers, organic Belgian linen throws, and cedarwood amber candles for calm interiors.',
      offer: 'HOME CURATION · 15% OFF',
      image: 'assets/pure-living.jpg',
      alt: 'PURE LIVING matte ceramic aroma diffuser, organic linen throw, and amber glass candle',
      booth: 'Booth L2 · Living Pavilion',
      specs: ['Artisan Stoneware', '100% Soy & Beeswax', 'OEKO-TEX Linen'],
      monogram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z"/></svg>`
    },
    {
      id: 'velvet-touch',
      name: 'VELVET TOUCH',
      industry: 'Cosmetics',
      category: 'Beauty',
      headline: 'Weightless Pigment. Couture Finish.',
      description:
        'Micro-milled satin eyeshadows and hydrating matte-velvet lipsticks encased in brushed gold and obsidian silhouettes.',
      offer: 'EXHIBITION GIFT WITH SET',
      image: 'assets/velvet-touch.jpg',
      alt: 'VELVET TOUCH matte-black and brushed-gold lipsticks with satin eyeshadow palette',
      booth: 'Booth B3 · Beauty Atrium',
      specs: ['12-Hour Satin Wear', 'Cruelty-Free Formula', 'Magnetic Gold Case'],
      monogram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`
    },
    {
      id: 'nova-fit',
      name: 'NOVA FIT',
      industry: 'Fitness & Wellness',
      category: 'Lifestyle',
      headline: 'Precision Recovery & Smart Hydration.',
      description:
        'UV-purifying insulated hydration flasks, carbon-fiber resistance systems, and percussive recovery tools for peak output.',
      offer: 'ATHLETE BUNDLE · 20% OFF',
      image: 'assets/nova-fit.jpg',
      alt: 'NOVA FIT matte-graphite smart hydration bottle, carbon-fiber bands, and recovery tool',
      booth: 'Booth L6 · Wellness Zone',
      specs: ['UV-C Self-Cleaning', 'Carbon-Core Resistance', 'USB-C Fast Charge'],
      monogram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`
    }
  ];

  /* ------------------------------------------------------------------------
     2. DOM References & Application State
     ------------------------------------------------------------------------ */
  const els = {
    brandGrid: document.getElementById('brandGrid'),
    galleryCount: document.getElementById('galleryCount'),
    emptyState: document.getElementById('emptyState'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    searchInput: document.getElementById('brandSearch'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    featuredViewBtn: document.getElementById('featuredViewBtn'),
    launchSlideshowBtn: document.getElementById('launchSlideshowBtn'),
    experienceTheaterBtn: document.getElementById('experienceTheaterBtn'),
    mobileMenuToggle: document.getElementById('mobileMenuToggle'),
    mobileDrawer: document.getElementById('mobileDrawer'),
    mobileNavLinks: document.querySelectorAll('.mobile-nav-link, .mobile-drawer-cta'),
    backToTopBtn: document.getElementById('backToTopBtn'),
    // Modal Elements
    adModal: document.getElementById('adModal'),
    modalBackdrop: document.getElementById('modalBackdrop'),
    modalShell: document.getElementById('modalShell'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    modalCloseSecondary: document.getElementById('modalCloseSecondary'),
    modalPrevBtn: document.getElementById('modalPrevBtn'),
    modalNextBtn: document.getElementById('modalNextBtn'),
    modalNextCta: document.getElementById('modalNextCta'),
    slideshowToggleBtn: document.getElementById('slideshowToggleBtn'),
    slideshowIcon: document.getElementById('slideshowIcon'),
    slideshowLabel: document.getElementById('slideshowLabel'),
    slideshowProgressBar: document.getElementById('slideshowProgressBar'),
    modalCounter: document.getElementById('modalCounter'),
    modalCategory: document.getElementById('modalCategory'),
    modalImage: document.getElementById('modalImage'),
    modalBrandMark: document.getElementById('modalBrandMark'),
    modalBrandName: document.getElementById('modalBrandName'),
    modalIndustry: document.getElementById('modalIndustry'),
    modalOfferBadge: document.getElementById('modalOfferBadge'),
    modalHeadline: document.getElementById('modalHeadline'),
    modalDescription: document.getElementById('modalDescription'),
    modalSpecs: document.getElementById('modalSpecs')
  };

  const state = {
    activeCategory: 'All Brands',
    searchQuery: '',
    filteredBrands: [...BRANDS],
    modalOpen: false,
    activeModalIndex: 0,
    slideshowPlaying: true,
    slideshowIntervalMs: 5000,
    slideshowTimer: null,
    progressTween: null,
    lastFocusedElement: null
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     3. Gallery Rendering & Filtering
     ------------------------------------------------------------------------ */
  function createBrandCardHTML(brand) {
    return `
      <article class="brand-card" data-id="${brand.id}" data-category="${brand.category}">
        <div class="card-header">
          <div class="card-identity">
            <span class="brand-monogram" aria-hidden="true">${brand.monogram}</span>
            <div>
              <h3 class="card-brand-name">${brand.name}</h3>
              <p class="card-category-label">${brand.industry}</p>
            </div>
          </div>
        </div>

        <div class="card-media">
          <img
            src="${brand.image}"
            alt="${brand.alt}"
            class="card-image"
            loading="lazy"
          >
          <div class="card-offer-wrap">
            <span class="promo-badge">${brand.offer}</span>
          </div>
        </div>

        <div class="card-body">
          <h4 class="card-headline">${brand.headline}</h4>
          <p class="card-description">${brand.description}</p>
        </div>

        <div class="card-footer">
          <button
            type="button"
            class="btn btn-primary card-view-btn"
            data-brand-id="${brand.id}"
            aria-label="View Advertisement for ${brand.name}"
          >
            View Advertisement
          </button>
        </div>
      </article>
    `;
  }

  function getFilteredBrands() {
    const query = state.searchQuery.trim().toLowerCase();
    return BRANDS.filter((brand) => {
      const matchesCategory =
        state.activeCategory === 'All Brands' ||
        brand.category === state.activeCategory ||
        (state.activeCategory === 'Lifestyle' && brand.id === 'urban-edge');
      const matchesSearch =
        !query ||
        brand.name.toLowerCase().includes(query) ||
        brand.industry.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }

  function renderGallery(animateTransition = false) {
    state.filteredBrands = getFilteredBrands();
    const count = state.filteredBrands.length;

    els.galleryCount.textContent = `Showing ${count} of ${BRANDS.length} brands`;

    if (count === 0) {
      els.brandGrid.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.brandGrid.innerHTML = state.filteredBrands.map(createBrandCardHTML).join('');

    if (animateTransition && window.gsap && !prefersReducedMotion) {
      gsap.fromTo(
        els.brandGrid.querySelectorAll('.brand-card'),
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform'
        }
      );
    }
  }

  function setCategory(category) {
    state.activeCategory = category;
    els.filterButtons.forEach((btn) => {
      const isSelected = btn.dataset.category === category;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });
    renderGallery(true);
  }

  function resetFilters() {
    state.searchQuery = '';
    els.searchInput.value = '';
    els.clearSearchBtn.hidden = true;
    setCategory('All Brands');
  }

  /* ------------------------------------------------------------------------
     4. Full-Screen Advertisement Modal & Auto-Slideshow
     ------------------------------------------------------------------------ */
  function renderModalContent(index) {
    const brand = BRANDS[index];
    if (!brand) return;

    const paddedIndex = String(index + 1).padStart(2, '0');
    const paddedTotal = String(BRANDS.length).padStart(2, '0');

    els.modalCounter.textContent = `${paddedIndex} / ${paddedTotal}`;
    els.modalCategory.textContent = `${brand.category} · ${brand.booth}`;
    els.modalImage.src = brand.image;
    els.modalImage.alt = brand.alt;
    els.modalBrandMark.innerHTML = brand.monogram;
    els.modalBrandName.textContent = brand.name;
    els.modalIndustry.textContent = brand.industry;
    els.modalOfferBadge.textContent = brand.offer;
    els.modalHeadline.textContent = brand.headline;
    els.modalDescription.textContent = brand.description;

    els.modalSpecs.innerHTML = brand.specs
      .map((spec) => `<span class="modal-spec-chip">${spec}</span>`)
      .join('');

    if (window.gsap && !prefersReducedMotion) {
      gsap.fromTo(
        [els.modalImage, els.modalHeadline, els.modalDescription],
        { opacity: 0.25, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out' }
      );
    }
  }

  function clearSlideshowTimers() {
    if (state.slideshowTimer) {
      clearTimeout(state.slideshowTimer);
      state.slideshowTimer = null;
    }
    if (state.progressTween) {
      state.progressTween.kill();
      state.progressTween = null;
    }
  }

  function scheduleNextSlide() {
    clearSlideshowTimers();
    if (!state.modalOpen || !state.slideshowPlaying) {
      els.slideshowProgressBar.style.width = '0%';
      return;
    }

    if (window.gsap && !prefersReducedMotion) {
      els.slideshowProgressBar.style.width = '0%';
      state.progressTween = gsap.to(els.slideshowProgressBar, {
        width: '100%',
        duration: state.slideshowIntervalMs / 1000,
        ease: 'none'
      });
    } else {
      els.slideshowProgressBar.style.width = '100%';
    }

    state.slideshowTimer = setTimeout(() => {
      stepModalSlide(1);
    }, state.slideshowIntervalMs);
  }

  function updateSlideshowButtonUI() {
    if (state.slideshowPlaying) {
      els.slideshowIcon.innerHTML = '&#10074;&#10074;';
      els.slideshowLabel.textContent = 'Pause Slideshow';
      els.slideshowToggleBtn.setAttribute('aria-label', 'Pause automatic slideshow');
    } else {
      els.slideshowIcon.innerHTML = '&#9654;';
      els.slideshowLabel.textContent = 'Resume Slideshow';
      els.slideshowToggleBtn.setAttribute('aria-label', 'Resume automatic slideshow');
    }
  }

  function toggleSlideshow() {
    state.slideshowPlaying = !state.slideshowPlaying;
    updateSlideshowButtonUI();
    scheduleNextSlide();
  }

  function stepModalSlide(delta) {
    state.activeModalIndex = (state.activeModalIndex + delta + BRANDS.length) % BRANDS.length;
    renderModalContent(state.activeModalIndex);
    scheduleNextSlide();
  }

  function openModalByBrandId(brandId, autoPlay = true) {
    const index = BRANDS.findIndex((b) => b.id === brandId);
    state.activeModalIndex = index >= 0 ? index : 0;
    state.slideshowPlaying = autoPlay;
    state.modalOpen = true;
    state.lastFocusedElement = document.activeElement;

    renderModalContent(state.activeModalIndex);
    updateSlideshowButtonUI();

    els.adModal.hidden = false;
    document.body.classList.add('modal-open');

    if (window.gsap && !prefersReducedMotion) {
      gsap.fromTo(
        els.modalBackdrop,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: 'power2.out' }
      );
      gsap.fromTo(
        els.modalShell,
        { opacity: 0, scale: 0.96, y: 16 },
        { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      );
    }

    els.modalCloseBtn.focus();
    scheduleNextSlide();
  }

  function closeModal() {
    if (!state.modalOpen) return;
    state.modalOpen = false;
    clearSlideshowTimers();

    const finishClose = () => {
      els.adModal.hidden = true;
      document.body.classList.remove('modal-open');
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
        state.lastFocusedElement.focus();
      }
    };

    if (window.gsap && !prefersReducedMotion) {
      gsap.to(els.modalBackdrop, { opacity: 0, duration: 0.22, ease: 'power2.in' });
      gsap.to(els.modalShell, {
        opacity: 0,
        scale: 0.97,
        y: 10,
        duration: 0.22,
        ease: 'power2.in',
        onComplete: finishClose
      });
    } else {
      finishClose();
    }
  }

  /* ------------------------------------------------------------------------
     5. Navigation, Mobile Drawer & Back-to-Top
     ------------------------------------------------------------------------ */
  function toggleMobileMenu(forceState) {
    const isOpen =
      typeof forceState === 'boolean'
        ? forceState
        : els.mobileMenuToggle.getAttribute('aria-expanded') !== 'true';

    els.mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    els.mobileDrawer.classList.toggle('open', isOpen);
    els.mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  }

  function handleScrollUI() {
    const scrolled = window.scrollY > 420;
    els.backToTopBtn.hidden = !scrolled;
  }

  /* ------------------------------------------------------------------------
     6. Event Listeners
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Category filter buttons
    els.filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        setCategory(btn.dataset.category);
      });
    });

    // Search input
    els.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      els.clearSearchBtn.hidden = state.searchQuery.length === 0;
      renderGallery(true);
    });

    els.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      els.searchInput.value = '';
      els.clearSearchBtn.hidden = true;
      renderGallery(true);
      els.searchInput.focus();
    });

    els.resetFiltersBtn.addEventListener('click', resetFilters);

    // Event delegation for gallery "View Advertisement" buttons
    els.brandGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.card-view-btn');
      if (!btn) return;
      openModalByBrandId(btn.dataset.brandId, true);
    });

    // Featured & Exhibition theater triggers
    els.featuredViewBtn.addEventListener('click', () => {
      openModalByBrandId('tech-nova', true);
    });

    els.launchSlideshowBtn.addEventListener('click', () => {
      openModalByBrandId(BRANDS[0].id, true);
    });

    els.experienceTheaterBtn.addEventListener('click', () => {
      openModalByBrandId(BRANDS[0].id, true);
    });

    // Modal controls
    els.modalCloseBtn.addEventListener('click', closeModal);
    els.modalCloseSecondary.addEventListener('click', closeModal);
    els.modalBackdrop.addEventListener('click', closeModal);
    els.modalPrevBtn.addEventListener('click', () => stepModalSlide(-1));
    els.modalNextBtn.addEventListener('click', () => stepModalSlide(1));
    els.modalNextCta.addEventListener('click', () => stepModalSlide(1));
    els.slideshowToggleBtn.addEventListener('click', toggleSlideshow);

    // Keyboard shortcuts for modal
    document.addEventListener('keydown', (e) => {
      if (!state.modalOpen) return;
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowRight') {
        stepModalSlide(1);
      } else if (e.key === 'ArrowLeft') {
        stepModalSlide(-1);
      }
    });

    // Mobile drawer
    els.mobileMenuToggle.addEventListener('click', () => toggleMobileMenu());
    els.mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => toggleMobileMenu(false));
    });

    // Scroll & Back-to-top
    window.addEventListener('scroll', handleScrollUI, { passive: true });
    els.backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. GSAP & ScrollTrigger Animations (Respecting prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  function initAnimations() {
    if (!window.gsap || prefersReducedMotion) return;

    if (window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Hero text entrance
    gsap.from('.hero-animate', {
      opacity: 0,
      y: 26,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform'
    });

    // Hero floating cards entrance
    gsap.from('.floating-card', {
      opacity: 0,
      scale: 0.92,
      y: 24,
      duration: 0.85,
      stagger: 0.14,
      delay: 0.25,
      ease: 'power3.out'
    });

    // Subtle continuous floating motion
    gsap.to('.floating-card-secondary', {
      y: -10,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    gsap.to('.floating-card-tertiary', {
      y: 10,
      duration: 3.6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    if (!window.ScrollTrigger) return;

    // Smooth section reveals
    gsap.utils.toArray('.reveal-section').forEach((section) => {
      gsap.from(section, {
        opacity: 0,
        y: 28,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 86%',
          once: true
        }
      });
    });

    // Staggered brand cards on initial scroll
    gsap.from('.brand-card', {
      opacity: 0,
      y: 28,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '#brandGrid',
        start: 'top 84%',
        once: true
      }
    });

    // Featured spotlight reveal
    gsap.from('.reveal-featured', {
      opacity: 0,
      y: 32,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '.reveal-featured',
        start: 'top 84%',
        once: true
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Initialize
     ------------------------------------------------------------------------ */
  function init() {
    renderGallery(false);
    bindEvents();
    handleScrollUI();
    initAnimations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
