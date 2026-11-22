/**
 * Bilkes Kesici Takım — Interactive Controller
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Header Scroll Elevation & Mobile Navigation
  const siteHeader = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileToggleIcon = document.getElementById('mobileToggleIcon');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateHeaderState() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  function setMobileMenu(open) {
    if (!navMenu || !mobileToggle) return;
    navMenu.classList.toggle('active', open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    if (mobileToggleIcon) {
      mobileToggleIcon.className = open ? 'ph ph-x' : 'ph ph-list';
    }
  }

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      setMobileMenu(!navMenu.classList.contains('active'));
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        setMobileMenu(false);
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });
  }

  // Scroll Spy
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 140;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        const match = document.querySelector(`.nav-link[href="#${id}"]`);
        if (match) {
          navLinks.forEach(l => l.classList.remove('active'));
          match.classList.add('active');
        }
      }
    });
  }, { passive: true });

  // 2. Search Modal (Ctrl+K)
  const searchBtn = document.getElementById('searchBtn');
  const searchModal = document.getElementById('searchModal');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  const searchResultsList = document.getElementById('searchResultsList');

  const productsDatabase = {
    tr: [
      { title: "DİA Kesici Takımlar (PCD Elmas)", cat: "CAT-01 · PCD Elmas", target: "#section-products" },
      { title: "Takma Uçlu Kesici Takımlar", cat: "CAT-02 · Değiştirilebilir Uç", target: "#section-products" },
      { title: "Göbekli Hard Metal Kesici Takımlar", cat: "CAT-03 · Hard Metal", target: "#section-products" },
      { title: "Saplı Hard Metal Kesici Takımlar", cat: "CAT-04 · Saplı Takım", target: "#section-products" },
      { title: "Karbür Freze Kesici Takımlar", cat: "CAT-05 · Solid Carbide", target: "#section-products" },
      { title: "2026 Genel Ürün Kataloğu", cat: "e-Katalog PDF", target: "#section-catalog" },
      { title: "Özel Takım İmalatı ve Tasarım", cat: "Hizmet", target: "#section-workflow" },
      { title: "PCD & Karbür Hassas Bileme Servisi", cat: "Hizmet", target: "#section-workflow" }
    ],
    en: [
      { title: "DIA Cutting Tools (PCD Diamond)", cat: "CAT-01 · PCD Diamond", target: "#section-products" },
      { title: "Insert Type Cutting Tools", cat: "CAT-02 · Indexable Insert", target: "#section-products" },
      { title: "Bore-Mounted Hard Metal Tools", cat: "CAT-03 · Hard Metal", target: "#section-products" },
      { title: "Shank-Type Hard Metal Tools", cat: "CAT-04 · Shank Tool", target: "#section-products" },
      { title: "Solid Carbide Milling Cutters", cat: "CAT-05 · Solid Carbide", target: "#section-products" },
      { title: "2026 General Product Catalog", cat: "e-Catalog PDF", target: "#section-catalog" },
      { title: "Custom Tool Design & Manufacturing", cat: "Service", target: "#section-workflow" },
      { title: "PCD & Carbide Precision Sharpening", cat: "Service", target: "#section-workflow" }
    ]
  };

  function openSearch() {
    if (!searchModal) return;
    searchModal.classList.add('active');
    searchModal.setAttribute('aria-hidden', 'false');
    setTimeout(() => searchInput && searchInput.focus(), 80);
    renderSearchResults('');
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.classList.remove('active');
    searchModal.setAttribute('aria-hidden', 'true');
    if (searchInput) searchInput.value = '';
  }

  function renderSearchResults(query) {
    if (!searchResultsList) return;
    const lang = window.currentLang || 'tr';
    const list = productsDatabase[lang] || productsDatabase.tr;
    const clean = query.toLowerCase().trim();
    const filtered = list.filter(
      item => item.title.toLowerCase().includes(clean) || item.cat.toLowerCase().includes(clean)
    );

    if (filtered.length === 0) {
      const emptyMsg = (window.translations && window.translations[lang]?.searchEmpty) || 'Eşleşen ürün veya hizmet bulunamadı.';
      searchResultsList.innerHTML = `<li style="padding: 16px; color: #64748b; text-align: center; font-size: 14px;">${emptyMsg}</li>`;
      return;
    }

    searchResultsList.innerHTML = filtered.map(item => `
      <li class="search-result-item" data-target="${item.target}">
        <div>
          <div style="font-weight: 600; color: #0b1636; font-size: 15px;">${item.title}</div>
          <div style="font-size: 12px; color: #8f110d; font-family: var(--font-mono); margin-top: 2px;">${item.cat}</div>
        </div>
        <i class="ph ph-arrow-right" style="font-size: 18px; color: #64748b;"></i>
      </li>
    `).join('');

    searchResultsList.querySelectorAll('.search-result-item').forEach(el => {
      el.addEventListener('click', () => {
        const target = el.getAttribute('data-target');
        closeSearch();
        const targetEl = document.querySelector(target);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  if (searchBtn) searchBtn.addEventListener('click', openSearch);
  if (searchClose) searchClose.addEventListener('click', closeSearch);
  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearch();
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
  }

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    }
    if (e.key === 'Escape' && searchModal && searchModal.classList.contains('active')) {
      closeSearch();
    }
  });

  // 3. Quote Form with WhatsApp Direct Handoff
  const quoteForm = document.getElementById('quoteForm');
  const quoteAlert = document.getElementById('quoteAlert');

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName')?.value || '';
      const phone = document.getElementById('clientPhone')?.value || '';
      const company = document.getElementById('clientCompany')?.value || '';
      const material = document.getElementById('clientMaterial')?.value || '';
      const service = document.getElementById('clientService')?.value || '';
      const message = document.getElementById('clientMessage')?.value || '';

      const waText = encodeURIComponent(
        `Merhaba Bilkes Kesici Takım Yetkilisi,\n\n` +
        `Web sitesi teklif formundan ulaşıyorum:\n` +
        `İsim: ${name}\n` +
        `Firma: ${company}\n` +
        `Telefon: ${phone}\n` +
        `Malzeme: ${material}\n` +
        `Hizmet: ${service}\n` +
        `Detay: ${message}`
      );
      const waUrl = `https://wa.me/905337273524?text=${waText}`;

      if (quoteAlert) {
        quoteAlert.style.display = 'block';
        quoteAlert.innerHTML = `
          <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 16px; margin-bottom: 20px;">
            <p style="color: #166534; font-weight: 700; font-size: 14px; margin-bottom: 6px;">Teklif talebiniz alındı.</p>
            <p style="color: #334155; font-size: 13px; margin-bottom: 12px;">Teknik ekibimiz en kısa sürede dönüş yapacaktır. Dilerseniz talebi doğrudan WhatsApp hattımıza da aktarabilirsiniz:</p>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary" style="font-size: 12px; padding: 10px 16px;">
              <i class="ph ph-whatsapp-logo"></i>
              <span>WhatsApp ile İlet</span>
            </a>
          </div>
        `;
      }
      quoteForm.reset();
    });
  }

  // 4. Hero Video Autoplay & Graceful Fallback
  const heroVideo = document.getElementById('heroVideo');
  if (heroVideo) {
    heroVideo.play().catch(() => {});
    heroVideo.addEventListener('error', () => {
      heroVideo.style.display = 'none';
    });
  }

  // 5. Products Carousel: Auto-Scroll Right + Hover Pause + Arrow Buttons & Keyboard Arrows
  const carouselContainer = document.getElementById('carouselContainer');
  const carousel = document.getElementById('productsCarousel');
  const btnLeft = document.getElementById('carouselBtnLeft');
  const btnRight = document.getElementById('carouselBtnRight');
  const headerLeft = document.getElementById('carouselHeaderLeft');
  const headerRight = document.getElementById('carouselHeaderRight');
  const statusPill = document.getElementById('carouselStatusPill');
  const statusText = document.getElementById('carouselStatusText');

  if (carousel && carouselContainer) {
    let autoScrollInterval = null;
    let isHovered = false;

    function getScrollStep() {
      const firstCard = carousel.querySelector('.card');
      return firstCard ? firstCard.offsetWidth + 24 : 380;
    }

    function scrollNext() {
      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      if (carousel.scrollLeft >= maxScroll - 15) {
        carousel.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        carousel.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
      }
    }

    function scrollPrev() {
      if (carousel.scrollLeft <= 15) {
        carousel.scrollTo({ left: carousel.scrollWidth, behavior: 'smooth' });
      } else {
        carousel.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
      }
    }

    function updateStatusUI(paused) {
      if (!statusPill || !statusText) return;
      statusPill.classList.toggle('paused', paused);
      const lang = window.currentLang || 'tr';
      if (typeof translations !== 'undefined' && translations[lang]) {
        statusText.textContent = paused
          ? translations[lang].carouselPaused
          : translations[lang].carouselAuto;
      }
    }

    function startAutoScroll() {
      if (autoScrollInterval) clearInterval(autoScrollInterval);
      autoScrollInterval = setInterval(() => {
        if (!isHovered) scrollNext();
      }, 3000);
    }

    function stopAutoScroll() {
      if (autoScrollInterval) {
        clearInterval(autoScrollInterval);
        autoScrollInterval = null;
      }
    }

    startAutoScroll();

    carouselContainer.addEventListener('mouseenter', () => {
      isHovered = true;
      stopAutoScroll();
      updateStatusUI(true);
    });

    carouselContainer.addEventListener('mouseleave', () => {
      isHovered = false;
      startAutoScroll();
      updateStatusUI(false);
    });

    [btnLeft, headerLeft].forEach(btn => {
      if (btn) btn.addEventListener('click', scrollPrev);
    });

    [btnRight, headerRight].forEach(btn => {
      if (btn) btn.addEventListener('click', scrollNext);
    });

    window.addEventListener('keydown', (e) => {
      if (isHovered) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          scrollPrev();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          scrollNext();
        }
      }
    });
  }
});
