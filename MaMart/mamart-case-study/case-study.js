document.documentElement.classList.add('js-motion');

const LIVE_DEMO_URL = '../mamart-prototype/dist/index.html';

const MODE_DATA = {
  buyer: {
    badge: 'Mode Buyer',
    accent: '#59c74a',
    fg: '#0f172a',
    title: 'Belanja Cepat dari Katalog hingga Lacak Pengiriman',
    desc: 'Pembeli menjelajahi Product Listing bergaya Tokopedia/Blibli, memasukkan produk ke keranjang lewat toast pintas, menerapkan voucher HEMAT10K, dan memantau 4 tahap pengantaran.',
    img: './assets/affinity/dashboard-buyer.png',
    alt: 'Pratinjau ruang kerja Buyer MaMart',
    flowText: 'Langkah 01: Buyer memilih produk di etalase dan menyelesaikan checkoutOrder().'
  },
  seller: {
    badge: 'Mode Seller Centre',
    accent: '#ff8c01',
    fg: '#0f172a',
    title: 'Kelola Etalase Toko, Tambah Produk, dan Proses Pesanan',
    desc: 'Penjual masuk melalui Account Popover, menambahkan produk baru yang langsung tayang di etalase Buyer, memproses pesanan menjadi Siap Dijemput, dan mengunduh laporan CSV.',
    img: './assets/affinity/dashboard-seller.png',
    alt: 'Pratinjau ruang kerja Seller Centre MaMart',
    flowText: 'Langkah 02: Seller menerima pesanan masuk, mengemas paket, lalu menjalankan processSellerOrder().'
  },
  driver: {
    badge: 'Mode Mitra Driver',
    accent: '#f5ce04',
    fg: '#0f172a',
    title: 'Ambil Pengantaran Lokal dan Perbarui Status Paket Langsung',
    desc: 'Mitra Driver melihat daftar paket yang sudah Siap Dijemput, mengklaim order ke pengantaran aktif, dan menandai pengiriman selesai saat tiba di tangan pembeli.',
    img: './assets/affinity/dashboard-driver.png',
    alt: 'Pratinjau ruang kerja Mitra Driver MaMart',
    flowText: 'Langkah 03: Driver menerima info penjemputan, mengambil paket via claimDriverJob(), dan mengantar.'
  },
  admin: {
    badge: 'Mode Panel Admin',
    accent: '#07c1f2',
    fg: '#0f172a',
    title: 'Awasi Ekosistem: Verifikasi Toko, Voucher, dan Batas SLA',
    desc: 'Admin menyetujui pendaftaran toko baru, menerbitkan voucher promo seperti BELANJA15K, dan menugaskan ulang driver jika pengiriman mendekati batas waktu SLA.',
    img: './assets/affinity/dashboard-admin.jpg',
    alt: 'Pratinjau ruang kerja Panel Admin MaMart',
    flowText: 'Pengawas 00: Admin memantau SLA seluruh peran dan menjalankan reassignDriver() bila diperlukan.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroSection = document.getElementById('top');
  const preloader = document.getElementById('page-preloader');
  const preloaderSweep = document.getElementById('preloader-sweep');
  const preloaderPercent = document.getElementById('preloader-percent');

  let preloaderRaf = null;
  let preloaderLeaveTimer = null;
  let preloaderFallbackTimer = null;

  const finishPreloader = () => {
    cancelAnimationFrame(preloaderRaf);
    clearTimeout(preloaderLeaveTimer);
    clearTimeout(preloaderFallbackTimer);
    if (preloaderSweep) preloaderSweep.style.transform = 'scaleX(0)';
    if (preloaderPercent) preloaderPercent.textContent = '100%';
    if (preloader) {
      preloader.classList.add('is-leaving');
      preloaderLeaveTimer = setTimeout(() => {
        preloader.classList.add('is-done');
        heroSection?.classList.add('hero-ready');
      }, 480);
    } else {
      heroSection?.classList.add('hero-ready');
    }
  };

  const runPreloader = () => {
    if (!preloader || prefersReducedMotion) {
      preloader?.classList.add('is-done');
      heroSection?.classList.add('hero-ready');
      return;
    }

    const duration = 950;
    const startTime = performance.now();

    const step = now => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 2);
      const pct = Math.round(eased * 100);
      if (preloaderPercent) preloaderPercent.textContent = `${pct}%`;
      if (preloaderSweep) preloaderSweep.style.transform = `scaleX(${Math.max(0, 1 - eased)})`;

      if (ratio < 1) {
        preloaderRaf = requestAnimationFrame(step);
      } else {
        finishPreloader();
      }
    };

    preloaderRaf = requestAnimationFrame(step);
    preloaderFallbackTimer = setTimeout(finishPreloader, 1700);
  };

  runPreloader();

  const scrollFill = document.getElementById('scroll-progress-fill');
  const updateScrollProgress = () => {
    if (!scrollFill) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    scrollFill.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  const revealTargets = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );
    revealTargets.forEach(el => observer.observe(el));

    setTimeout(() => {
      revealTargets.forEach(el => el.classList.add('is-revealed'));
    }, 2200);
  } else {
    revealTargets.forEach(el => el.classList.add('is-revealed'));
  }

  const openTabLink = document.getElementById('open-sandbox-tab');
  const openTabActiveLink = document.getElementById('open-sandbox-tab-active');
  const sandboxUrlDisplay = document.getElementById('sandbox-url-display');

  if (openTabLink) openTabLink.href = LIVE_DEMO_URL;
  if (openTabActiveLink) openTabActiveLink.href = LIVE_DEMO_URL;
  if (sandboxUrlDisplay) sandboxUrlDisplay.textContent = LIVE_DEMO_URL;

  const modeTriggers = document.querySelectorAll('.mascot-trigger');
  const modeAccentBar = document.getElementById('mode-accent-bar');
  const modeBadge = document.getElementById('mode-badge');
  const modeTitle = document.getElementById('mode-title');
  const modeDesc = document.getElementById('mode-desc');
  const modeImg = document.getElementById('mode-reveal-img');

  let animTimer = null;

  const triggerMascotAnim = btn => {
    modeTriggers.forEach(t => t.classList.remove('is-animating'));
    void btn.offsetWidth;
    btn.classList.add('is-animating');
    clearTimeout(animTimer);
    animTimer = setTimeout(() => {
      btn.classList.remove('is-animating');
    }, 1050);
  };

  const selectMode = (key, replayAnimation = true) => {
    const info = MODE_DATA[key];
    if (!info) return;

    modeTriggers.forEach(btn => {
      const isMatch = btn.dataset.mode === key;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
      btn.setAttribute('aria-pressed', String(isMatch));
      if (isMatch && replayAnimation) {
        triggerMascotAnim(btn);
      }
    });

    if (modeAccentBar) modeAccentBar.style.background = info.accent;
    if (modeBadge) {
      modeBadge.textContent = info.badge;
      modeBadge.style.background = info.accent;
      modeBadge.style.color = info.fg;
    }
    if (modeTitle) modeTitle.textContent = info.title;
    if (modeDesc) modeDesc.textContent = info.desc;

    if (modeImg) {
      modeImg.classList.add('is-swapping');
      modeImg.src = info.img;
      modeImg.alt = info.alt;
      requestAnimationFrame(() => {
        modeImg.classList.remove('is-swapping');
      });
    }
  };

  modeTriggers.forEach(btn => {
    btn.addEventListener('click', () => selectMode(btn.dataset.mode, true));
  });

  document.querySelectorAll('[data-ribbon-role]').forEach(btn => {
    btn.addEventListener('click', () => {
      const roleKey = btn.dataset.ribbonRole;
      selectMode(roleKey, true);
      document.getElementById('empat-mode')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('.float-sticker').forEach(st => {
    st.addEventListener('click', () => {
      st.classList.remove('is-bouncing');
      void st.offsetWidth;
      st.classList.add('is-bouncing');
    });
  });

  const lightbox = document.getElementById('screen-lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastShotTrigger = null;

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    lastShotTrigger?.focus();
  };

  document.querySelectorAll('[data-lightbox]').forEach(card => {
    card.addEventListener('click', () => {
      const key = card.dataset.lightbox;
      const info = MODE_DATA[key];
      if (!info || !lightbox) return;
      lastShotTrigger = card;
      if (lightboxTitle) lightboxTitle.textContent = info.badge;
      if (lightboxImg) {
        lightboxImg.src = info.img;
        lightboxImg.alt = info.alt;
      }
      lightbox.hidden = false;
      lightboxClose?.focus();
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  const flowSimBtn = document.getElementById('flow-sim-btn');
  const flowDiagram = document.getElementById('flow-diagram');
  const flowStatusBanner = document.getElementById('flow-status-banner');
  const flowNodes = document.querySelectorAll('.flow-node');
  const flowOrder = ['buyer', 'seller', 'driver', 'admin'];
  let flowInterval = null;
  let flowIndex = 0;

  const highlightFlowRole = key => {
    const info = MODE_DATA[key];
    flowNodes.forEach(n => n.classList.toggle('flow-active', n.dataset.flowStep === key));
    if (flowStatusBanner && info) {
      flowStatusBanner.innerHTML = `<span>${info.flowText}</span>`;
    }
  };

  const stopFlowSim = () => {
    if (flowInterval) {
      clearInterval(flowInterval);
      flowInterval = null;
    }
    flowDiagram?.classList.remove('flow-sim-running');
    flowNodes.forEach(n => n.classList.remove('flow-active'));
    if (flowSimBtn) flowSimBtn.textContent = 'Putar Simulasi Alur';
    if (flowStatusBanner) {
      flowStatusBanner.innerHTML = '<span>Status Alur: Siap disimulasikan dari Buyer checkout hingga Admin memastikan semua aman.</span>';
    }
  };

  flowSimBtn?.addEventListener('click', () => {
    if (flowInterval) {
      stopFlowSim();
      return;
    }
    const tick = () => {
      const key = flowOrder[flowIndex % flowOrder.length];
      highlightFlowRole(key);
      flowIndex++;
    };
    flowIndex = 0;
    flowDiagram?.classList.add('flow-sim-running');
    tick();
    flowSimBtn.textContent = 'Hentikan Simulasi';
    flowInterval = setInterval(tick, 1300);
  });

  flowNodes.forEach(node => {
    node.addEventListener('click', () => {
      if (flowInterval) {
        clearInterval(flowInterval);
        flowInterval = null;
        flowDiagram?.classList.remove('flow-sim-running');
        if (flowSimBtn) flowSimBtn.textContent = 'Putar Simulasi Alur';
      }
      highlightFlowRole(node.dataset.flowStep);
    });
  });

  const launchBtn = document.getElementById('launch-sandbox-btn');
  const closeSandboxBtn = document.getElementById('close-sandbox-btn');
  const sandboxIdle = document.getElementById('sandbox-idle');
  const sandboxActive = document.getElementById('sandbox-active');
  const frameWrap = document.getElementById('sandbox-frame-wrap');
  const desktopViewBtn = document.getElementById('view-desktop-btn');
  const mobileViewBtn = document.getElementById('view-mobile-btn');
  let activeIframe = null;

  const setSandboxMode = isMobile => {
    if (!activeIframe || !desktopViewBtn || !mobileViewBtn) return;
    activeIframe.classList.toggle('mobile-mode', isMobile);
    desktopViewBtn.classList.toggle('active', !isMobile);
    mobileViewBtn.classList.toggle('active', isMobile);
  };

  if (launchBtn && sandboxIdle && sandboxActive && frameWrap) {
    launchBtn.addEventListener('click', () => {
      if (!activeIframe) {
        activeIframe = document.createElement('iframe');
        activeIframe.src = LIVE_DEMO_URL;
        activeIframe.title = 'Prototipe Interaktif MaMart';
        activeIframe.className = 'sandbox-iframe';
        activeIframe.loading = 'lazy';
        frameWrap.appendChild(activeIframe);
      }
      sandboxIdle.hidden = true;
      sandboxActive.hidden = false;
      setSandboxMode(false);
    });
  }

  if (closeSandboxBtn && sandboxIdle && sandboxActive && frameWrap) {
    closeSandboxBtn.addEventListener('click', () => {
      sandboxActive.hidden = true;
      sandboxIdle.hidden = false;
      frameWrap.innerHTML = '';
      activeIframe = null;
    });
  }

  desktopViewBtn?.addEventListener('click', () => setSandboxMode(false));
  mobileViewBtn?.addEventListener('click', () => setSandboxMode(true));

  const drawer = document.getElementById('mobile-nav-drawer');
  const openDrawerBtn = document.getElementById('mobile-menu-open');
  const closeDrawerBtn = document.getElementById('mobile-menu-close');

  const closeDrawer = () => {
    if (!drawer || !openDrawerBtn) return;
    drawer.hidden = true;
    openDrawerBtn.setAttribute('aria-expanded', 'false');
    openDrawerBtn.focus();
  };

  openDrawerBtn?.addEventListener('click', () => {
    if (!drawer) return;
    drawer.hidden = false;
    openDrawerBtn.setAttribute('aria-expanded', 'true');
    closeDrawerBtn?.focus();
  });

  closeDrawerBtn?.addEventListener('click', closeDrawer);

  if (drawer) {
    drawer.addEventListener('click', e => {
      if (e.target === drawer) closeDrawer();
    });
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        drawer.hidden = true;
        openDrawerBtn?.setAttribute('aria-expanded', 'false');
      });
    });
  }

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (lightbox && !lightbox.hidden) closeLightbox();
      if (drawer && !drawer.hidden) closeDrawer();
    }
  });
});
