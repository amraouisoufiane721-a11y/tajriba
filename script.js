/* ==========================================================================
   Kestrel Studio — Interactive Behavior (Vanilla JavaScript)
   Zero dependencies · Accessible controls · Safe DOM bindings
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    document.documentElement.classList.add('js-ready');
  }

  /* ------------------------------------------------------------------------
     1. Case Study Data
     ------------------------------------------------------------------------ */
  const PROJECT_ORDER = ['nordbank', 'lindholm', 'veloce', 'skagen'];

  const PROJECTS = {
    nordbank: {
      title: 'Nordbank Treasury',
      meta: ['Product', 'Copenhagen', '2026'],
      scopeOption: 'Product Strategy & Research',
      lead: 'Redesigned the commercial liquidity platform and product marketing funnel for mid-market Nordic CFO teams.',
      image: './assets/images/project-nordbank.jpg',
      alt: 'Silver laptop on a concrete pedestal displaying a light-mode financial analytics dashboard with cobalt blue line graphs',
      stats: [
        { value: '+142%', label: 'Enterprise demo bookings in 5 months' },
        { value: '0.8s', label: 'Median first contentful paint' },
        { value: '38', label: 'Shared UI components documented' }
      ],
      challenge:
        'Enterprise buyers struggled to compare cash-forecasting modules on a slow, fragmented marketing site, resulting in high drop-off before booking a technical demo.',
      solution:
        'We interviewed 18 finance directors, restructured pricing and product pages around real treasury workflows, and built a lightweight shared component system.',
      deliverables: [
        'Buyer interviews',
        'Information architecture',
        'Design system',
        'Marketing platform',
        'Analytics instrumentation'
      ]
    },
    lindholm: {
      title: 'Lindholm Architects',
      meta: ['Brand', 'Oslo', '2026'],
      scopeOption: 'Brand Identity & Design Systems',
      lead: 'Complete digital monograph, typographic identity, and fast static archive for 120+ public and residential works.',
      image: './assets/images/project-lindholm.jpg',
      alt: 'Cantilevered concrete and glass Nordic architectural pavilion reflecting in calm pale gray water',
      stats: [
        { value: '3.4×', label: 'Average editorial session duration' },
        { value: '124', label: 'Archived projects indexed cleanly' },
        { value: '99/100', label: 'Desktop performance score' }
      ],
      challenge:
        'Lindholm’s previous portfolio relied on heavy full-screen sliders that clipped architectural photography on laptops and failed accessibility audits for public tenders.',
      solution:
        'We established a quiet Swiss typographic grid inspired by their printed monographs, optimized high-resolution image pipelines, and delivered a zero-bloat static site.',
      deliverables: [
        'Digital identity',
        'Typographic system',
        'Editorial grid',
        'Static frontend build',
        'WCAG AA remediation'
      ]
    },
    veloce: {
      title: 'Veloce Mobility',
      meta: ['Engineering', 'Zurich', '2025'],
      scopeOption: 'Web & Frontend Engineering',
      lead: 'Replaced a bloated legacy storefront with an edge-cached fleet reservation site across six European markets.',
      image: './assets/images/project-veloce.jpg',
      alt: 'Matte-silver electric sedan parked inside a minimalist concrete gallery illuminated by a linear skylight',
      stats: [
        { value: '0.6s', label: 'Largest contentful paint globally' },
        { value: '−1.8 MB', label: 'JavaScript payload removed' },
        { value: '+54%', label: 'Mobile reservation completion rate' }
      ],
      challenge:
        'Six separate regional templates created duplicated code, inconsistent booking forms, and slow mobile load times on commuter cellular connections.',
      solution:
        'We consolidated all markets into a single semantic HTML, CSS, and vanilla JavaScript frontend deployed to the edge with clear, accessible step-by-step reservation validation.',
      deliverables: [
        'Frontend architecture',
        'Performance engineering',
        'Multi-region routing',
        'Reservation UX',
        'Developer handbook'
      ]
    },
    skagen: {
      title: 'Skagen Grid Systems',
      meta: ['Product', 'Aarhus', '2025'],
      scopeOption: 'Full Website Redesign',
      lead: 'Unified dispatch interface and component library for offshore wind operations and maintenance crews.',
      image: './assets/images/project-skagen.jpg',
      alt: 'Row of sleek white offshore wind turbines aligned across calm steel-blue North Sea water in morning mist',
      stats: [
        { value: '−41%', label: 'Operator dispatch time across 18 plants' },
        { value: '18', label: 'Offshore stations onboarded' },
        { value: '99.98%', label: 'Production availability' }
      ],
      challenge:
        'Maintenance coordinators switched across four legacy tools with mismatched tabular layouts, making rapid fault triage error-prone during severe weather windows.',
      solution:
        'We paired with field operators to consolidate scheduling, turbine readiness, and alert history into one calm, high-contrast interface backed by strict tabular numerals.',
      deliverables: [
        'Field research',
        'Product design',
        'High-contrast tokens',
        'Component library',
        'Usability testing'
      ]
    }
  };

  /* ------------------------------------------------------------------------
     2. Footer Year & Image Fallback Resilience
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  document.querySelectorAll('.media-frame img').forEach((img) => {
    const frame = img.closest('.media-frame');
    if (!frame) return;

    const handleError = () => frame.classList.add('is-fallback');
    img.addEventListener('error', handleError);

    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
      handleError();
    }
  });

  /* ------------------------------------------------------------------------
     3. Sticky Header Scroll Elevation & Active Section Indicator
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  let scrollTicking = false;

  const updateHeaderState = () => {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }
    scrollTicking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateHeaderState);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateHeaderState();

  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
    );

    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  const setMobileMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    mobileMenu.hidden = !isOpen;
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const nextState = menuToggle.getAttribute('aria-expanded') !== 'true';
      setMobileMenuOpen(nextState);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (
        !mobileMenu.hidden &&
        header &&
        !header.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 820 && !mobileMenu.hidden) {
        setMobileMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Smooth Scroll Reveal (Progressive Enhancement)
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     6. Portfolio Category Filter
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const workCount = document.getElementById('work-count');

  const applyFilter = (category) => {
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const matches = category === 'all' || card.dataset.category === category;
      card.hidden = !matches;
      if (matches) {
        visibleCount += 1;
        card.classList.add('is-visible');
        if (!prefersReducedMotion) {
          card.classList.add('is-entering');
          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
              card.classList.remove('is-entering');
            });
          });
        }
      }
    });

    if (workCount) {
      workCount.textContent =
        visibleCount === 1 ? 'Showing 1 project' : `Showing ${visibleCount} projects`;
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter || 'all';
      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
      applyFilter(selected);
    });
  });

  /* ------------------------------------------------------------------------
     7. Case Study Detail Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('project-modal');
  const modalPanel = modal ? modal.querySelector('.modal-panel') : null;
  const modalClose = document.getElementById('modal-close');
  const modalMeta = document.getElementById('modal-meta');
  const modalTitle = document.getElementById('modal-title');
  const modalLead = document.getElementById('modal-lead');
  const modalMediaFrame = document.getElementById('modal-media-frame');
  const modalImage = document.getElementById('modal-image');
  const modalStats = document.getElementById('modal-stats');
  const modalChallenge = document.getElementById('modal-challenge');
  const modalSolution = document.getElementById('modal-solution');
  const modalDeliverables = document.getElementById('modal-deliverables');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');
  const modalInquire = document.getElementById('modal-inquire');

  let activeProjectKey = null;
  let lastFocusedTrigger = null;

  const buildDotSeparatedList = (container, items) => {
    container.textContent = '';
    items.forEach((text, index) => {
      const span = document.createElement('span');
      span.textContent = text;
      container.appendChild(span);

      if (index < items.length - 1) {
        const sep = document.createElement('span');
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = '·';
        container.appendChild(sep);
      }
    });
  };

  const renderProjectModal = (key) => {
    const project = PROJECTS[key];
    if (!project || !modal) return;

    activeProjectKey = key;
    buildDotSeparatedList(modalMeta, project.meta);
    modalTitle.textContent = project.title;
    modalLead.textContent = project.lead;

    modalMediaFrame.classList.remove('is-fallback');
    modalMediaFrame.setAttribute('data-fallback-label', project.title);
    modalImage.src = project.image;
    modalImage.alt = project.alt;

    modalStats.textContent = '';
    project.stats.forEach((stat) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'modal-stat-item';

      const dt = document.createElement('dt');
      dt.className = 'modal-stat-label';
      dt.textContent = stat.label;

      const dd = document.createElement('dd');
      dd.className = 'modal-stat-value';
      dd.textContent = stat.value;

      wrapper.appendChild(dt);
      wrapper.appendChild(dd);
      modalStats.appendChild(wrapper);
    });

    modalChallenge.textContent = project.challenge;
    modalSolution.textContent = project.solution;
    buildDotSeparatedList(modalDeliverables, project.deliverables);

    const bodyEl = modal.querySelector('.modal-body');
    if (bodyEl) bodyEl.scrollTop = 0;
  };

  const openModal = (key, triggerEl) => {
    if (!modal || !PROJECTS[key]) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    renderProjectModal(key);
    modal.hidden = false;
    document.body.classList.add('is-locked');
    if (modalClose) modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('is-locked');
    activeProjectKey = null;
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  };

  const stepModal = (direction) => {
    if (!activeProjectKey) return;
    const currentIndex = PROJECT_ORDER.indexOf(activeProjectKey);
    const nextIndex = (currentIndex + direction + PROJECT_ORDER.length) % PROJECT_ORDER.length;
    renderProjectModal(PROJECT_ORDER[nextIndex]);
  };

  document.querySelectorAll('.project-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const key = trigger.dataset.project;
      if (key) openModal(key, trigger);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalPrev) modalPrev.addEventListener('click', () => stepModal(-1));
  if (modalNext) modalNext.addEventListener('click', () => stepModal(1));

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }

  if (modalInquire) {
    modalInquire.addEventListener('click', () => {
      const project = activeProjectKey ? PROJECTS[activeProjectKey] : null;
      const scopeSelect = document.getElementById('scope');
      const nameInput = document.getElementById('name');
      const contactSection = document.getElementById('contact');

      if (project && scopeSelect) {
        scopeSelect.value = project.scopeOption;
        scopeSelect.dispatchEvent(new Event('change'));
      }

      lastFocusedTrigger = null;
      closeModal();

      if (contactSection) {
        contactSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      if (nameInput) {
        window.setTimeout(() => nameInput.focus(), prefersReducedMotion ? 0 : 350);
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modal && !modal.hidden) {
        closeModal();
      } else if (mobileMenu && !mobileMenu.hidden) {
        setMobileMenuOpen(false);
        if (menuToggle) menuToggle.focus();
      }
      return;
    }

    if (!modal || modal.hidden || !modalPanel) return;

    if (event.key === 'ArrowLeft') {
      stepModal(-1);
    } else if (event.key === 'ArrowRight') {
      stepModal(1);
    } else if (event.key === 'Tab') {
      const focusable = Array.from(
        modalPanel.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ------------------------------------------------------------------------
     8. One-Click Email Copy Helper
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');
  let copyTimer = null;

  if (copyEmailBtn && copyFeedback) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email || 'hello@kestrelstudio.dk';
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
        document.body.removeChild(temp);
      }

      copyEmailBtn.textContent = copied ? 'Copied' : 'Copy';
      copyFeedback.textContent = copied
        ? 'Email address copied to clipboard.'
        : 'Select the address above to copy it.';

      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
        copyFeedback.textContent = '';
      }, 2800);
    });
  }

  /* ------------------------------------------------------------------------
     9. Contact Form Validation & Confirmation Flow
     ------------------------------------------------------------------------ */
  const form = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const submitBtn = document.getElementById('submit-btn');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const charCount = document.getElementById('char-count');
  const messageField = document.getElementById('message');

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldError = (input, errorText) => {
    const errorEl = document.getElementById(`${input.id}-error`);
    if (!errorEl) return;

    if (errorText) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = `Error: ${errorText}`;
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  };

  const validateField = (input) => {
    const value = input.value.trim();

    if (input.id === 'name') {
      if (!value) {
        setFieldError(input, 'Please enter your full name.');
        return false;
      }
      if (value.length < 2) {
        setFieldError(input, 'Name must be at least 2 characters.');
        return false;
      }
    }

    if (input.id === 'email') {
      if (!value) {
        setFieldError(input, 'Please enter your work email address.');
        return false;
      }
      if (!EMAIL_PATTERN.test(value)) {
        setFieldError(input, 'Please enter a valid email address (e.g. name@company.com).');
        return false;
      }
    }

    if (input.id === 'scope' && !value) {
      setFieldError(input, 'Please select a primary project scope.');
      return false;
    }

    if (input.id === 'message') {
      if (!value) {
        setFieldError(input, 'Please share a brief overview of your project.');
        return false;
      }
      if (value.length < 20) {
        setFieldError(input, 'Please include at least 20 characters so we can help effectively.');
        return false;
      }
    }

    setFieldError(input, '');
    return true;
  };

  if (messageField && charCount) {
    const updateCounter = () => {
      charCount.textContent = `${messageField.value.length} / 1000`;
    };
    messageField.addEventListener('input', updateCounter);
    updateCounter();
  }

  if (form && formSuccess && submitBtn) {
    const requiredInputs = ['name', 'email', 'scope', 'message']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    requiredInputs.forEach((input) => {
      input.addEventListener('blur', () => validateField(input));
      const eventName = input.tagName === 'SELECT' ? 'change' : 'input';
      input.addEventListener(eventName, () => {
        if (input.getAttribute('aria-invalid') === 'true') {
          validateField(input);
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalid = null;
      requiredInputs.forEach((input) => {
        const isValid = validateField(input);
        if (!isValid && !firstInvalid) {
          firstInvalid = input;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const nameVal = document.getElementById('name').value.trim();
      const emailVal = document.getElementById('email').value.trim();
      const scopeVal = document.getElementById('scope').value;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      window.setTimeout(() => {
        const refCode = `KS-${String(Math.floor(100000 + Math.random() * 900000))}`;
        const summaryEl = document.getElementById('success-summary');
        const refEl = document.getElementById('success-ref');
        const scopeEl = document.getElementById('success-scope');

        if (summaryEl) {
          summaryEl.textContent = `Thank you, ${nameVal}. Your demo inquiry has been recorded locally for ${emailVal}. In production, connect this form to Formspree, Web3Forms, or your preferred email endpoint.`;
        }
        if (refEl) refEl.textContent = refCode;
        if (scopeEl) scopeEl.textContent = scopeVal;

        form.hidden = true;
        formSuccess.hidden = false;
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Project Inquiry';
        formSuccess.focus();
      }, 420);
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        form.reset();
        requiredInputs.forEach((input) => setFieldError(input, ''));
        if (charCount) charCount.textContent = '0 / 1000';
        formSuccess.hidden = true;
        form.hidden = false;
        const nameInput = document.getElementById('name');
        if (nameInput) nameInput.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     10. Back to Top Button
     ------------------------------------------------------------------------ */
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }
})();
