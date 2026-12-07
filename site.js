/*!
 * WEC-Pro (waveng.eu) — Shared Zero-Build Vanilla JS Shell
 * Horizon Europe · MSCA Postdoctoral Fellowship · Grant Agreement No. 101206509
 * Injects Header, Footer + Partner Marquee, Image Lightbox, Interactive #waveCanvas, & GoatCounter
 */
(function () {
  'use strict';

  function getCurrentPageKey() {
    var path = (window.location.pathname || '').split('/').pop() || '';
    var lower = path.toLowerCase();
    if (!path || lower === 'index.html') return 'home';
    if (lower === 'abstract.html') return 'abstract';
    if (lower === 'work-packages.html') return 'work-packages';
    if (lower === 'context.html') return 'context';
    if (lower === 'resources.html') return 'resources';
    if (lower === 'faq.html') return 'faq';
    if (lower === 'contacts.html') return 'contacts';
    return '';
  }

  function renderHeader(activeKey) {
    var mount = document.getElementById('site-header');
    if (!mount) return;

    var mainEl = document.querySelector('main');
    if (mainEl && !mainEl.id) {
      mainEl.id = 'main-content';
    }
    var mainId = (mainEl && mainEl.id) ? mainEl.id : 'main-content';
    var isProjectActive = activeKey === 'abstract' || activeKey === 'work-packages';

    var headerEl = mount.tagName.toLowerCase() === 'header' ? mount : document.createElement('header');
    headerEl.id = 'site-header';
    headerEl.className = 'site-header';
    headerEl.setAttribute('role', 'banner');

    headerEl.innerHTML =
      '<a href="#' + mainId + '" class="skip-link">Skip to main content</a>' +
      '<div class="site-container site-navbar">' +
        '<a href="./" class="brand-lockup" aria-label="WEC-Pro Home">' +
          '<span class="brand-emblem" aria-hidden="true">' +
            '<img src="WEC-Pro_08.jpg" alt="" class="brand-logo-img" />' +
          '</span>' +
          '<span class="brand-text">' +
            '<span class="brand-title-row">' +
              '<span class="brand-title">WEC-Pro</span>' +
            '</span>' +
            '<span class="brand-subtitle">Wave Energy Conversion via Large-Scale AM</span>' +
          '</span>' +
        '</a>' +

        '<nav class="nav-desktop" aria-label="Primary Navigation">' +
          '<a href="./" class="nav-link' + (activeKey === 'home' ? ' is-active' : '') + '"' + (activeKey === 'home' ? ' aria-current="page"' : '') + '>Home</a>' +
          '<div class="nav-dropdown" data-dropdown>' +
            '<button type="button" class="nav-dropdown-trigger' + (isProjectActive ? ' is-active' : '') + '" aria-expanded="false" aria-haspopup="true" data-dropdown-trigger>' +
              '<span>The Project</span>' +
              '<svg class="nav-chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/></svg>' +
            '</button>' +
            '<div class="nav-dropdown-menu" role="menu" data-dropdown-menu>' +
              '<a href="abstract.html" role="menuitem" class="nav-dropdown-item' + (activeKey === 'abstract' ? ' is-active' : '') + '"' + (activeKey === 'abstract' ? ' aria-current="page"' : '') + '>' +
                '<span class="nav-dropdown-item-title">Abstract &amp; Objectives</span>' +
                '<span class="nav-dropdown-item-desc">Scientific vision, LFAM rationale &amp; fellowship scope</span>' +
              '</a>' +
              '<a href="work-packages.html" role="menuitem" class="nav-dropdown-item' + (activeKey === 'work-packages' ? ' is-active' : '') + '"' + (activeKey === 'work-packages' ? ' aria-current="page"' : '') + '>' +
                '<span class="nav-dropdown-item-title">Work Packages (WP1–WP3)</span>' +
                '<span class="nav-dropdown-item-desc">Hydrodynamics, structural FEM, LFAM prototyping &amp; validation</span>' +
              '</a>' +
            '</div>' +
          '</div>' +
          '<a href="context.html" class="nav-link' + (activeKey === 'context' ? ' is-active' : '') + '"' + (activeKey === 'context' ? ' aria-current="page"' : '') + '>Context</a>' +
          '<a href="resources.html" class="nav-link' + (activeKey === 'resources' ? ' is-active' : '') + '"' + (activeKey === 'resources' ? ' aria-current="page"' : '') + '>Resources</a>' +
          '<a href="FAQ.html" class="nav-link' + (activeKey === 'faq' ? ' is-active' : '') + '"' + (activeKey === 'faq' ? ' aria-current="page"' : '') + '>F.A.Q.</a>' +
          '<a href="contacts.html" class="nav-link' + (activeKey === 'contacts' ? ' is-active' : '') + '"' + (activeKey === 'contacts' ? ' aria-current="page"' : '') + '>About</a>' +
        '</nav>' +

        '<button type="button" class="mobile-menu-btn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav-drawer" data-mobile-toggle>' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-icon-open>' +
            '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>' +
          '</svg>' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-icon-close style="display:none">' +
            '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>' +
          '</svg>' +
        '</button>' +
      '</div>' +

      '<nav id="mobile-nav-drawer" class="mobile-drawer" aria-label="Mobile Navigation" data-mobile-drawer>' +
        '<div class="mobile-nav-list">' +
          '<a href="./" class="mobile-nav-link' + (activeKey === 'home' ? ' is-active' : '') + '">Home</a>' +
          '<div class="mobile-nav-group-label">The Project</div>' +
          '<a href="abstract.html" class="mobile-nav-link mobile-nav-sublink' + (activeKey === 'abstract' ? ' is-active' : '') + '">Abstract &amp; Objectives</a>' +
          '<a href="work-packages.html" class="mobile-nav-link mobile-nav-sublink' + (activeKey === 'work-packages' ? ' is-active' : '') + '">Work Packages (WP1–WP3)</a>' +
          '<a href="context.html" class="mobile-nav-link' + (activeKey === 'context' ? ' is-active' : '') + '">Context</a>' +
          '<a href="resources.html" class="mobile-nav-link' + (activeKey === 'resources' ? ' is-active' : '') + '">Resources</a>' +
          '<a href="FAQ.html" class="mobile-nav-link' + (activeKey === 'faq' ? ' is-active' : '') + '">F.A.Q.</a>' +
          '<a href="contacts.html" class="mobile-nav-link' + (activeKey === 'contacts' ? ' is-active' : '') + '">About &amp; Contacts</a>' +
        '</div>' +
      '</nav>';

    if (mount !== headerEl) {
      mount.replaceWith(headerEl);
    }

    initNavigationInteractions(headerEl);
  }

  function initNavigationInteractions(headerEl) {
    var dropdown = headerEl.querySelector('[data-dropdown]');
    var trigger = headerEl.querySelector('[data-dropdown-trigger]');
    var closeTimer = null;

    function setDropdown(open) {
      if (!dropdown || !trigger) return;
      dropdown.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    if (dropdown && trigger) {
      dropdown.addEventListener('mouseenter', function () {
        if (closeTimer) clearTimeout(closeTimer);
        setDropdown(true);
      });
      dropdown.addEventListener('mouseleave', function () {
        closeTimer = setTimeout(function () {
          setDropdown(false);
        }, 150);
      });
      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = dropdown.classList.contains('is-open');
        setDropdown(!isOpen);
      });
      dropdown.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          setDropdown(false);
          trigger.focus();
        } else if (e.key === 'ArrowDown' && document.activeElement === trigger) {
          e.preventDefault();
          setDropdown(true);
          var firstItem = dropdown.querySelector('.nav-dropdown-item');
          if (firstItem) firstItem.focus();
        }
      });
      dropdown.addEventListener('focusout', function (e) {
        if (!dropdown.contains(e.relatedTarget)) {
          setDropdown(false);
        }
      });
      document.addEventListener('click', function (e) {
        if (!dropdown.contains(e.target)) {
          setDropdown(false);
        }
      });
    }

    var mobileBtn = headerEl.querySelector('[data-mobile-toggle]');
    var mobileDrawer = headerEl.querySelector('[data-mobile-drawer]');
    var iconOpen = headerEl.querySelector('[data-icon-open]');
    var iconClose = headerEl.querySelector('[data-icon-close]');

    function setMobileOpen(open) {
      if (!mobileBtn || !mobileDrawer) return;
      mobileDrawer.classList.toggle('is-open', open);
      mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      if (iconOpen) iconOpen.style.display = open ? 'none' : '';
      if (iconClose) iconClose.style.display = open ? '' : 'none';
    }

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', function () {
        var open = !mobileDrawer.classList.contains('is-open');
        setMobileOpen(open);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
          setMobileOpen(false);
          mobileBtn.focus();
        }
      });
    }
  }

  function renderFooter() {
    var mount = document.getElementById('site-footer');
    if (!mount) return;

    var partners = [
      {
        src: 'Logo1.jpg',
        alt: 'Funded by the European Union',
        name: 'Funded by the European Union',
        role: 'Horizon Europe · MSCA Grant 101206509'
      },
      {
        src: 'Logo4.jpg',
        alt: 'MOREnergy Lab — Politecnico di Torino',
        name: 'Politecnico di Torino',
        role: 'MOREnergy Lab · Host Institution'
      },
      {
        src: 'Logo3.jpg',
        alt: 'CIIMAR — Interdisciplinary Centre of Marine and Environmental Research',
        name: 'CIIMAR',
        role: 'Marine & Hydrodynamic Research Partner'
      },
      {
        src: 'Logo2.jpg',
        alt: 'FCT — Fundação para a Ciência e a Tecnologia',
        name: 'FCT Portugal',
        role: 'Scientific & Institutional Support'
      }
    ];

    function buildCards(isClone) {
      return partners.map(function (p) {
        return (
          '<div class="partner-logo-card"' + (isClone ? ' data-clone="true" aria-hidden="true"' : '') + '>' +
            '<img src="' + p.src + '" alt="' + (isClone ? '' : p.alt) + '" loading="lazy" decoding="async">' +
            '<div class="partner-logo-meta">' +
              '<span class="partner-logo-name">' + p.name + '</span>' +
              '<span class="partner-logo-role">' + p.role + '</span>' +
            '</div>' +
          '</div>'
        );
      }).join('');
    }

    var footerEl = mount.tagName.toLowerCase() === 'footer' ? mount : document.createElement('footer');
    footerEl.id = 'site-footer';
    footerEl.className = 'site-footer';
    footerEl.setAttribute('role', 'contentinfo');

    footerEl.innerHTML =
      '<div class="footer-partners">' +
        '<div class="site-container">' +
          '<div class="footer-partners-header">' +
            '<h2 class="footer-partners-title">Acknowledgements, Host &amp; Supporting Institutions</h2>' +
            '<p class="footer-partners-collab">LFAM Research Partner: <strong>Caracol AM</strong> · Academic Collaborators: <strong>FEUP</strong> &amp; <strong>NOEL (Reggio Calabria)</strong></p>' +
          '</div>' +
          '<div class="partner-marquee" aria-label="Partner and funding institutions">' +
            '<div class="partner-track">' +
              buildCards(false) +
              buildCards(true) +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="footer-main">' +
        '<div class="site-container">' +
          '<div class="eu-disclaimer-grid">' +
            '<div class="eu-grant-box">' +
              '<div class="eu-grant-flag">' +
                '<img src="EN V Funded by the EU_POS.jpg" alt="Funded by the European Union" loading="lazy" decoding="async">' +
              '</div>' +
              '<p class="eu-grant-text">' +
                '<strong>Grant Agreement No. 101206509 — WEC-Pro.</strong> Funded by the European Union under the Horizon Europe Marie Skłodowska-Curie Actions (MSCA) Postdoctoral Fellowships programme. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or the European Research Executive Agency (REA). Neither the European Union nor the granting authority can be held responsible for them.' +
              '</p>' +
            '</div>' +
            '<div class="footer-nav-col">' +
              '<h3>Project Sections</h3>' +
              '<ul class="footer-quick-links">' +
                '<li><a href="./">Home</a></li>' +
                '<li><a href="abstract.html">Abstract</a></li>' +
                '<li><a href="work-packages.html">Work Packages</a></li>' +
                '<li><a href="context.html">Context</a></li>' +
                '<li><a href="resources.html">Resources</a></li>' +
                '<li><a href="FAQ.html">F.A.Q.</a></li>' +
                '<li><a href="contacts.html">About &amp; Contacts</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<p>&copy; 2025&ndash;2027 WEC-Pro Project &middot; Politecnico di Torino (MOREnergy Lab)</p>' +
            '<p>Privacy-first site: cookie-free, anonymized statistical analytics only.</p>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (mount !== footerEl) {
      mount.replaceWith(footerEl);
    }
  }

  function initLightbox() {
    var backdrop = document.createElement('div');
    backdrop.className = 'lightbox-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-label', 'Enlarged scientific figure');

    backdrop.innerHTML =
      '<div class="lightbox-dialog">' +
        '<button type="button" class="lightbox-close" data-lightbox-close aria-label="Close enlarged image">Close &times; (Esc)</button>' +
        '<img class="lightbox-img" src="" alt="" data-lightbox-img>' +
        '<div class="lightbox-caption" data-lightbox-caption></div>' +
      '</div>';

    document.body.appendChild(backdrop);

    var modalImg = backdrop.querySelector('[data-lightbox-img]');
    var modalCaption = backdrop.querySelector('[data-lightbox-caption]');
    var closeBtn = backdrop.querySelector('[data-lightbox-close]');
    var lastTrigger = null;

    function openLightbox(imgEl) {
      var src = imgEl.getAttribute('data-lightbox-src') || imgEl.currentSrc || imgEl.src;
      if (!src) return;
      lastTrigger = imgEl;

      var caption = imgEl.getAttribute('data-caption') || '';
      if (!caption) {
        var fig = imgEl.closest('figure');
        var figcap = fig ? fig.querySelector('figcaption') : null;
        caption = figcap ? figcap.textContent.trim() : (imgEl.alt || '');
      }

      modalImg.src = src;
      modalImg.alt = imgEl.alt || caption || 'Scientific figure';
      modalCaption.textContent = caption;

      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      closeBtn.focus();
    }

    function closeLightbox() {
      if (!backdrop.classList.contains('is-open')) return;
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      modalImg.src = '';
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    var candidates = document.querySelectorAll('img[data-lightbox], .report-figure img');
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
      if (!el.getAttribute('title')) el.setAttribute('title', 'Click to enlarge figure');
    }

    document.addEventListener('click', function (e) {
      var target = e.target;
      if (target && target.tagName === 'IMG' && (target.hasAttribute('data-lightbox') || target.closest('.report-figure'))) {
        e.preventDefault();
        openLightbox(target);
        return;
      }
      if (backdrop.classList.contains('is-open') && (target === backdrop || target.closest('[data-lightbox-close]'))) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closeLightbox();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.tagName === 'IMG') {
        var active = document.activeElement;
        if (active.hasAttribute('data-lightbox') || active.closest('.report-figure')) {
          e.preventDefault();
          openLightbox(active);
        }
      }
    });
  }

  function initWaveCanvas() {
    var canvas = document.getElementById('waveCanvas');
    if (!canvas || !canvas.getContext) return;

    document.body.classList.add('has-wave-canvas');
    var ctx = canvas.getContext('2d');
    var width = 0;
    var height = 0;
    var dpr = 1;

    var IDLE_SPEED = 0.2;
    var speedFactor = IDLE_SPEED;
    var targetSpeed = IDLE_SPEED;
    var ampBoost = 0;
    var targetAmpBoost = 0;
    var pointerRatioX = 0.5;
    var smoothPointerX = 0.5;
    var phaseRipple = 0;
    var targetPhaseRipple = 0;
    var lastPointerX = null;
    var lastPointerY = null;
    var lastMoveTime = 0;
    var IDLE_DELAY_MS = 1200;

    var layers = [
      { yRatio: 0.48, amp: 18, freq: 0.0052, speed: 1.10, phase: 0.0, fill: 'rgba(2, 132, 199, 0.08)', stroke: 'rgba(10, 60, 100, 0.24)' },
      { yRatio: 0.54, amp: 24, freq: 0.0064, speed: 1.35, phase: 1.3, fill: 'rgba(14, 116, 144, 0.11)', stroke: 'rgba(10, 60, 100, 0.34)' },
      { yRatio: 0.60, amp: 22, freq: 0.0075, speed: 1.65, phase: 2.7, fill: 'rgba(0, 51, 153, 0.10)', stroke: 'rgba(0, 51, 153, 0.38)' },
      { yRatio: 0.68, amp: 20, freq: 0.0086, speed: 1.95, phase: 4.1, fill: 'rgba(10, 34, 70, 0.10)', stroke: 'rgba(14, 116, 144, 0.35)' },
      { yRatio: 0.77, amp: 18, freq: 0.0096, speed: 2.20, phase: 5.4, fill: 'rgba(10, 34, 70, 0.08)', stroke: 'rgba(10, 60, 100, 0.28)' }
    ];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth || document.documentElement.clientWidth || 1280;
      height = window.innerHeight || document.documentElement.clientHeight || 800;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onPointerInput(clientX, clientY) {
      var now = performance.now();
      if (lastPointerX !== null && lastPointerY !== null) {
        var dx = clientX - lastPointerX;
        var dy = clientY - lastPointerY;
        var dist = Math.min(Math.hypot(dx, dy), 90);
        targetSpeed = Math.min(1.65, IDLE_SPEED + dist * 0.022);
        targetAmpBoost = Math.min(20, dist * 0.26);
        targetPhaseRipple += dx * 0.0035;
      } else {
        targetSpeed = 0.65;
        targetAmpBoost = 8;
      }
      pointerRatioX = Math.max(0, Math.min(1, clientX / Math.max(width, 1)));
      lastPointerX = clientX;
      lastPointerY = clientY;
      lastMoveTime = now;
    }

    window.addEventListener('mousemove', function (e) {
      onPointerInput(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches.length > 0) {
        onPointerInput(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    window.addEventListener('resize', resize, { passive: true });
    resize();

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var prevTimestamp = performance.now();
    var rafId = null;

    function drawFrame(now) {
      var dt = Math.min((now - prevTimestamp) / 1000, 0.05);
      prevTimestamp = now;

      if (now - lastMoveTime > IDLE_DELAY_MS) {
        targetSpeed = IDLE_SPEED;
        targetAmpBoost = 0;
      }

      var ease = 1 - Math.exp(-3.2 * dt);
      speedFactor += (targetSpeed - speedFactor) * ease;
      ampBoost += (targetAmpBoost - ampBoost) * ease;
      smoothPointerX += (pointerRatioX - smoothPointerX) * (1 - Math.exp(-4.5 * dt));
      phaseRipple += (targetPhaseRipple - phaseRipple) * (1 - Math.exp(-5.0 * dt));
      targetPhaseRipple *= Math.exp(-1.4 * dt);

      ctx.clearRect(0, 0, width, height);

      var skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#f4f9ff');
      skyGrad.addColorStop(0.5, '#e6f3fe');
      skyGrad.addColorStop(1, '#d6eafc');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      var step = width > 900 ? 8 : 6;
      var pointerX = smoothPointerX * width;
      var spread = Math.max(width * 0.22, 180);

      for (var i = 0; i < layers.length; i++) {
        var layer = layers[i];
        if (!reducedMotion) {
          layer.phase += dt * layer.speed * speedFactor;
        }

        var baseY = height * layer.yRatio;
        ctx.beginPath();
        for (var x = 0; x <= width + step; x += step) {
          var distFromPointer = x - pointerX;
          var envelope = Math.exp(-(distFromPointer * distFromPointer) / (2 * spread * spread));
          var localAmp = layer.amp + ampBoost * (0.45 + 0.55 * envelope);
          var y = baseY +
            Math.sin(x * layer.freq + layer.phase + phaseRipple * envelope) * localAmp +
            Math.cos(x * layer.freq * 0.52 - layer.phase * 0.68) * (localAmp * 0.36);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = layer.stroke;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.lineTo(width + step, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.fillStyle = layer.fill;
        ctx.fill();
      }

      if (!reducedMotion && !document.hidden) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    drawFrame(performance.now());

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!reducedMotion && !rafId) {
        prevTimestamp = performance.now();
        rafId = window.requestAnimationFrame(drawFrame);
      }
    });
  }

  function initGoatCounter() {
    var host = (window.location.hostname || '').toLowerCase();
    if (!host || host === 'localhost' || host === '127.0.0.1' || window.location.protocol === 'file:') {
      return;
    }
    if (document.querySelector('script[data-goatcounter]')) return;

    var script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-goatcounter', 'https://wecpro.goatcounter.com/count');
    script.src = 'https://gc.zgo.at/count.js';
    document.head.appendChild(script);
  }

  function boot() {
    var activeKey = getCurrentPageKey();
    renderHeader(activeKey);
    renderFooter();
    initLightbox();
    initWaveCanvas();
    initGoatCounter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
