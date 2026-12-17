(function () {
  'use strict';

  const VALID_PALETTES = ['crimson', 'blue', 'brass'];
  const VALID_COPY_MODES = ['exec', 'orig'];

  const PAGE_META = {
    'index.html': {
      title: 'Nebraska Business Aviation Association — Modernized Prototype',
      badge: 'NEBAA PROTOTYPE · DIRECTION 2',
      liveUrl: 'https://www.nebaa.org/',
      liveLabel: 'Live Site ↗',
      navGroup: 'index.html'
    },
    'about.html': {
      title: 'Nebraska Business Aviation Association — About',
      badge: 'NEBAA PROTOTYPE · ABOUT',
      liveUrl: 'https://www.nebaa.org/About',
      liveLabel: 'Live Page ↗',
      navGroup: 'about.html'
    },
    'board.html': {
      title: 'Nebraska Business Aviation Association — Board of Directors',
      badge: 'NEBAA PROTOTYPE · BOARD OF DIRECTORS',
      liveUrl: 'https://www.nebaa.org/board',
      liveLabel: 'Live Page ↗',
      navGroup: 'about.html'
    },
    'committees.html': {
      title: 'Nebraska Business Aviation Association — Committees',
      badge: 'NEBAA PROTOTYPE · COMMITTEES',
      liveUrl: 'https://www.nebaa.org/Comittees',
      liveLabel: 'Live Page ↗',
      navGroup: 'about.html'
    },
    'contact.html': {
      title: 'Nebraska Business Aviation Association — Contact Us',
      badge: 'NEBAA PROTOTYPE · CONTACT US',
      liveUrl: 'https://www.nebaa.org/Contact',
      liveLabel: 'Live Page ↗',
      navGroup: 'about.html'
    },
    'partners.html': {
      title: 'Nebraska Business Aviation Association — 2026 Partners',
      badge: 'NEBAA PROTOTYPE · 2026 PARTNERS',
      liveUrl: 'https://www.nebaa.org/Partners',
      liveLabel: 'Live Page ↗',
      navGroup: 'partners.html'
    },
    'events.html': {
      title: 'Nebraska Business Aviation Association — Upcoming Events',
      badge: 'NEBAA PROTOTYPE · EVENTS',
      liveUrl: 'https://www.nebaa.org/Events',
      liveLabel: 'Live Page ↗',
      navGroup: 'events.html'
    },
    'golf.html': {
      title: 'Nebraska Business Aviation Association — Golf Tournament',
      badge: 'NEBAA PROTOTYPE · GOLF TOURNAMENT',
      liveUrl: 'https://www.nebaa.org/golf',
      liveLabel: 'Live Page ↗',
      navGroup: 'golf.html'
    },
    'scholarships.html': {
      title: 'Nebraska Business Aviation Association — Scholarships',
      badge: 'NEBAA PROTOTYPE · SCHOLARSHIPS',
      liveUrl: 'https://www.nebaa.org/scholarships',
      liveLabel: 'Live Page ↗',
      navGroup: 'scholarships.html'
    },
    'academic.html': {
      title: 'Nebraska Business Aviation Association — Academic Scholarship',
      badge: 'NEBAA PROTOTYPE · ACADEMIC SCHOLARSHIP',
      liveUrl: 'https://www.nebaa.org/Academic',
      liveLabel: 'Live Page ↗',
      navGroup: 'scholarships.html'
    },
    'flight-training.html': {
      title: 'Nebraska Business Aviation Association — Flight Training Scholarship',
      badge: 'NEBAA PROTOTYPE · FLIGHT TRAINING',
      liveUrl: 'https://www.nebaa.org/Flight-Training',
      liveLabel: 'Live Page ↗',
      navGroup: 'scholarships.html'
    },
    'join.html': {
      title: 'Nebraska Business Aviation Association — Join NeBAA',
      badge: 'NEBAA PROTOTYPE · JOIN NEBAA',
      liveUrl: 'https://www.nebaa.org/join',
      liveLabel: 'Live Page ↗',
      navGroup: 'join.html'
    },
    'donations.html': {
      title: 'Nebraska Business Aviation Association — Partnerships & Donations',
      badge: 'NEBAA PROTOTYPE · PARTNERSHIPS / DONATIONS',
      liveUrl: 'https://www.nebaa.org/Donations',
      liveLabel: 'Live Page ↗',
      navGroup: 'donations.html'
    },
    'news.html': {
      title: 'Nebraska Business Aviation Association — News',
      badge: 'NEBAA PROTOTYPE · NEWS',
      liveUrl: 'https://www.nebaa.org/News',
      liveLabel: 'Live Page ↗',
      navGroup: 'news.html'
    },
    'affiliate-links.html': {
      title: 'Nebraska Business Aviation Association — Affiliate Links',
      badge: 'NEBAA PROTOTYPE · AFFILIATE LINKS',
      liveUrl: 'https://www.nebaa.org/Affiliate-Links',
      liveLabel: 'Live Page ↗',
      navGroup: 'affiliate-links.html'
    }
  };

  function safeStorageGet(key, fallback) {
    try {
      return window.localStorage.getItem(key) || fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeStorageSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {}
  }

  // 1. 3-Palette Switcher (Crimson | Avionics Blue | Navy & Brass)
  function initPaletteSwitcher() {
    const buttons = document.querySelectorAll('[data-palette-btn]');
    function applyPalette(name) {
      const valid = VALID_PALETTES.includes(name) ? name : 'crimson';
      document.documentElement.setAttribute('data-palette', valid);
      buttons.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.paletteBtn === valid);
      });
      safeStorageSet('nebaa_palette', valid);
    }

    applyPalette(safeStorageGet('nebaa_palette', 'crimson'));
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => applyPalette(btn.dataset.paletteBtn));
    });
  }

  // 2. Global Copy Comparison Switcher (Executive Rewrite vs Original Live Copy)
  function initCopySwitcher() {
    const btnExec = document.getElementById('btnExecCopy');
    const btnOrig = document.getElementById('btnOrigCopy');

    function applyCopyMode(mode) {
      const valid = VALID_COPY_MODES.includes(mode) ? mode : 'exec';
      document.documentElement.setAttribute('data-copy-mode', valid);
      document.querySelectorAll('[data-copy-exec]').forEach((el) => {
        const text = valid === 'orig' ? el.getAttribute('data-copy-orig') : el.getAttribute('data-copy-exec');
        if (text !== null) {
          el.textContent = text;
        }
      });
      if (btnExec) btnExec.classList.toggle('is-active', valid === 'exec');
      if (btnOrig) btnOrig.classList.toggle('is-active', valid === 'orig');
      safeStorageSet('nebaa_copy_mode', valid);
    }

    applyCopyMode(safeStorageGet('nebaa_copy_mode', 'exec'));
    if (btnExec) btnExec.addEventListener('click', () => applyCopyMode('exec'));
    if (btnOrig) btnOrig.addEventListener('click', () => applyCopyMode('orig'));
  }

  // 3. Preview Toolbar Dismiss
  function initPreviewBar() {
    const bar = document.getElementById('previewBar');
    const closeBtn = document.getElementById('closePreviewBar');
    if (closeBtn && bar) {
      closeBtn.addEventListener('click', () => {
        bar.hidden = true;
      });
    }
  }

  // 4. Member Login Popover & Password Toggle
  function initLoginPopover() {
    const toggleBtn = document.getElementById('loginToggleBtn');
    const popover = document.getElementById('loginPopover');
    const wrap = document.getElementById('loginWrap');
    const pwToggle = document.getElementById('togglePasswordBtn');
    const pwInput = document.getElementById('loginPassword');
    const form = document.getElementById('loginDemoForm');
    const note = document.getElementById('loginDemoNote');

    if (toggleBtn && popover && wrap) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = popover.hidden;
        popover.hidden = !willOpen;
        toggleBtn.setAttribute('aria-expanded', String(willOpen));
      });

      document.addEventListener('click', (e) => {
        if (!wrap.contains(e.target)) {
          popover.hidden = true;
          toggleBtn.setAttribute('aria-expanded', 'false');
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !popover.hidden) {
          popover.hidden = true;
          toggleBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    if (pwToggle && pwInput) {
      pwToggle.addEventListener('click', () => {
        const isPw = pwInput.type === 'password';
        pwInput.type = isPw ? 'text' : 'password';
        pwToggle.setAttribute('aria-label', isPw ? 'Hide password' : 'Show password');
      });
    }

    if (form && note) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        note.textContent = 'Demo form verified — on the live site this submits to Wild Apricot /Sys/Login.';
      });
    }

    document.querySelectorAll('.sso-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (note) {
          note.textContent = 'Demo SSO verified — ' + btn.dataset.sso + ' button preserves Wild Apricot ExternalLogin.';
        }
      });
    });
  }

  // 5. Mobile Hamburger Drawer
  function initMobileDrawer() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const open = drawer.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
    }
  }

  // 6. Reusable Slideshow Controller (Homepage 9-photo, Partners 24-logo, Golf 31-photo)
  function initSlideshows() {
    const controllers = {};

    document.querySelectorAll('[data-slideshow]').forEach((root) => {
      const id = root.getAttribute('data-slideshow');
      const dataScript = root.querySelector('[data-slideshow-data]');
      const img = root.querySelector('[data-slideshow-img]');
      const counter = root.querySelector('[data-slideshow-counter]');
      const caption = root.querySelector('[data-slideshow-caption]');
      const dotsWrap = root.querySelector('[data-slideshow-dots]');
      const prevBtn = root.querySelector('[data-slideshow-prev]');
      const nextBtn = root.querySelector('[data-slideshow-next]');

      if (!dataScript || !img) return;

      let slides = [];
      try {
        slides = JSON.parse(dataScript.textContent || '[]');
      } catch (_) {
        slides = [];
      }
      if (!slides.length) return;

      let index = 0;

      function render(scrollIntoView) {
        const item = typeof slides[index] === 'string'
          ? { src: slides[index], alt: img.alt || '', caption: '' }
          : slides[index];

        img.src = item.src;
        if (item.alt) img.alt = item.alt;

        if (counter) {
          const cur = String(index + 1).padStart(2, '0');
          const tot = String(slides.length).padStart(2, '0');
          counter.textContent = cur + ' / ' + tot;
        }

        if (caption) {
          caption.textContent = item.caption || item.alt || '';
        }

        if (dotsWrap) {
          if (slides.length <= 12) {
            dotsWrap.innerHTML = '';
            slides.forEach((_, idx) => {
              const dot = document.createElement('button');
              dot.type = 'button';
              dot.className = 'gallery-dot' + (idx === index ? ' is-active' : '');
              dot.setAttribute('aria-label', 'Slide ' + (idx + 1) + ' of ' + slides.length);
              dot.addEventListener('click', () => {
                index = idx;
                render(false);
              });
              dotsWrap.appendChild(dot);
            });
          } else {
            dotsWrap.innerHTML =
              '<span class="mono" style="font-size:12px;color:var(--muted);">Showing ' +
              String(index + 1).padStart(2, '0') +
              ' of ' +
              String(slides.length).padStart(2, '0') +
              ' — use arrows or tiles to browse</span>';
          }
        }

        if (id) {
          document.querySelectorAll('[data-slide-jump="' + id + '"]').forEach((tile) => {
            const tileIdx = parseInt(tile.getAttribute('data-slide-index') || '-1', 10);
            tile.classList.toggle('is-current', tileIdx === index);
          });
        }

        if (scrollIntoView) {
          root.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          index = (index - 1 + slides.length) % slides.length;
          render(false);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          index = (index + 1) % slides.length;
          render(false);
        });
      }

      controllers[id] = function jumpTo(idx) {
        if (idx >= 0 && idx < slides.length) {
          index = idx;
          render(true);
        }
      };

      render(false);
    });

    document.querySelectorAll('[data-slide-jump]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const targetId = trigger.getAttribute('data-slide-jump');
        const targetIdx = parseInt(trigger.getAttribute('data-slide-index') || '0', 10);
        if (targetId && controllers[targetId]) {
          controllers[targetId](targetIdx);
        }
      });
    });
  }

  // 7. Events List / Calendar Toggle
  function initEventsToggle() {
    const btn = document.getElementById('viewSwitchBtn');
    const label = document.getElementById('viewSwitchLabel');
    const listView = document.getElementById('eventsListView');
    const calView = document.getElementById('eventsCalendarView');
    if (!btn || !listView || !calView) return;

    let isCalendar = false;
    btn.addEventListener('click', () => {
      isCalendar = !isCalendar;
      listView.hidden = isCalendar;
      calView.hidden = !isCalendar;
      if (label) {
        label.textContent = isCalendar ? 'Switch to List View' : 'Switch to Calendar View';
      }
    });
  }

  // 8. Join NeBAA Interactive Membership Form
  function initJoinForm() {
    const form = document.getElementById('membershipForm');
    const feedback = document.getElementById('membershipFeedback');
    if (!form) return;

    const cards = form.querySelectorAll('.tier-radio-card');
    function syncSelected() {
      cards.forEach((card) => {
        const input = card.querySelector('input[type="radio"]');
        card.classList.toggle('is-selected', Boolean(input && input.checked));
      });
    }

    form.querySelectorAll('input[name="membershipLevel"]').forEach((radio) => {
      radio.addEventListener('change', syncSelected);
    });
    syncSelected();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const chosen = form.querySelector('input[name="membershipLevel"]:checked');
      if (!feedback) return;
      const tierName = chosen ? chosen.getAttribute('data-tier-label') || chosen.value : 'Membership Tier';
      const tierPrice = chosen ? chosen.getAttribute('data-tier-price') || '' : '';
      feedback.innerHTML =
        '<strong>Preview selection confirmed:</strong> ' +
        tierName +
        (tierPrice ? ' (' + tierPrice + ')' : '') +
        '. On the live site, clicking Next continues to step 2 of the Wild Apricot application on ' +
        '<a href="https://www.nebaa.org/join" target="_blank" rel="noopener">nebaa.org/join ↗</a>.';
      feedback.hidden = false;
    });
  }

  // 9. Donations & Partnerships Interactive Form
  function initDonationForm() {
    const form = document.getElementById('donationForm');
    const amountInput = document.getElementById('donationAmount');
    const clearBtn = document.getElementById('clearPartnershipBtn');
    const cancelBtn = document.getElementById('cancelDonationBtn');
    const feedback = document.getElementById('donationFeedback');
    if (!form) return;

    const radios = form.querySelectorAll('input[name="partnershipLevel"]');
    radios.forEach((radio) => {
      radio.addEventListener('change', () => {
        if (!amountInput) return;
        const val = radio.value;
        if (val === 'custom') {
          amountInput.value = '';
          amountInput.focus();
        } else {
          amountInput.value = val;
        }
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', (e) => {
        e.preventDefault();
        radios.forEach((r) => {
          r.checked = false;
        });
        if (amountInput) amountInput.value = '';
      });
    }

    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        form.reset();
        if (feedback) feedback.hidden = true;
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!feedback) return;
      const firstName = (document.getElementById('donFirstName') || {}).value || 'Partner';
      const amt = amountInput && amountInput.value ? '$' + amountInput.value : 'selected amount';
      const selectedLevel = form.querySelector('input[name="partnershipLevel"]:checked');
      const levelText = selectedLevel ? selectedLevel.getAttribute('data-level-label') : 'Partnership / Donation';
      feedback.innerHTML =
        '<strong>Preview checkout ready for ' +
        firstName +
        ':</strong> ' +
        levelText +
        ' (' +
        amt +
        '). On the live site, card processing and Google reCAPTCHA submit via Wild Apricot on ' +
        '<a href="https://www.nebaa.org/Donations" target="_blank" rel="noopener">nebaa.org/Donations ↗</a>.';
      feedback.hidden = false;
    });
  }

  // 10. Page Switcher & Single-File SPA Mode (for nebaa_prototype_preview.html)
  function initNavigationAndSpa() {
    const pageSelect = document.getElementById('previewPageSelect');
    const isSpaMode = document.documentElement.getAttribute('data-spa-mode') === 'true';

    if (!isSpaMode) {
      if (pageSelect) {
        pageSelect.addEventListener('change', () => {
          if (pageSelect.value && PAGE_META[pageSelect.value]) {
            window.location.href = pageSelect.value;
          }
        });
      }
      return;
    }

    const pages = document.querySelectorAll('.spa-page[data-page]');
    const badgeText = document.getElementById('previewBadgeText');
    const liveLink = document.getElementById('previewLiveLink');
    const drawer = document.getElementById('mobileDrawer');
    const menuBtn = document.getElementById('mobileMenuBtn');
    const popover = document.getElementById('loginPopover');
    const loginBtn = document.getElementById('loginToggleBtn');

    function hashToPage(hash) {
      const clean = (hash || '').replace(/^#/, '').trim();
      if (!clean) return 'index.html';
      const candidate = clean.endsWith('.html') ? clean : clean + '.html';
      return PAGE_META[candidate] ? candidate : 'index.html';
    }

    function showPage(pageKey, pushHash) {
      const target = PAGE_META[pageKey] ? pageKey : 'index.html';
      const meta = PAGE_META[target];

      pages.forEach((section) => {
        section.hidden = section.getAttribute('data-page') !== target;
      });

      document.title = meta.title;
      if (badgeText) badgeText.textContent = meta.badge;
      if (liveLink) {
        liveLink.href = meta.liveUrl;
        liveLink.textContent = meta.liveLabel;
      }
      if (pageSelect) {
        pageSelect.value = target;
      }

      document.querySelectorAll('.primary-nav .nav-item').forEach((item) => {
        const directLink = item.querySelector(':scope > a.nav-link');
        const href = directLink ? directLink.getAttribute('href') : '';
        item.classList.toggle('is-active', href === meta.navGroup);
      });

      document.querySelectorAll('.mobile-nav-list > li').forEach((item) => {
        const directLink = item.querySelector(':scope > a');
        const href = directLink ? directLink.getAttribute('href') : '';
        item.classList.toggle('is-active', href === meta.navGroup);
      });

      if (drawer && drawer.classList.contains('is-open')) {
        drawer.classList.remove('is-open');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      }

      if (popover && !popover.hidden) {
        popover.hidden = true;
        if (loginBtn) loginBtn.setAttribute('aria-expanded', 'false');
      }

      if (pushHash) {
        try {
          if (window.location.origin && window.location.origin !== 'null' && window.location.protocol !== 'about:') {
            const slug = target === 'index.html' ? '' : '#' + target.replace(/\.html$/, '');
            if (slug) {
              window.history.replaceState(null, '', slug);
            } else {
              window.history.replaceState(null, '', window.location.pathname + window.location.search);
            }
          }
        } catch (_) {}
      }

      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href && PAGE_META[href] && !link.hasAttribute('target')) {
        e.preventDefault();
        showPage(href, true);
      }
    });

    if (pageSelect) {
      pageSelect.addEventListener('change', () => {
        showPage(pageSelect.value, true);
      });
    }

    window.addEventListener('hashchange', () => {
      showPage(hashToPage(window.location.hash), false);
    });

    showPage(hashToPage(window.location.hash), false);
  }

  initPaletteSwitcher();
  initCopySwitcher();
  initPreviewBar();
  initLoginPopover();
  initMobileDrawer();
  initSlideshows();
  initEventsToggle();
  initJoinForm();
  initDonationForm();
  initNavigationAndSpa();
})();
