document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const backToTop = document.getElementById('backToTop');
  const footer = document.querySelector('.site-footer');
  const footerSubscribeForm = document.getElementById('footerSubscribeForm');
  const footerSubscribeEmail = document.getElementById('footerSubscribeEmail');

  const contactModal = document.getElementById('contactModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const hireForm = document.getElementById('hireForm');
  const clientServiceSelect = document.getElementById('clientService');
  const toast = document.getElementById('toast');

  const projectModal = document.getElementById('projectModal');
  const closeProjModalBtn = document.getElementById('closeProjModalBtn');
  const projToHireBtn = document.getElementById('projToHireBtn');

  const roleRotator = document.getElementById('roleRotator');
  const floatingIcons = document.querySelectorAll('.float-icon');
  const socialBtns = document.querySelectorAll('.social-btn');
  const portfolioYear = document.getElementById('portfolioYear');

  if (portfolioYear) {
    portfolioYear.textContent = String(new Date().getFullYear());
  }

  // ===========================
  // Sticky Header & Back To Top
  // ===========================
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 24);
    const footerRect = footer ? footer.getBoundingClientRect() : null;
    const footerVisible =
      footerRect && footerRect.top < window.innerHeight && footerRect.bottom > 0;
    backToTop.classList.toggle('visible', scrollY > 420 && !footerVisible);

    // Scroll-spy active nav item
    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 140;
      if (scrollY >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  if (footerSubscribeForm && footerSubscribeEmail) {
    footerSubscribeForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = footerSubscribeEmail.value.trim();

      if (!email || !footerSubscribeEmail.checkValidity()) {
        footerSubscribeEmail.reportValidity();
        return;
      }

      const subject = encodeURIComponent('Newsletter subscription');
      const body = encodeURIComponent(`Please add ${email} to the newsletter mailing list.`);
      window.location.href = `mailto:samaniftikharit@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // ===========================
  // Mobile Navigation Drawer
  // ===========================
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.classList.toggle('open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetHref = link.getAttribute('href');
      if (targetHref && targetHref.startsWith('#')) {
        const targetEl = document.querySelector(targetHref);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }

      if (mobileDrawer.classList.contains('open')) {
        mobileDrawer.classList.remove('open');
        mobileMenuBtn.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.setAttribute('aria-label', 'Open navigation menu');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      }
    });
  });

  // ===========================
  // Rotating Role Label in Hero
  // ===========================
  const roles = [
    'CEO & Marketing Strategist',
    'Quality Assurance Head',
    'Digital Marketer',
    'Growth Specialist',
  ];
  let roleIndex = 0;

  setInterval(() => {
    if (!roleRotator) return;
    roleRotator.classList.add('fade-out');
    setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      roleRotator.textContent = roles[roleIndex];
      roleRotator.classList.remove('fade-out');
    }, 260);
  }, 3200);

  // ===========================
  // Mouse Parallax for Hero Icons
  // ===========================
  document.addEventListener('mousemove', (e) => {
    const xRatio = (e.clientX / window.innerWidth - 0.5) * 2;
    const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;

    floatingIcons.forEach((icon, idx) => {
      const depth = (idx + 1) * 5;
      icon.style.setProperty('--mx', `${xRatio * depth}px`);
      icon.style.setProperty('--my', `${yRatio * depth}px`);
    });
  });

  // ===========================
  // Scroll Reveal Animations
  // ===========================
  const heroContent = document.querySelector('.hero-container');
  if (heroContent) {
    heroContent.classList.add('hero-enter');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => heroContent.classList.add('hero-visible'));
    });
  }

  const slideSections = Array.from(document.querySelectorAll('main section.section'));
  const slideTargets = slideSections.map((section) => {
    const content = Array.from(section.children).find((child) => child.classList.contains('container'));
    return content || section;
  });

  slideTargets.forEach((target, index) => {
    target.classList.add('section-slide');
    target.classList.add(index % 2 === 0 ? 'section-slide-left' : 'section-slide-right');
  });

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.09, rootMargin: '0px 0px -6% 0px' }
    );

    slideTargets.forEach((target) => sectionObserver.observe(target));
  } else {
    slideTargets.forEach((target) => target.classList.add('section-visible'));
  }

  const footerContent = footer?.querySelector('.footer-bar');
  if (footerContent) {
    footerContent.classList.add('footer-enter');
    if ('IntersectionObserver' in window) {
      const footerObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('footer-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      footerObserver.observe(footerContent);
    } else {
      footerContent.classList.add('footer-visible');
    }
  }

  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('reveal-visible'));
  }

  // ===========================
  // Skill Bars Fill Animation
  // ===========================
  const skillFills = document.querySelectorAll('.skill-bar-fill');
  if ('IntersectionObserver' in window) {
    const skillObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fill = entry.target;
            const targetWidth = fill.getAttribute('data-width');
            if (targetWidth) fill.style.width = targetWidth;
            observer.unobserve(fill);
          }
        });
      },
      { threshold: 0.3 }
    );

    skillFills.forEach((bar) => skillObserver.observe(bar));
  } else {
    skillFills.forEach((bar) => {
      const targetWidth = bar.getAttribute('data-width');
      if (targetWidth) bar.style.width = targetWidth;
    });
  }

  // ===========================
  // Animated Stat Counters
  // ===========================
  const statNums = document.querySelectorAll('.stat-num[data-target]');
  if ('IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.getAttribute('data-target'));
          const prefix = el.getAttribute('data-prefix') || '';
          const suffix = el.getAttribute('data-suffix') || '';
          const padLength = Number(el.getAttribute('data-pad')) || 0;
          const duration = 1200;
          const startTime = performance.now();

          function formatVal(num) {
            const str = padLength ? String(num).padStart(padLength, '0') : String(num);
            return `${prefix}${str}${suffix}`;
          }

          function updateCounter(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(target * eased);
            el.textContent = formatVal(value);
            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              el.textContent = formatVal(target);
            }
          }

          requestAnimationFrame(updateCounter);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    statNums.forEach((stat) => statObserver.observe(stat));
  } else {
    statNums.forEach((stat) => {
      const target = Number(stat.getAttribute('data-target'));
      const prefix = stat.getAttribute('data-prefix') || '';
      const suffix = stat.getAttribute('data-suffix') || '';
      const padLength = Number(stat.getAttribute('data-pad')) || 0;
      const value = padLength ? String(target).padStart(padLength, '0') : String(target);
      stat.textContent = `${prefix}${value}${suffix}`;
    });
  }

  // ===========================
  // Projects Category Filter
  // ===========================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('hidden-card', !show);
        if (show) {
          card.classList.add('reveal-visible');
        }
      });
    });
  });

  // Case Study Modal
  const detailBtns = document.querySelectorAll('.project-detail-btn');
  detailBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('projModalTitle').textContent = btn.dataset.title || '';
      document.getElementById('projModalCat').textContent = btn.dataset.category || '';
      document.getElementById('projModalMetrics').textContent = btn.dataset.metrics || '';
      document.getElementById('projModalSummary').textContent = btn.dataset.summary || '';
      projectModal.classList.add('open');
      projectModal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeProjectModal() {
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
  }

  closeProjModalBtn.addEventListener('click', closeProjectModal);
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  projToHireBtn.addEventListener('click', () => {
    closeProjectModal();
    openHireModal();
  });

  // ===========================
  // Infinite Cursor-Draggable Services Slider
  // ===========================
  (function initServicesDragSlider() {
    const viewport = document.getElementById('servicesViewport');
    const track = document.getElementById('servicesTrack');
    const progressTrack = document.getElementById('servicesProgressTrack');
    const progressFill = document.getElementById('servicesProgressFill');
    if (!viewport || !track) return;

    const originalCards = Array.from(track.querySelectorAll('.service-card'));
    const totalOriginal = originalCards.length;
    if (!totalOriginal) return;

    // Clone full sets before and after for seamless infinite dragging in both directions
    const beforeFrag = document.createDocumentFragment();
    const afterFrag = document.createDocumentFragment();
    originalCards.forEach((card) => {
      const preClone = card.cloneNode(true);
      preClone.setAttribute('aria-hidden', 'true');
      beforeFrag.appendChild(preClone);

      const postClone = card.cloneNode(true);
      postClone.setAttribute('aria-hidden', 'true');
      afterFrag.appendChild(postClone);
    });
    track.insertBefore(beforeFrag, track.firstChild);
    track.appendChild(afterFrag);

    const allCards = Array.from(track.querySelectorAll('.service-card'));
    let currentIndex = totalOriginal;
    let isDragging = false;
    let startX = 0;
    let currentTranslate = 0;
    let baseTranslate = 0;

    function getStep() {
      const cardWidth = allCards[0].getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(track).gap) || 28;
      return cardWidth + gap;
    }

    function updateProgressFromTranslate(offsetPx) {
      if (!progressFill || !progressTrack) return;
      const step = getStep();
      if (!step) return;
      const floatIdx = -offsetPx / step - totalOriginal;
      const wrapped = ((floatIdx % totalOriginal) + totalOriginal) % totalOriginal;
      const pct = ((wrapped + 1) / totalOriginal) * 100;
      progressFill.style.width = `${Math.min(100, Math.max(100 / totalOriginal, pct))}%`;
      progressTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
    }

    function setTrackTransform(px, animate = true) {
      if (!animate) {
        track.style.transition = 'none';
      }
      currentTranslate = px;
      track.style.transform = `translateX(${currentTranslate}px)`;
      if (!animate) {
        void track.offsetWidth;
        track.style.transition = '';
      }
    }

    function snapTo(idx, animate = true) {
      const step = getStep();
      currentIndex = idx;
      const targetPx = -currentIndex * step;
      baseTranslate = targetPx;
      setTrackTransform(targetPx, animate);
      updateProgressFromTranslate(targetPx);
    }

    function normalizeIndex() {
      if (currentIndex < totalOriginal || currentIndex >= totalOriginal * 2) {
        const logical = ((currentIndex - totalOriginal) % totalOriginal + totalOriginal) % totalOriginal;
        snapTo(totalOriginal + logical, false);
      }
    }

    viewport.addEventListener('pointerdown', (e) => {
      isDragging = true;
      startX = e.clientX;
      // Capture current visual X if clicked mid-transition
      const transformVal = getComputedStyle(track).transform;
      if (transformVal && transformVal !== 'none') {
        currentTranslate = new DOMMatrixReadOnly(transformVal).m41;
      }
      baseTranslate = currentTranslate;
      track.style.transition = 'none';
      viewport.classList.add('dragging');
      progressTrack?.classList.add('is-dragging');
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - startX;
      const step = getStep();
      const setWidth = totalOriginal * step;
      let nextTranslate = baseTranslate + deltaX;

      // Seamlessly wrap mid-drag so user can keep sliding infinitely in either direction
      if (nextTranslate > -0.35 * setWidth) {
        baseTranslate -= setWidth;
        nextTranslate -= setWidth;
      } else if (nextTranslate < -2.35 * setWidth) {
        baseTranslate += setWidth;
        nextTranslate += setWidth;
      }

      setTrackTransform(nextTranslate, false);
      updateProgressFromTranslate(nextTranslate);
    });

    function endDrag(e) {
      if (!isDragging) return;
      isDragging = false;
      track.style.transition = '';
      viewport.classList.remove('dragging');
      progressTrack?.classList.remove('is-dragging');
      if (e && viewport.hasPointerCapture(e.pointerId)) {
        viewport.releasePointerCapture(e.pointerId);
      }

      const step = getStep();
      const moved = currentTranslate - baseTranslate;
      const baseIdx = Math.round(-baseTranslate / step);

      if (Math.abs(moved / step) >= 0.5) {
        snapTo(Math.round(-currentTranslate / step), true);
      } else if (moved < -35) {
        snapTo(baseIdx + 1, true);
      } else if (moved > 35) {
        snapTo(baseIdx - 1, true);
      } else {
        snapTo(baseIdx, true);
      }
    }

    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);

    track.addEventListener('transitionend', (e) => {
      if (e.target === track && !isDragging) {
        normalizeIndex();
      }
    });

    // Click on top progress bar to jump to corresponding slide
    progressTrack?.addEventListener('click', (e) => {
      const rect = progressTrack.getBoundingClientRect();
      const ratio = Math.min(0.999, Math.max(0, (e.clientX - rect.left) / rect.width));
      const targetLogical = Math.floor(ratio * totalOriginal);
      snapTo(totalOriginal + targetLogical, true);
    });

    window.addEventListener('resize', () => {
      normalizeIndex();
      snapTo(currentIndex, false);
    });

    snapTo(totalOriginal, false);
  })();

  // ===========================
  // Hire Me / Book Service Modal
  // ===========================
  function openHireModal(preselectedService) {
    if (preselectedService && clientServiceSelect) {
      clientServiceSelect.value = preselectedService;
    }
    contactModal.classList.add('open');
    contactModal.setAttribute('aria-hidden', 'false');
  }

  function closeHireModal() {
    contactModal.classList.remove('open');
    contactModal.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.open-hire-modal').forEach((btn) => {
    btn.addEventListener('click', () => openHireModal());
  });

  document.querySelectorAll('.service-cta').forEach((btn) => {
    btn.addEventListener('click', () => openHireModal(btn.dataset.service));
  });

  document.getElementById('contactNavBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  });

  closeModalBtn.addEventListener('click', closeHireModal);
  contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) closeHireModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
      mobileDrawer.classList.remove('open');
      mobileMenuBtn.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      mobileMenuBtn.setAttribute('aria-label', 'Open navigation menu');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    }
    if (e.key === 'Escape') {
      closeHireModal();
      closeProjectModal();
    }
  });

  hireForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName').value.trim();
    const email = document.getElementById('clientEmail').value.trim();
    const service = clientServiceSelect.value;
    const brief = document.getElementById('clientBrief').value.trim();
    const subject = `Project inquiry: ${service}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Interested service: ${service}`,
      '',
      'Campaign goal:',
      brief,
    ].join('\n');
    window.location.href = `mailto:samaniftikharit@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  const contactSectionForm = document.getElementById('contactSectionForm');
  if (contactSectionForm) {
    contactSectionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const firstName = document.getElementById('contactFirstName').value.trim();
      const lastName = document.getElementById('contactLastName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const service = contactSectionForm.querySelector('input[name="contactService"]:checked')?.value || 'General Inquiry';
      const message = document.getElementById('contactMessage').value.trim();
      const subject = `Website inquiry: ${service}`;
      const body = [
        `Name: ${firstName} ${lastName}`.trim(),
        `Email: ${email}`,
        `Phone: ${phone || 'Not provided'}`,
        `Service: ${service}`,
        '',
        message,
      ].join('\n');
      window.location.href = `mailto:samaniftikharit@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  socialBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const href = btn.getAttribute('href') || '';
      if (href.startsWith('#')) {
        e.preventDefault();
        const platform = btn.getAttribute('aria-label') || 'Social';
        showToast(`Opening ${platform} profile...`);
      }
    });
  });

  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }
});
