/* ==========================================================================
   FARELL OCTARIANDY — INTERAKSI UTAMA & DATA STUDI KASUS (BAHASA INDONESIA)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Data Studi Kasus Otentik (100% Sesuai CV Farell Octariandy)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    ifca: {
      category: 'Web Development · Konten & SEO',
      meta: 'PT Produksi Film Negara (Persero) · Agt 2026 – Feb 2027',
      title: 'Platform Digital & Ekosistem Konten IFCA',
      image: 'assets/projects/ifca-pfn.svg',
      summary:
        'Pengelolaan, optimasi performa, dan operasional konten digital untuk website IFCA di PT Produksi Film Negara (Persero) yang menggabungkan pemeliharaan teknis website dengan evaluasi SEO dan pemasaran digital.',
      points: [
        'Mengelola dan mengoptimalkan website IFCA, mencakup pemeliharaan rutin, pembaruan konten, aksesibilitas, dan performa website.',
        'Merancang, mengelola, dan mempublikasikan konten digital seperti artikel, modul pelatihan, landing page, berita, dokumentasi kegiatan, testimoni, serta materi promosi.',
        'Menerapkan strategi SEO, memantau dan menganalisis trafik serta performa website, sekaligus menyusun laporan berkala sebagai bahan evaluasi pemasaran digital.'
      ],
      tags: ['Manajemen Website', 'Konten Digital', 'Landing Page', 'SEO On-Page', 'Aksesibilitas', 'Analisis Trafik']
    },
    prosesin: {
      category: 'WordPress · Shopify E-Commerce',
      meta: 'PT Yota Bisnis Indonesia (Prosesin.id) · Mar 2024 – Agt 2026',
      title: 'Sistem E-Commerce & Landing Page Konversi',
      image: 'assets/projects/prosesin-ecommerce.svg',
      summary:
        'Pengembangan website produksi berbasis WordPress (Elementor Pro) dan Shopify dari tahap instalasi hingga publikasi—mengutamakan desain responsif, integrasi pembayaran, kecepatan akses, dan kesesuaian timeline klien.',
      points: [
        'Mengembangkan dan mengelola website berbasis WordPress (Elementor Pro) dan Shopify mulai dari instalasi hingga publikasi, termasuk landing page responsif dan SEO-friendly.',
        'Melakukan kustomisasi tema, plugin, integrasi sistem pembayaran, optimasi kecepatan, SEO, keamanan, serta penanganan bug website.',
        'Mengkoordinasikan pengembangan proyek bersama tim dan klien agar hasil akhir sesuai kebutuhan, timeline, dan standar kualitas.'
      ],
      tags: ['WordPress', 'Elementor Pro', 'Shopify', 'Integrasi Pembayaran', 'Google Tag Manager', 'Meta Pixel', 'Optimasi Kecepatan']
    },
    hallopets: {
      category: 'Aplikasi Web · Tugas Akhir S1',
      meta: 'Toko Hallopets Depok · Universitas Nusa Mandiri (2025)',
      title: 'Hallopets Depok — Sistem POS & Inventaris Web',
      image: 'assets/projects/hallopets-pos.svg',
      summary:
        'Proyek Tugas Akhir S1 Sistem Informasi (IPK 3.7/4.0) berjudul "Pengembangan Sistem Informasi Point of Sales (POS) dan Manajemen Inventaris Berbasis Website pada Toko Hallopets Depok."',
      points: [
        'Membangun alur Point of Sales (POS) berbasis website untuk mempercepat pencatatan transaksi kasir harian.',
        'Mengintegrasikan manajemen inventaris agar stok barang selalu tersinkronisasi dengan transaksi penjualan toko.',
        'Merancang tampilan katalog produk, kontrol stok, dan rekap laporan penjualan yang disesuaikan dengan kebutuhan operasional Toko Hallopets Depok.'
      ],
      tags: ['Sistem Informasi', 'Web POS', 'Manajemen Inventaris', 'HTML / CSS / JS', 'XAMPP', 'Analisis Sistem']
    },
    jasanya: {
      category: 'UI/UX Design · Finalis 1 UAI',
      meta: 'Jasanya.Tech (Jun 2022 – Jan 2024) & Kompetisi UI/UX UAI',
      title: 'Riset UI/UX & Konsep Desain Berbasis Pengguna',
      image: 'assets/projects/jasanya-uiux.svg',
      summary:
        'Riset dan perancangan UI/UX freelance di Jasanya.Tech serta konsep desain berfokus pengalaman pengguna yang meraih posisi Finalis 1 pada Kompetisi UI/UX Design HMTI Universitas Al Azhar Indonesia.',
      points: [
        'Menganalisis profil pengguna website maupun aplikasi untuk memahami kebutuhan dan hambatan utama pengguna.',
        'Meneliti ekspektasi pengguna saat menggunakan aplikasi dan menerjemahkannya ke dalam keputusan desain berbasis informasi yang relevan.',
        'Meraih posisi Finalis 1 dalam UI/UX Design Competition yang diselenggarakan oleh Himpunan Mahasiswa Teknik Informatika Universitas Al Azhar Indonesia.'
      ],
      tags: ['UI/UX Design', 'Riset Pengguna', 'Analisis Ekspektasi', 'Figma', 'Prototyping', 'Finalis 1 UAI']
    }
  };

  /* ------------------------------------------------------------------------
     Utilitas Kunci Scroll saat Modal Terbuka
     ------------------------------------------------------------------------ */
  function setBodyScrollLock(locked) {
    if (locked) {
      document.body.style.overflow = 'hidden';
      if (window.portfolioLenis) window.portfolioLenis.stop();
    } else {
      document.body.style.overflow = '';
      if (window.portfolioLenis) window.portfolioLenis.start();
    }
  }

  /* ------------------------------------------------------------------------
     1. Floating Bubble Back-to-Top saat Scroll
     ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById('back-to-top-btn');

  function updateOnScroll() {
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('is-visible', window.scrollY > 320);
    }
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      if (window.portfolioLenis) {
        window.portfolioLenis.scrollTo(0, { duration: 1.25 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Menu Drawer Mobile
     ------------------------------------------------------------------------ */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const openIcon = mobileBtn ? mobileBtn.querySelector('.menu-icon-open') : null;
  const closeIcon = mobileBtn ? mobileBtn.querySelector('.menu-icon-close') : null;

  function setMobileMenu(isOpen) {
    if (!mobileBtn || !mobileMenu) return;
    mobileMenu.classList.toggle('hidden', !isOpen);
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
    mobileBtn.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
    if (openIcon && closeIcon) {
      openIcon.classList.toggle('hidden', isOpen);
      closeIcon.classList.toggle('hidden', !isOpen);
    }
  }

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const currentlyOpen = !mobileMenu.classList.contains('hidden');
      setMobileMenu(!currentlyOpen);
    });

    mobileMenu.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Filter Kategori Hard Skill (Smooth Transition)
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.skill-filter-btn');
  const hardSkillCards = document.querySelectorAll('#hard-skills-grid .skill-logo-card');

  if (filterBtns.length && hardSkillCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.filter || 'all';

        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        const visibleCards = [];
        hardSkillCards.forEach((card) => {
          const match = category === 'all' || card.dataset.category === category;
          card.classList.toggle('is-hidden', !match);
          if (match) visibleCards.push(card);
        });

        if (window.gsap && visibleCards.length) {
          window.gsap.fromTo(
            visibleCards,
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, stagger: 0.025, ease: 'power2.out', overwrite: true }
          );
        }

        if (window.ScrollTrigger) {
          setTimeout(() => window.ScrollTrigger.refresh(), 200);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3b. Testimonial Slider (Klien & Rekan Kerja — Tanpa Foto)
     Edit nama, peran, & kutipan asli klien/rekan terdekat Anda di array ini.
     ------------------------------------------------------------------------ */
  const TESTIMONIALS = [
    {
      quote:
        '“Farell sangat rapi dalam menerjemahkan kebutuhan bisnis ke website WordPress & Shopify. Pengerjaan tepat waktu, responsif di HP, dan komunikasinya selalu jelas di setiap revisi.”',
      author: 'Klien Website E-Commerce',
      role: 'Proyek WordPress (Elementor Pro) & Shopify'
    },
    {
      quote:
        '“Enak banget diajak kerja bareng. Selain ngerti teknis website dan optimasi kecepatan, Farell juga paham SEO dan tracking GTM/Meta Pixel sehingga kampanye digital lebih mudah dipantau.”',
      author: 'Rekan Tim Web & Digital Marketing',
      role: 'Kolaborasi Pengelolaan Website & SEO'
    },
    {
      quote:
        '“Detail UI/UX-nya dapet dan selalu memikirkan kenyamanan user saat membuka halaman. Cepat belajar hal baru, adaptif, dan sangat bisa diandalkan saat mengejar deadline tim.”',
      author: 'Rekan Proyek UI/UX & Pengembangan',
      role: 'Kolaborasi Desain & Implementasi Web'
    }
  ];

  const sliderWrap = document.getElementById('testimonial-slider');
  const quoteEl = document.getElementById('testimonial-quote');
  const authorEl = document.getElementById('testimonial-author');
  const roleEl = document.getElementById('testimonial-role');
  const counterEl = document.getElementById('testimonial-counter');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const dotBtns = document.querySelectorAll('.testimonial-dot');
  const bodyWrap = document.getElementById('testimonial-body');

  if (sliderWrap && quoteEl && authorEl && roleEl && TESTIMONIALS.length) {
    let activeSlide = 0;
    let autoplayTimer = null;
    let touchStartX = 0;

    function renderTestimonial(nextIndex, direction = 1) {
      activeSlide = (nextIndex + TESTIMONIALS.length) % TESTIMONIALS.length;
      const item = TESTIMONIALS[activeSlide];

      const updateText = () => {
        quoteEl.textContent = item.quote;
        authorEl.textContent = item.author;
        roleEl.textContent = item.role;
        if (counterEl) {
          counterEl.textContent = `0${activeSlide + 1} / 0${TESTIMONIALS.length}`;
        }
        dotBtns.forEach((dot, idx) => {
          const isAct = idx === activeSlide;
          dot.classList.toggle('is-active', isAct);
          dot.setAttribute('aria-selected', String(isAct));
        });
      };

      if (window.gsap && bodyWrap) {
        window.gsap.to(bodyWrap, {
          opacity: 0,
          x: direction * -16,
          duration: 0.2,
          ease: 'power2.in',
          onComplete: () => {
            updateText();
            window.gsap.fromTo(
              bodyWrap,
              { opacity: 0, x: direction * 18 },
              { opacity: 1, x: 0, duration: 0.38, ease: 'power3.out' }
            );
          }
        });
      } else {
        updateText();
      }
    }

    function startAutoplay() {
      stopAutoplay();
      autoplayTimer = setInterval(() => renderTestimonial(activeSlide + 1, 1), 6500);
    }

    function stopAutoplay() {
      if (autoplayTimer) clearInterval(autoplayTimer);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        renderTestimonial(activeSlide - 1, -1);
        startAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        renderTestimonial(activeSlide + 1, 1);
        startAutoplay();
      });
    }

    dotBtns.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.index || 0);
        if (idx !== activeSlide) {
          renderTestimonial(idx, idx > activeSlide ? 1 : -1);
          startAutoplay();
        }
      });
    });

    // Swipe kiri/kanan di HP & Tablet
    sliderWrap.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );

    sliderWrap.addEventListener(
      'touchend',
      (e) => {
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 45) {
          renderTestimonial(deltaX < 0 ? activeSlide + 1 : activeSlide - 1, deltaX < 0 ? 1 : -1);
          startAutoplay();
        }
      },
      { passive: true }
    );

    sliderWrap.addEventListener('mouseenter', stopAutoplay);
    sliderWrap.addEventListener('mouseleave', startAutoplay);
    startAutoplay();
  }

  /* ------------------------------------------------------------------------
     4. Modal Detail Proyek
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('project-modal');
  const closeProjectBtn = document.getElementById('close-project-modal');
  const modalCategory = document.getElementById('modal-category');
  const modalMeta = document.getElementById('modal-meta');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalImage = document.getElementById('modal-image');
  const modalPoints = document.getElementById('modal-points');
  const modalTags = document.getElementById('modal-tags');

  function openProjectModal(projectKey) {
    const data = PROJECTS[projectKey];
    if (!data || !projectModal) return;

    modalCategory.textContent = data.category;
    modalMeta.textContent = data.meta;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalImage.src = data.image;
    modalImage.alt = data.title;

    modalPoints.innerHTML = '';
    data.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      modalPoints.appendChild(li);
    });

    modalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'skill-chip';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    projectModal.classList.add('modal-open');
    setBodyScrollLock(true);
    if (closeProjectBtn) closeProjectBtn.focus();
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('modal-open');
    setBodyScrollLock(false);
  }

  document.querySelectorAll('.project-card[data-project]').forEach((card) => {
    const key = card.dataset.project;
    card.addEventListener('click', () => openProjectModal(key));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(key);
      }
    });
  });

  if (closeProjectBtn) closeProjectBtn.addEventListener('click', closeProjectModal);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  /* ------------------------------------------------------------------------
     5. Modal Kontak Cepat & Salin Email
     ------------------------------------------------------------------------ */
  const contactModal = document.getElementById('contact-modal');
  const openContactBtn = document.getElementById('open-contact-modal');
  const closeContactBtn = document.getElementById('close-contact-modal');
  const quickContactForm = document.getElementById('quick-contact-form');
  const copyEmailBtn = document.getElementById('copy-email-btn');

  function openContactModal() {
    if (!contactModal) return;
    contactModal.classList.add('modal-open');
    setBodyScrollLock(true);
    const nameInput = document.getElementById('sender-name');
    if (nameInput) nameInput.focus();
  }

  function closeContactModal() {
    if (!contactModal) return;
    contactModal.classList.remove('modal-open');
    setBodyScrollLock(false);
  }

  if (openContactBtn) openContactBtn.addEventListener('click', openContactModal);
  if (closeContactBtn) closeContactBtn.addEventListener('click', closeContactModal);
  if (contactModal) {
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) closeContactModal();
    });
  }

  if (quickContactForm) {
    quickContactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const scope = document.getElementById('project-type').value;
      const msg = document.getElementById('project-message').value.trim();

      const subject = encodeURIComponent(`Diskusi Proyek: ${scope} — ${name}`);
      const body = encodeURIComponent(`Halo Farell,\n\nNama saya ${name}.\nKebutuhan Proyek: ${scope}\n\n${msg}\n\nTerima kasih,\n${name}`);
      window.location.href = `mailto:farelloctariandy123@gmail.com?subject=${subject}&body=${body}`;
      closeContactModal();
    });
  }

  if (copyEmailBtn) {
    const label = copyEmailBtn.querySelector('.copy-email-label');
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'farelloctariandy123@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        if (label) {
          label.textContent = 'Email Tersalin!';
          setTimeout(() => {
            label.textContent = 'Salin Email';
          }, 2200);
        }
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Tombol Escape & Tahun Footer Dinamis
     ------------------------------------------------------------------------ */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (projectModal && projectModal.classList.contains('modal-open')) closeProjectModal();
      if (contactModal && contactModal.classList.contains('modal-open')) closeContactModal();
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) setMobileMenu(false);
    }
  });

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    const nowYear = new Date().getFullYear();
    yearEl.textContent = String(Math.max(2026, nowYear));
  }
})();
