/* ==========================================================================
   NetLab Application Shell: Router, Navigation, Primary Views & Lifecycle
   Owner: คุณ ชนกันต์ แสงขัติย์ (Chanakan)
   ========================================================================== */
(function (global) {
  'use strict';

  var NetLab = global.NetLab = global.NetLab || {};
  var activeController = null;
  var activeUnmount = null;
  var lastFocusedBeforeModal = null;

  var roadmapState = {
    unit: 'all',
    status: 'all',
    query: ''
  };
  var homeUnitFilter = 'all';

  function icon(name, cls) {
    return NetLab.icons && NetLab.icons.svg ? NetLab.icons.svg(name, cls) : '';
  }

  function esc(str) {
    return NetLab.escapeHtml ? NetLab.escapeHtml(str) : String(str || '');
  }

  function cleanupActiveView() {
    if (activeController) {
      try {
        activeController.abort();
      } catch (e) {
        /* ignore abort errors */
      }
      activeController = null;
    }
    if (typeof activeUnmount === 'function') {
      try {
        activeUnmount();
      } catch (e) {
        /* ignore unmount errors */
      }
      activeUnmount = null;
    }
  }

  function setupChromeIcons() {
    var brandMark = document.getElementById('brand-mark-icon');
    if (brandMark) brandMark.innerHTML = icon('network', 'nl-icon');

    var menuBtn = document.querySelector('[data-menu-toggle]');
    if (menuBtn) menuBtn.innerHTML = icon('menu', 'nl-icon');

    var drawerClose = document.getElementById('drawer-close-btn');
    if (drawerClose) drawerClose.innerHTML = icon('close', 'nl-icon');

    var modalClose = document.getElementById('future-modal-close');
    if (modalClose) modalClose.innerHTML = icon('close', 'nl-icon');

    var searchIcon = document.getElementById('global-search-icon');
    if (searchIcon) searchIcon.innerHTML = icon('search', 'nl-icon-sm');

    var searchToggle = document.querySelector('[data-testid="global-search-toggle"]');
    if (searchToggle) searchToggle.innerHTML = icon('search', 'nl-icon');

    var futureBtns = document.querySelectorAll('[data-future-trigger]');
    for (var i = 0; i < futureBtns.length; i++) {
      futureBtns[i].innerHTML = icon('lock', 'nl-icon-sm') + '<span>ระบบผู้เรียน (แผนเฟส 2)</span>';
    }
  }

  /* ========================================================================
     Global Topbar Search (Indexed dynamically across Weeks, Slides, Study, Practice, Glossary)
     ======================================================================== */
  function buildGlobalSearchIndex() {
    var items = [];
    var weeks = Array.isArray(NetLab.WEEKS) ? NetLab.WEEKS : [];
    var demoUnits = NetLab.DEMO_UNITS || {};
    var practices = NetLab.LAB_PRACTICES || {};
    var terms = Array.isArray(NetLab.GLOSSARY_TERMS) ? NetLab.GLOSSARY_TERMS : [];

    for (var i = 0; i < weeks.length; i++) {
      var w = weeks[i];
      var unitId = w.demoUnitId || ('w' + (w.week < 10 ? '0' + w.week : w.week));
      items.push({
        typeLabel: 'บทเรียน ส.' + w.week,
        title: w.title,
        subtitle: w.plannedActivity || w.objectives || '',
        hash: '#/unit/' + unitId + '/lab',
        searchText: ('สัปดาห์ที่ ' + w.week + ' ' + unitId + ' ' + w.title + ' ' + w.objectives + ' ' + w.plannedActivity).toLowerCase()
      });

      var du = demoUnits[unitId];
      if (du) {
        if (Array.isArray(du.slides)) {
          for (var s = 0; s < du.slides.length; s++) {
            var sl = du.slides[s];
            items.push({
              typeLabel: 'สไลด์ ส.' + w.week,
              title: sl.title || '',
              subtitle: sl.lead || sl.takeaway || '',
              hash: '#/unit/' + unitId + '/slides',
              searchText: (unitId + ' ' + (sl.title || '') + ' ' + (sl.lead || '') + ' ' + (sl.takeaway || '')).toLowerCase()
            });
          }
        }
        if (du.study && Array.isArray(du.study.sections)) {
          for (var secIdx = 0; secIdx < du.study.sections.length; secIdx++) {
            var sec = du.study.sections[secIdx];
            items.push({
              typeLabel: 'ใบเนื้อหา ส.' + w.week,
              title: sec.heading || '',
              subtitle: (sec.body || '').slice(0, 90),
              hash: '#/unit/' + unitId + '/study',
              searchText: (unitId + ' ' + (sec.heading || '') + ' ' + (sec.body || '') + ' ' + (sec.callout || '')).toLowerCase()
            });
          }
        }
        if (du.worksheet && du.worksheet.title) {
          items.push({
            typeLabel: 'ใบงาน ส.' + w.week,
            title: du.worksheet.title,
            subtitle: 'แบบฝึกทบทวนพร้อมเฉลย ' + unitId.toUpperCase(),
            hash: '#/unit/' + unitId + '/study',
            searchText: (unitId + ' ใบงาน ' + du.worksheet.title).toLowerCase()
          });
        }
      }

      var pr = practices[unitId];
      if (pr) {
        var stepText = Array.isArray(pr.steps)
          ? pr.steps.map(function (st) { return (st.title || '') + ' ' + (st.detail || ''); }).join(' ')
          : '';
        items.push({
          typeLabel: 'ปฏิบัติการ ส.' + w.week,
          title: pr.title || '',
          subtitle: 'คู่มือปฏิบัติการจริง & Rubric (' + (pr.totalScore || '10 คะแนน') + ')',
          hash: '#/unit/' + unitId + '/practice',
          searchText: (unitId + ' ปฏิบัติการ rubric ' + (pr.title || '') + ' ' + stepText).toLowerCase()
        });
      }
    }

    for (var g = 0; g < terms.length; g++) {
      var t = terms[g];
      items.push({
        typeLabel: 'คำศัพท์ หน่วย ' + t.unitId,
        title: t.term + ' — ' + t.thai,
        subtitle: t.category + ': ' + (t.definition || '').slice(0, 80),
        hash: '#/glossary/' + t.id,
        searchText: ((t.term || '') + ' ' + (t.thai || '') + ' ' + (t.category || '') + ' ' + (t.definition || '')).toLowerCase()
      });
    }

    return items;
  }

  function closeGlobalSearch(clearInput) {
    var bar = document.getElementById('global-search-bar');
    var resultsEl = document.getElementById('global-search-results');
    var toggleBtn = document.querySelector('[data-testid="global-search-toggle"]');
    var inputEl = document.getElementById('global-search-input');
    var topbar = document.querySelector('.topbar');

    if (resultsEl) {
      resultsEl.hidden = true;
      resultsEl.innerHTML = '';
    }
    if (bar) bar.classList.remove('is-open');
    if (topbar) topbar.classList.remove('is-search-open');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    if (clearInput && inputEl) inputEl.value = '';
  }

  function initGlobalSearch() {
    var bar = document.getElementById('global-search-bar');
    var inputEl = document.getElementById('global-search-input');
    var resultsEl = document.getElementById('global-search-results');
    var toggleBtn = document.querySelector('[data-testid="global-search-toggle"]');
    var topbar = document.querySelector('.topbar');
    if (!bar || !inputEl || !resultsEl) return;

    function renderSearchResults(rawQuery) {
      var q = String(rawQuery || '').trim();
      if (!q) {
        resultsEl.hidden = true;
        resultsEl.innerHTML = '';
        return;
      }

      var lowerQ = q.toLowerCase();
      var index = buildGlobalSearchIndex();
      var matches = [];
      for (var i = 0; i < index.length; i++) {
        if (index[i].searchText.indexOf(lowerQ) !== -1) {
          matches.push(index[i]);
          if (matches.length >= 10) break;
        }
      }

      if (matches.length === 0) {
        resultsEl.innerHTML =
          '<div class="global-search-empty">ไม่พบเนื้อหาหรือคำศัพท์ที่ตรงกับ &#39;' + esc(q) + '&#39;</div>';
        resultsEl.hidden = false;
        return;
      }

      resultsEl.innerHTML = matches
        .map(function (m) {
          return (
            '<button type="button" class="global-search-item" role="option" data-global-search-hash="' + esc(m.hash) + '">' +
            '  <span class="badge badge-primary global-search-type">' + esc(m.typeLabel) + '</span>' +
            '  <span class="global-search-item-body">' +
            '    <strong class="global-search-item-title">' + esc(m.title) + '</strong>' +
            (m.subtitle ? '<span class="global-search-item-sub">' + esc(m.subtitle) + '</span>' : '') +
            '  </span>' +
            '</button>'
          );
        })
        .join('');
      resultsEl.hidden = false;
    }

    inputEl.addEventListener('input', function () {
      renderSearchResults(inputEl.value);
    });

    inputEl.addEventListener('focus', function () {
      if (inputEl.value.trim()) {
        renderSearchResults(inputEl.value);
      }
    });

    resultsEl.addEventListener('click', function (evt) {
      var itemBtn = evt.target && evt.target.closest ? evt.target.closest('[data-global-search-hash]') : null;
      if (!itemBtn) return;
      var targetHash = itemBtn.getAttribute('data-global-search-hash');
      closeGlobalSearch(true);
      if (targetHash) {
        global.location.hash = targetHash;
      }
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var willOpen = !bar.classList.contains('is-open');
        bar.classList.toggle('is-open', willOpen);
        if (topbar) topbar.classList.toggle('is-search-open', willOpen);
        toggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        if (willOpen) {
          inputEl.focus();
          if (inputEl.value.trim()) {
            renderSearchResults(inputEl.value);
          }
        } else {
          resultsEl.hidden = true;
        }
      });
    }

    document.addEventListener('click', function (evt) {
      var target = evt.target;
      if (!target || !target.closest) return;
      if (target.closest('#global-search-bar') || target.closest('[data-testid="global-search-toggle"]')) {
        return;
      }
      if (!resultsEl.hidden || bar.classList.contains('is-open')) {
        closeGlobalSearch(false);
      }
    });

    document.addEventListener('keydown', function (evt) {
      if (evt.key === 'Escape') {
        if (!resultsEl.hidden || bar.classList.contains('is-open')) {
          closeGlobalSearch(false);
        }
        return;
      }
      if (evt.key === '/' && !evt.ctrlKey && !evt.metaKey && !evt.altKey) {
        var active = document.activeElement;
        var tag = active ? active.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (active && active.isContentEditable)) {
          return;
        }
        evt.preventDefault();
        if (!bar.classList.contains('is-open')) {
          bar.classList.add('is-open');
          if (topbar) topbar.classList.add('is-search-open');
          if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
        }
        inputEl.focus();
      }
    });
  }

  function updateActiveNav(routeKey) {
    var links = document.querySelectorAll('[data-nav-route]');
    for (var i = 0; i < links.length; i++) {
      var isMatch = links[i].getAttribute('data-nav-route') === routeKey;
      links[i].classList.toggle('is-active', isMatch);
      if (isMatch) {
        links[i].setAttribute('aria-current', 'page');
      } else {
        links[i].removeAttribute('aria-current');
      }
    }
  }

  function openDrawer() {
    var drawer = document.getElementById('mobile-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    var toggle = document.querySelector('[data-menu-toggle]');
    if (!drawer || !backdrop) return;
    drawer.hidden = false;
    backdrop.classList.add('is-open');
    requestAnimationFrame(function () {
      drawer.classList.add('is-open');
    });
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    var closeBtn = document.getElementById('drawer-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    var drawer = document.getElementById('mobile-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    var toggle = document.querySelector('[data-menu-toggle]');
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.hidden = true;
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  function renderFutureModalContent() {
    var listEl = document.getElementById('future-modal-list');
    if (!listEl) return;
    var items = NetLab.FUTURE_FEATURES || [];
    listEl.innerHTML = items
      .map(function (item) {
        return (
          '<div class="future-item">' +
          '<div class="future-item-head">' +
          icon(item.icon || 'lock', 'nl-icon-sm') +
          '<span>' + esc(item.title) + '</span>' +
          '<span class="badge badge-planned" style="margin-left:auto;">' + esc(item.phase) + '</span>' +
          '</div>' +
          '<p>' + esc(item.desc) + '</p>' +
          '</div>'
        );
      })
      .join('');
  }

  function openFutureModal() {
    var modal = document.getElementById('future-modal');
    if (!modal) return;
    lastFocusedBeforeModal = document.activeElement;
    renderFutureModalContent();
    modal.hidden = false;
    var closeBtn = document.getElementById('future-modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeFutureModal() {
    var modal = document.getElementById('future-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
    lastFocusedBeforeModal = null;
  }

  function setupGlobalListeners() {
    document.addEventListener('click', function (evt) {
      var target = evt.target;
      if (!target || !target.closest) return;

      if (target.closest('[data-theme-toggle]')) {
        NetLab.toggleTheme();
        return;
      }

      if (target.closest('[data-menu-toggle]')) {
        var drawer = document.getElementById('mobile-drawer');
        if (drawer && !drawer.hidden) {
          closeDrawer();
        } else {
          openDrawer();
        }
        return;
      }

      if (target.closest('#drawer-close-btn') || target.closest('#drawer-backdrop')) {
        closeDrawer();
        return;
      }

      if (target.closest('[data-drawer-link]')) {
        closeDrawer();
      }

      if (target.closest('[data-future-trigger]')) {
        openFutureModal();
        return;
      }

      if (
        target.closest('#future-modal-close') ||
        target.closest('#future-modal-ok') ||
        target === document.getElementById('future-modal')
      ) {
        closeFutureModal();
        return;
      }

      if (target.closest('#future-modal-guide-link')) {
        closeFutureModal();
      }
    });

    document.addEventListener('keydown', function (evt) {
      if (evt.key === 'Escape') {
        var modal = document.getElementById('future-modal');
        if (modal && !modal.hidden) {
          closeFutureModal();
          return;
        }
        var drawer = document.getElementById('mobile-drawer');
        if (drawer && !drawer.hidden) {
          closeDrawer();
        }
      }
    });
  }

  /* ========================================================================
     View 1: #/home — Guided Unit-Grouped Course Hub (Scales cleanly 1..17)
     ======================================================================== */
  function renderHomeView(container, ctx) {
    var meta = NetLab.COURSE_META;
    var highlights = NetLab.DEMO_HIGHLIGHTS || [];
    var units = NetLab.UNITS || [];
    var weeks = NetLab.WEEKS || [];
    var futureItems = NetLab.FUTURE_FEATURES || [];
    var signal = ctx && ctx.signal;

    document.title = meta.code + ' ' + meta.titleTh + ' | สื่อการสอนอีเลิร์นนิง';

    var firstLiveId = highlights.length ? highlights[0].id : 'w04';
    var firstLiveLabel = highlights.length ? highlights[0].weekLabel : 'สัปดาห์ที่ 4';

    function renderLessonGroupsHtml() {
      var activeUnits = homeUnitFilter === 'all'
        ? units
        : units.filter(function (u) { return String(u.id) === homeUnitFilter; });

      var blocks = activeUnits
        .map(function (u) {
          var unitCards = highlights.filter(function (h) { return h.unitId === u.id; });
          if (!unitCards.length) return '';
          var cardsHtml = unitCards
            .map(function (item) {
              var isComplete = NetLab.progress && typeof NetLab.progress.isLessonComplete === 'function'
                ? NetLab.progress.isLessonComplete(item.id)
                : false;
              var progressBadgeHtml = isComplete
                ? '<span class="badge badge-demo progress-badge is-complete" data-testid="progress-badge-' + esc(item.id) + '">' + icon('check-circle', 'nl-icon-sm') + '<span>✓ เรียนแล้ว</span></span>'
                : '';
              return (
                '<article class="lesson-card unit-accent-u' + esc(u.id) + '" data-testid="lesson-card-' + esc(item.id) + '">' +
                '  <div class="lesson-card-head">' +
                '    <div class="lesson-week-stamp">' +
                '      <span class="lesson-week-icon">' + icon(item.icon, 'nl-icon') + '</span>' +
                '      <span class="lesson-week-text">' + esc(item.shortWeek || item.weekLabel) + '</span>' +
                '    </div>' +
                '    <div class="lesson-head-right">' +
                progressBadgeHtml +
                '      <span class="lesson-unit-meta">' + esc(item.weekLabel) + '</span>' +
                '    </div>' +
                '  </div>' +
                '  <div class="lesson-card-body">' +
                '    <h3 class="lesson-card-title">' + esc(item.title) + '</h3>' +
                '    <p class="lesson-card-desc">' + esc(item.desc) + '</p>' +
                '  </div>' +
                '  <div class="lesson-card-footer">' +
                '    <a href="#/unit/' + esc(item.id) + '/lab" class="btn btn-primary lesson-main-cta">' +
                icon('flask', 'nl-icon-sm') + '<span>เข้าเล่นกิจกรรมทดลอง</span>' + icon('arrow-right', 'nl-icon-sm') +
                '    </a>' +
                '    <div class="lesson-sub-links">' +
                '      <a href="#/unit/' + esc(item.id) + '/slides" class="lesson-sub-link">' +
                icon('slides', 'nl-icon-sm') + '<span>สไลด์เนื้อหา</span></a>' +
                '      <a href="#/unit/' + esc(item.id) + '/study" class="lesson-sub-link">' +
                icon('book', 'nl-icon-sm') + '<span>ใบเนื้อหา / ใบงาน</span></a>' +
                '    </div>' +
                '  </div>' +
                '</article>'
              );
            })
            .join('');

          return (
            '<div class="unit-group-block">' +
            '  <div class="unit-group-header unit-accent-u' + esc(u.id) + '">' +
            '    <div class="unit-group-title-wrap">' +
            '      <span class="unit-group-badge">' + esc(u.code) + '</span>' +
            '      <h3 class="unit-group-title">' + esc(u.title) + '</h3>' +
            '    </div>' +
            '    <span class="unit-group-meta">สัปดาห์ที่ ' + esc(u.weeks[0]) + '–' + esc(u.weeks[u.weeks.length - 1]) + ' • พร้อมใช้งาน ' + unitCards.length + ' บทเรียน</span>' +
            '  </div>' +
            '  <div class="lesson-cards-grid">' + cardsHtml + '</div>' +
            '</div>'
          );
        })
        .filter(Boolean)
        .join('');

      if (!blocks) {
        return '<div class="card"><p style="color: var(--ink-muted);">บทเรียนในหน่วยนี้กำลังจัดเตรียมในเวอร์ชันถัดไป กรุณาดูตารางแผน 17 สัปดาห์</p></div>';
      }
      return blocks;
    }

    var unitTabBtnsHtml = ['<button type="button" class="home-unit-tab' + (homeUnitFilter === 'all' ? ' is-active' : '') + '" data-home-unit="all">ทุกหน่วย (' + highlights.length + ' บท)</button>']
      .concat(
        units.map(function (u) {
          var cnt = highlights.filter(function (h) { return h.unitId === u.id; }).length;
          if (!cnt) return '';
          var active = homeUnitFilter === String(u.id) ? ' is-active' : '';
          return '<button type="button" class="home-unit-tab' + active + '" data-home-unit="' + esc(u.id) + '">' + esc(u.code) + ' (' + cnt + ')</button>';
        }).filter(Boolean)
      )
      .join('');

    var unitOverviewHtml = units
      .map(function (u) {
        var liveInUnit = weeks.some(function (w) { return w.unitId === u.id && w.status === 'demo'; });
        return (
          '<a href="#/roadmap" class="unit-mini-pill' + (liveInUnit ? ' has-demo' : '') + '">' +
          '  <span class="unit-mini-dot" aria-hidden="true"></span>' +
          '  <span class="unit-mini-code">' + esc(u.code) + '</span>' +
          '  <span class="unit-mini-weeks">ส.' + esc(u.weeks[0]) + '–' + esc(u.weeks[u.weeks.length - 1]) + '</span>' +
          '</a>'
        );
      })
      .join('');

    var futureChipsHtml = futureItems
      .slice(0, 3)
      .map(function (item) {
        return (
          '<span class="future-chip">' +
          icon(item.icon, 'nl-icon-sm') +
          '<span>' + esc(item.title.split('(')[0].trim()) + '</span>' +
          '</span>'
        );
      })
      .join('');

    var courseSummary = NetLab.progress && typeof NetLab.progress.getCourseSummary === 'function'
      ? NetLab.progress.getCourseSummary()
      : { completedWeeks: 0, totalWeeks: 17, pct: 0 };

    container.innerHTML =
      '<div class="container" id="home-root">' +
      '  <section class="hero hero-guided" aria-labelledby="hero-heading">' +
      '    <div class="hero-grid">' +
      '      <div class="hero-copy">' +
      '        <div class="hero-badge-row">' +
      '          <span class="badge badge-primary">' + icon('compass', 'nl-icon-sm') + '<span>' + esc(meta.code) + ' • ' + esc(meta.level) + '</span></span>' +
      '          <span class="badge badge-demo">' + icon('check-circle', 'nl-icon-sm') + '<span>เปิดใช้งาน ' + highlights.length + ' บทเรียนแล้ว ไม่ต้องล็อกอิน</span></span>' +
      '          <span class="badge badge-accent" data-testid="home-progress-summary">' + icon('award', 'nl-icon-sm') + '<span>ความคืบหน้าเครื่องนี้: ' + courseSummary.completedWeeks + ' / ' + courseSummary.totalWeeks + ' สัปดาห์</span></span>' +
      '        </div>' +
      '        <h1 id="hero-heading" class="hero-heading">เลือกบทเรียนแล้วเริ่มทดลองได้ทันที</h1>' +
      '        <p class="hero-lead">' +
      '          สื่อการสอนอีเลิร์นนิงรายวิชาเครือข่ายคอมพิวเตอร์ รวมห้องแล็บโต้ตอบ สไลด์เนื้อหา ใบงาน และคู่มือปฏิบัติการจริงไว้ในที่เดียว' +
      '        </p>' +
      '        <div class="hero-cta-row">' +
      '          <a href="#/unit/' + esc(firstLiveId) + '/lab" class="btn btn-primary hero-primary-cta">' +
      icon('flask', 'nl-icon-sm') + '<span>เริ่มเรียนทันที (' + esc(firstLiveLabel) + ')</span>' + icon('arrow-right', 'nl-icon-sm') + '</a>' +
      '          <a href="#/glossary" class="btn btn-secondary">' +
      icon('book', 'nl-icon-sm') + '<span>คลังคำศัพท์ &amp; Flashcards</span></a>' +
      '          <a href="#/teacher-guide" class="btn btn-ghost">' +
      icon('users', 'nl-icon-sm') + '<span>คู่มือครู &amp; สถานะ</span></a>' +
      '        </div>' +
      '        <div class="local-notice-banner" style="margin-top: 14px;" data-testid="home-local-notice">' +
      icon('info', 'nl-icon-sm') +
      '          <span>บันทึกสถานะเฉพาะบนเบราว์เซอร์เครื่องนี้เท่านั้น (Local-Only — ไม่ใช้ระบบ Login หรือฐานข้อมูลหลังบ้าน)</span>' +
      '        </div>' +
      '      </div>' +
      '      <aside class="quick-steps-card" aria-label="วิธีใช้งานเว็บใน 3 ขั้นตอน">' +
      '        <div class="quick-steps-title">เริ่มใช้งานง่ายๆ ใน 3 ขั้นตอน</div>' +
      '        <ol class="quick-steps-list">' +
      '          <li>' +
      '            <span class="step-dot">1</span>' +
      '            <div><strong>เลือกหน่วยหรือสัปดาห์ด้านล่าง</strong><span>แยกหมวดหมู่ตามหน่วยการเรียนไม่ลายตา</span></div>' +
      '          </li>' +
      '          <li>' +
      '            <span class="step-dot">2</span>' +
      '            <div><strong>กดทดลองเล่นในห้องแล็บ</strong><span>ปรับสวิตช์ ต่อสาย รันคำสั่ง CLI หรือตั้งกฎ Firewall</span></div>' +
      '          </li>' +
      '          <li>' +
      '            <span class="step-dot">3</span>' +
      '            <div><strong>งงตรงไหน กดดูสไลด์หรือใบงานได้เลย</strong><span>สลับแท็บอ่านทบทวนและตรวจคำตอบในหน้าเดียวกัน</span></div>' +
      '          </li>' +
      '        </ol>' +
      '      </aside>' +
      '    </div>' +
      '  </section>' +

      '  <section class="page-section lessons-focal" aria-labelledby="demo-units-heading">' +
      '    <div class="section-header">' +
      '      <div>' +
      '        <h2 id="demo-units-heading" class="section-title">เลือกบทเรียนที่พร้อมใช้งาน (' + highlights.length + ' บทเรียน)</h2>' +
      '        <p class="section-subtitle">กดกรองตามหน่วยการเรียนรู้ด้านล่าง แล้วกดปุ่มเข้าเล่นกิจกรรม สไลด์ หรือใบงานได้ทันที</p>' +
      '      </div>' +
      '      <a href="#/roadmap" class="btn btn-ghost btn-sm">' + icon('layers', 'nl-icon-sm') + '<span>ดูครบทั้ง 17 สัปดาห์</span></a>' +
      '    </div>' +
      '    <div class="home-unit-tabs" role="group" aria-label="เลือกดูบทเรียนตามหน่วย">' + unitTabBtnsHtml + '</div>' +
      '    <div class="unit-groups-stack" id="home-unit-groups">' + renderLessonGroupsHtml() + '</div>' +
      '  </section>' +

      '  <section class="page-section" aria-label="ภาพรวมโครงสร้างหลักสูตร 6 หน่วย">' +
      '    <div class="course-strip">' +
      '      <div class="course-strip-head">' +
      '        <div>' +
      '          <strong class="course-strip-title">ภาพรวมหลักสูตรครบ 6 หน่วยการเรียนรู้ (17 สัปดาห์ • 72 ชม.)</strong>' +
      '          <span class="course-strip-note">จุดสีเขียว = มีบทเรียนพร้อมทดลองใช้งานจริงแล้ว</span>' +
      '        </div>' +
      '        <a href="#/demo-guide" class="btn btn-ghost btn-sm">' + icon('info', 'nl-icon-sm') + '<span>สรุปเทียบแผนกับเดโม</span></a>' +
      '      </div>' +
      '      <div class="unit-mini-row">' + unitOverviewHtml + '</div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="page-section" aria-labelledby="future-plan-heading">' +
      '    <div class="future-notice-bar" id="future-plan-notice" data-testid="future-plan-notice">' +
      '      <div class="future-notice-top">' +
      '        <div class="future-notice-copy">' +
      '          <span class="badge badge-planned">' + icon('lock', 'nl-icon-sm') + '<span>แผนพัฒนาเฟส 2</span></span>' +
      '          <div>' +
      '            <h2 id="future-plan-heading" class="future-bar-title">ระบบล็อกอินและการเก็บคะแนนผู้เรียน ยังไม่เปิดใช้งานในเวอร์ชันนี้</h2>' +
      '            <p class="future-bar-desc">ปัจจุบันเน้นให้เนื้อหาภายใน สไลด์ ใบงาน และห้องแล็บสมบูรณ์พร้อมใช้งานจริงก่อน ส่วนระบบบัญชีและหลังบ้านจะพัฒนาต่อเป็นลำดับถัดไป</p>' +
      '          </div>' +
      '        </div>' +
      '        <button type="button" class="btn btn-ghost btn-sm" data-future-trigger aria-haspopup="dialog">' + icon('info', 'nl-icon-sm') + '<span>ดูรายละเอียดเฟส 2</span></button>' +
      '      </div>' +
      '      <div class="future-chips-row">' + futureChipsHtml + '</div>' +
      '    </div>' +
      '  </section>' +
      '</div>';

    var rootEl = container.querySelector('#home-root') || container;
    var groupsEl = container.querySelector('#home-unit-groups');
    var listenerOpts = signal ? { signal: signal } : false;
    rootEl.addEventListener('click', function (evt) {
      var tab = evt.target && evt.target.closest ? evt.target.closest('[data-home-unit]') : null;
      if (!tab) return;
      homeUnitFilter = tab.getAttribute('data-home-unit') || 'all';
      var tabs = rootEl.querySelectorAll('[data-home-unit]');
      for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.toggle('is-active', tabs[i].getAttribute('data-home-unit') === homeUnitFilter);
      }
      if (groupsEl) {
        groupsEl.innerHTML = renderLessonGroupsHtml();
      }
    }, listenerOpts);
  }

  /* ========================================================================
     View 2: #/roadmap — Filterable 17-Week Curriculum Roadmap
     ======================================================================== */
  function renderRoadmapView(container, ctx) {
    var meta = NetLab.COURSE_META;
    var units = NetLab.UNITS || [];
    var weeks = NetLab.WEEKS || [];
    var signal = ctx && ctx.signal;

    document.title = 'แผนการสอน 17 สัปดาห์ | ' + meta.code + ' ' + meta.titleTh;

    function getUnitName(unitId) {
      for (var i = 0; i < units.length; i++) {
        if (units[i].id === unitId) return units[i].code + ': ' + units[i].title;
      }
      return 'หน่วยที่ ' + unitId;
    }

    function filterWeeks() {
      var q = roadmapState.query.trim().toLowerCase();
      return weeks.filter(function (w) {
        if (roadmapState.unit !== 'all' && String(w.unitId) !== roadmapState.unit) return false;
        if (roadmapState.status !== 'all' && w.status !== roadmapState.status) return false;
        if (q) {
          var hay = (
            'สัปดาห์ที่ ' + w.week + ' ' + w.title + ' ' + w.objectives + ' ' + w.assets + ' ' + w.plannedActivity
          ).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });
    }

    function renderRows() {
      var listEl = container.querySelector('[data-testid="roadmap-list"]');
      var countEl = container.querySelector('#roadmap-count');
      if (!listEl) return;

      var matched = filterWeeks();
      if (countEl) {
        countEl.textContent = 'แสดง ' + matched.length + ' จาก ' + weeks.length + ' สัปดาห์ (+ สัปดาห์ที่ 18 สอบปลายภาค)';
      }

      if (matched.length === 0) {
        listEl.innerHTML =
          '<div class="card" style="text-align: center;">' +
          '  <p style="color: var(--ink-muted);">ไม่พบสัปดาห์ที่ตรงกับเงื่อนไขการค้นหา: <strong>' + esc(roadmapState.query) + '</strong></p>' +
          '  <button type="button" class="btn btn-secondary btn-sm" id="roadmap-clear-btn" style="margin-top: 12px;">ล้างตัวกรองทั้งหมด</button>' +
          '</div>';
        return;
      }

      listEl.innerHTML = matched
        .map(function (w) {
          var isDemo = w.status === 'demo' && w.demoUnitId;
          var isComplete = isDemo && NetLab.progress && typeof NetLab.progress.isLessonComplete === 'function'
            ? NetLab.progress.isLessonComplete(w.demoUnitId)
            : false;
          var progressBadge = isComplete
            ? '<span class="badge badge-demo progress-badge is-complete" data-testid="roadmap-progress-' + esc(w.demoUnitId) + '">' + icon('check-circle', 'nl-icon-sm') + '<span>✓ เรียนแล้ว</span></span>'
            : '';
          var statusBadge = isDemo
            ? '<span class="badge badge-demo">' + icon('check-circle', 'nl-icon-sm') + '<span>เปิดให้ทดลองแล้ว (' + esc(w.releaseTarget) + ')</span></span>'
            : '<span class="badge badge-planned">' + icon('clock', 'nl-icon-sm') + '<span>อยู่ในแผนพัฒนา (' + esc(w.releaseTarget) + ')</span></span>';

          var actionHtml = isDemo
            ? '<a href="#/unit/' + esc(w.demoUnitId) + '/lab" class="btn btn-primary btn-sm">' +
              icon('flask', 'nl-icon-sm') + '<span>เปิดห้องทดลอง</span></a>' +
              '<a href="#/unit/' + esc(w.demoUnitId) + '/slides" class="btn btn-ghost btn-sm">' +
              icon('slides', 'nl-icon-sm') + '<span>สไลด์และใบงาน</span></a>'
            : '<span class="badge">เตรียมพัฒนาใน ' + esc(w.releaseTarget) + '</span>' +
              '<a href="#/unit/w' + (w.week < 10 ? '0' + w.week : w.week) + '/lab" class="btn btn-ghost btn-sm">ดูรายละเอียดแผน</a>';

          return (
            '<article class="roadmap-card ' + (isDemo ? 'is-demo unit-accent-' + esc(w.demoUnitId) : 'is-planned') + '">' +
            '  <div class="roadmap-week-badge">' +
            '    <span class="roadmap-week-num">' + esc(w.week) + '</span>' +
            '    <span class="roadmap-week-lbl">สัปดาห์</span>' +
            '  </div>' +
            '  <div class="roadmap-body">' +
            '    <div class="roadmap-meta">' +
            '      <span class="badge badge-unit">' + esc(getUnitName(w.unitId)) + '</span>' +
            statusBadge +
            progressBadge +
            '    </div>' +
            '    <h3 class="roadmap-title">' + esc(w.title) + '</h3>' +
            '    <p class="roadmap-detail"><strong>กิจกรรมโต้ตอบ:</strong> ' + esc(w.plannedActivity) + '</p>' +
            '    <p class="roadmap-detail roadmap-detail-sub">' + esc(w.assets) + '</p>' +
            '  </div>' +
            '  <div class="roadmap-actions">' + actionHtml + '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    var unitChips = ['<button type="button" class="filter-chip' + (roadmapState.unit === 'all' ? ' is-active' : '') + '" data-unit-filter="all">ทุกหน่วย (1-6)</button>']
      .concat(
        units.map(function (u) {
          var active = roadmapState.unit === String(u.id) ? ' is-active' : '';
          return '<button type="button" class="filter-chip' + active + '" data-unit-filter="' + esc(u.id) + '">' + esc(u.code) + '</button>';
        })
      )
      .join('');

    container.innerHTML =
      '<div class="container" id="roadmap-root">' +
      '  <section class="page-header-card">' +
      '    <span class="badge badge-primary">ประมวลรายวิชา 21900-1005 (72 ชั่วโมง: ทฤษฎี 18 ชม. + ปฏิบัติ 54 ชม.)</span>' +
      '    <h1 class="page-title" style="margin-top: 10px;">แผนการพัฒนาสื่อการสอนครบทั้ง 17 สัปดาห์ (6 หน่วยการเรียนรู้)</h1>' +
      '    <p class="section-subtitle">แสดงความเชื่อมโยงระหว่างแผนทฤษฎี สไลด์สอน ใบเนื้อหา ใบงาน และกิจกรรมโต้ตอบ — ปัจจุบันเปิดใช้งานครบทั้ง 17 สัปดาห์ (หน่วยที่ 1–6) แล้ว</p>' +
      '  </section>' +

      '  <section class="filter-panel" aria-label="ตัวกรองแผนการสอน">' +
      '    <div class="filter-row">' +
      '      <div class="filter-chips" role="group" aria-label="กรองตามหน่วยการเรียนรู้">' + unitChips + '</div>' +
      '      <div class="search-box">' +
      '        <span class="search-box-icon">' + icon('search', 'nl-icon-sm') + '</span>' +
      '        <input type="search" class="form-input" id="roadmap-search-input" placeholder="ค้นหาหัวข้อ สัปดาห์ หรือคำสำคัญ..." value="' + esc(roadmapState.query) + '" aria-label="ค้นหาในแผนการสอน" />' +
      '      </div>' +
      '    </div>' +
      '    <div class="filter-row">' +
      '      <div class="filter-chips" role="group" aria-label="กรองตามสถานะการพัฒนา">' +
      '        <button type="button" class="filter-chip' + (roadmapState.status === 'all' ? ' is-active' : '') + '" data-status-filter="all">ทั้งหมด (17 สัปดาห์)</button>' +
      '        <button type="button" class="filter-chip' + (roadmapState.status === 'demo' ? ' is-active' : '') + '" data-status-filter="demo">เปิดให้ทดลองใช้งานจริง (ครบ 17 สัปดาห์)</button>' +
      '        <button type="button" class="filter-chip' + (roadmapState.status === 'planned' ? ' is-active' : '') + '" data-status-filter="planned">รอพัฒนาเพิ่มเติม</button>' +
      '      </div>' +
      '      <span id="roadmap-count" style="font-size: var(--text-xs); color: var(--ink-muted); font-weight: 600;"></span>' +
      '    </div>' +
      '  </section>' +

      '  <section class="roadmap-list" data-testid="roadmap-list" aria-label="รายการแผนการสอนรายสัปดาห์"></section>' +

      '  <section class="page-section">' +
      '    <div class="card-muted" style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; align-items: center;">' +
      '      <div>' +
      '        <strong>สัปดาห์ที่ 18: การสอบปลายภาคและการประเมินสมรรถนะรายวิชา</strong>' +
      '        <p style="font-size: var(--text-sm); color: var(--ink-muted); margin-top: 4px;">ทฤษฎี 1 ชั่วโมง + ปฏิบัติ 3 ชั่วโมง ประเมินผลรวมหน่วยที่ 1 ถึง 6 (ยังไม่เปิดโหมดสอบในเวอร์ชันนี้ — เตรียมเชื่อมพร้อมระบบล็อกอินและคลังคะแนนในเฟส 2)</p>' +
      '      </div>' +
      '      <a href="#/demo-guide" class="btn btn-secondary btn-sm">ดูสรุปความก้าวหน้าล่าสุด v2.6.0</a>' +
      '    </div>' +
      '  </section>' +
      '</div>';

    var rootEl = container.querySelector('#roadmap-root') || container;
    renderRows();

    function syncFilterChips() {
      var allUnitBtns = rootEl.querySelectorAll('[data-unit-filter]');
      for (var i = 0; i < allUnitBtns.length; i++) {
        allUnitBtns[i].classList.toggle('is-active', allUnitBtns[i].getAttribute('data-unit-filter') === roadmapState.unit);
      }
      var allStatusBtns = rootEl.querySelectorAll('[data-status-filter]');
      for (var j = 0; j < allStatusBtns.length; j++) {
        allStatusBtns[j].classList.toggle('is-active', allStatusBtns[j].getAttribute('data-status-filter') === roadmapState.status);
      }
    }

    var listenerOpts = signal ? { signal: signal } : false;

    rootEl.addEventListener('click', function (evt) {
      var unitBtn = evt.target.closest('[data-unit-filter]');
      if (unitBtn) {
        roadmapState.unit = unitBtn.getAttribute('data-unit-filter') || 'all';
        syncFilterChips();
        renderRows();
        return;
      }

      var statusBtn = evt.target.closest('[data-status-filter]');
      if (statusBtn) {
        roadmapState.status = statusBtn.getAttribute('data-status-filter') || 'all';
        syncFilterChips();
        renderRows();
        return;
      }

      if (evt.target.closest('#roadmap-clear-btn')) {
        roadmapState.unit = 'all';
        roadmapState.status = 'all';
        roadmapState.query = '';
        var clearSearchInput = rootEl.querySelector('#roadmap-search-input');
        if (clearSearchInput) clearSearchInput.value = '';
        syncFilterChips();
        renderRows();
      }
    }, listenerOpts);

    var searchInput = rootEl.querySelector('#roadmap-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        roadmapState.query = searchInput.value;
        renderRows();
      }, listenerOpts);
    }
  }

  /* ========================================================================
     View 3: #/demo-guide — What Demo v2.0 Implemented vs Full Plan
     ======================================================================== */
  function renderDemoGuideView(container) {
    var meta = NetLab.COURSE_META;
    document.title = 'สรุปเวอร์ชัน v2.6.0 | ' + meta.code + ' ' + meta.titleTh;

    container.innerHTML =
      '<div class="container" data-testid="demo-guide-view">' +
      '  <section class="page-header-card">' +
      '    <span class="badge badge-demo">สรุปวิวัฒนาการระบบเทียบแผนพัฒนาครบ 17 สัปดาห์ (ระยะ A)</span>' +
      '    <h1 class="page-title" style="margin-top: 10px;">ความก้าวหน้าจาก v1.0.0 สู่แพลตฟอร์มอีเลิร์นนิงระยะ A (v2.6.0)</h1>' +
      '    <p class="section-subtitle">ตารางด้านล่างสรุปผลต่อยอดจากเว็บไซต์เดิม (v1.0.0) จนถึงเวอร์ชันปัจจุบัน (v2.6.0) ที่ครบ 17 สัปดาห์ พร้อมคู่มือปฏิบัติการจริง ไดอะแกรม SVG คลังคำศัพท์ และสถานะเฉพาะเครื่อง และส่วนที่วางแผนไว้ในเฟส 2 (v3.0.0)</p>' +
      '  </section>' +

      '  <section class="card">' +
      '    <h2 class="section-title" style="margin-bottom: 16px;">ตารางเปรียบเทียบ v1.0.0 เดิม • v2.6.0 ปัจจุบัน • แผนเฟส 2</h2>' +
      '    <div class="table-scroll">' +
      '      <table class="data-table">' +
      '        <thead>' +
      '          <tr>' +
      '            <th>องค์ประกอบในแผนพัฒนา</th>' +
      '            <th>เว็บไซต์เดิม (v1.0.0)</th>' +
      '            <th>สิ่งที่พัฒนาจริงถึงปัจจุบัน (v2.6.0)</th>' +
      '            <th>แผนพัฒนาต่อในเฟส 2 (v3.0.0)</th>' +
      '          </tr>' +
      '        </thead>' +
      '        <tbody>' +
      '          <tr>' +
      '            <td><strong>โครงสร้างเว็บอีเลิร์นนิงและ UI/UX</strong></td>' +
      '            <td>พอร์ทัลรวม 4 แล็บ (Theme ไม่เท่ากันทุกหน้า และบางตารางล้นบนมือถือ)</td>' +
      '            <td>ระบบสี Crisp Academic Studio (สว่าง/มืดคมชัด 4 ระดับ), Topbar Global Search, Smart Unit Switcher, เมนูมือถือ ไร้การล้นกรอบ</td>' +
      '            <td>ปรับแต่ง Dashboard แยกบทบาทผู้เรียนกับครูผู้สอน</td>' +
      '          </tr>' +
      '          <tr>' +
      '            <td><strong>ความครอบคลุม 17 สัปดาห์ (6 หน่วย) &amp; เสาปฏิบัติการ</strong></td>' +
      '            <td>มีเฉพาะสัปดาห์ 8, 9-10, 13, 15</td>' +
      '            <td><strong>ครบ 100% ทั้ง 17 สัปดาห์ (w01–w17)</strong> มีห้องแล็บโต้ตอบ + เสาเสริม <strong>คู่มือปฏิบัติการ &amp; Rubric</strong> พร้อม Checklist ครบทุกสัปดาห์</td>' +
      '            <td>เชื่อมโหมดสอบปลายภาค (สัปดาห์ที่ 18) และชุด Pre/Post-test เฉพาะกิจ</td>' +
      '          </tr>' +
      '          <tr>' +
      '            <td><strong>สไลด์ ไดอะแกรม SVG คลังคำศัพท์ และใบงาน</strong></td>' +
      '            <td>ยังไม่มี</td>' +
      '            <td>มีครบทั้ง <strong>17 สัปดาห์</strong> เสริมไดอะแกรม SVG 9 ภาพ, <strong>คลังคำศัพท์ &amp; Flashcards 48 คำ</strong>, และใบงานตรวจคะแนนพร้อมเฉลยทันที</td>' +
      '            <td>บันทึกเวลาการอ่านและคะแนนรายสัปดาห์ลงฐานข้อมูลอัตโนมัติ</td>' +
      '          </tr>' +
      '          <tr>' +
      '            <td><strong>ความปลอดภัยในห้องเรียน &amp; หน้าคู่มือครู</strong></td>' +
      '            <td>ไม่มี</td>' +
      '            <td>บล็อก F12 / Ctrl+Shift+I / คลิกขวา Inspect คืนค่าคะแนนอัตโนมัติ + หน้า <strong>คู่มือครู &amp; สถานะเฉพาะเครื่อง</strong> พร้อมแผงควบคุมแบบล็อกป้องกันหน้าจอโปรเจกเตอร์</td>' +
      '            <td>ย้ายเฉลยและการตรวจคะแนนไปประมวลผลบน Backend เพื่อป้องกัน 100%</td>' +
      '          </tr>' +
      '          <tr>' +
      '            <td><strong>ระบบล็อกอินและการเก็บข้อมูล (R3/R5)</strong></td>' +
      '            <td>ไม่มี</td>' +
      '            <td><strong>เก็บสถานะเฉพาะเครื่อง (Local-Only)</strong> โดยไม่ติดกำแพง Login เพื่อให้ใช้งานในห้องเรียนได้ทันที</td>' +
      '            <td>v3.0.0: Login/SSO ผู้เรียน, โปรไฟล์, เก็บคะแนนและแดชบอร์ดวิจัยในชั้นเรียน (CAR)</td>' +
      '          </tr>' +
      '        </tbody>' +
      '      </table>' +
      '    </div>' +
      '  </section>' +

      '  <section class="page-section">' +
      '    <div class="lab-grid-2">' +
      '      <article class="card">' +
      '        <span class="badge badge-demo">ครบทั้ง 6 หน่วยการเรียนรู้</span>' +
      '        <h2 style="margin-top: 10px; font-size: var(--text-xl);">ทางเข้าด่วนเริ่มต้นแต่ละหน่วย (v2.6.0)</h2>' +
      '        <div style="display: grid; gap: 10px; margin-top: 14px;">' +
      '          <a href="#/unit/w01/lab" class="btn btn-primary btn-wrap">หน่วยที่ 1 (ส.1–3): พื้นฐานสื่อสาร, PAN–WAN, P2P/Client-Server</a>' +
      '          <a href="#/unit/w04/lab" class="btn btn-secondary btn-wrap">หน่วยที่ 2 (ส.4–6): OSI 7 Layers, เข้าหัวสาย T568A/B, อุปกรณ์ &amp; AP</a>' +
      '          <a href="#/unit/w07/lab" class="btn btn-secondary btn-wrap">หน่วยที่ 3 (ส.7–10): TCP/IP, Binary &amp; Subnet, IPv6 &amp; CLI, Tickets</a>' +
      '          <a href="#/unit/w11/lab" class="btn btn-secondary btn-wrap">หน่วยที่ 4 (ส.11–13): NOS &amp; VM, chmod &amp; NTFS, DHCP &amp; DNS</a>' +
      '          <a href="#/unit/w14/lab" class="btn btn-secondary btn-wrap">หน่วยที่ 5 (ส.14–15): SOHO &amp; Packet Tracer, Firewall &amp; Phishing</a>' +
      '          <a href="#/unit/w16/lab" class="btn btn-secondary btn-wrap">หน่วยที่ 6 (ส.16–17): Search &amp; Cloud 3-2-1, พ.ร.บ.คอมฯ &amp; จรรยาบรรณ</a>' +
      '        </div>' +
      '      </article>' +
      '      <article class="card">' +
      '        <span class="badge badge-planned">การเก็บรักษาโค้ดเดิมและการแยกเวอร์ชัน (R5)</span>' +
      '        <h2 style="margin-top: 10px; font-size: var(--text-xl);">สายเวอร์ชันบน GitHub</h2>' +
      '        <p style="color: var(--ink-muted); font-size: var(--text-sm); margin-top: 10px;">' +
      '          แยกเก็บครบทุกช่วงตั้งแต่ <code>v1.0.0-original</code> (ใน <code>archive/v1.0-original/</code>), <code>v2.0.0-demo</code>, <code>v2.1.0-demo</code> (UX/Dark Mode), <code>v2.2.0-demo</code> (กัน F12), <code>v2.3.0</code> (หน่วย 1–2), <code>v2.4.0</code> (หน่วย 3–4), <code>v2.5.0</code> (ครบ 17 สัปดาห์), จนถึง <code>v2.6.0</code> (ระยะ A: คู่มือปฏิบัติการ SVG คลังคำศัพท์ และสถานะเฉพาะเครื่อง) พร้อม Patch Notes ครบทุกเวอร์ชัน' +
      '        </p>' +
      '        <div style="margin-top: 16px; display: flex; flex-wrap: wrap; gap: 8px;">' +
      '          <a href="#/roadmap" class="btn btn-ghost">กลับไปดูแผน 17 สัปดาห์</a>' +
      '          <a href="#/glossary" class="btn btn-ghost">ไปที่คลังคำศัพท์</a>' +
      '          <a href="#/teacher-guide" class="btn btn-ghost">ไปที่คู่มือครู &amp; สถานะ</a>' +
      '          <a href="#/home" class="btn btn-ghost">กลับหน้าหลัก</a>' +
      '        </div>' +
      '      </article>' +
      '    </div>' +
      '  </section>' +
      '</div>';
  }

  /* ========================================================================
     View 4: Planned Unit / Invalid Route Fallback
     ======================================================================== */
  function renderPlannedFallback(container, unitId) {
    var weeks = NetLab.WEEKS || [];
    var matchedWeek = null;
    var numericWeek = /^w(\d{1,2})$/i.exec(unitId || '');
    if (numericWeek) {
      var num = parseInt(numericWeek[1], 10);
      for (var i = 0; i < weeks.length; i++) {
        if (weeks[i].week === num) {
          matchedWeek = weeks[i];
          break;
        }
      }
    }

    document.title = (matchedWeek ? 'สัปดาห์ที่ ' + matchedWeek.week : 'ไม่พบหน้านี้') + ' | ' + NetLab.COURSE_META.code;

    var titleText = matchedWeek
      ? 'หน่วยการเรียนนี้ยังอยู่ในแผนพัฒนา (สัปดาห์ที่ ' + matchedWeek.week + ')'
      : 'ไม่พบหน่วยการเรียนหรือหน้าที่ร้องขอ';
    var descText = matchedWeek
      ? 'หัวข้อ "' + matchedWeek.title + '" อยู่ในแผนขยายผล (' + matchedWeek.releaseTarget + ') — กิจกรรมตามแผน: ' + matchedWeek.plannedActivity
      : 'เส้นทางที่เปิดไม่ตรงกับบทเรียนในหลักสูตร 17 สัปดาห์ (หรือเป็นส่วนสอบปลายภาคสัปดาห์ที่ 18 ที่ยังเว้นไว้สำหรับเฟส 2) คุณสามารถเลือกดูแผนครบ 17 สัปดาห์ หรือเข้าเรียนบทที่ 1 ได้ด้านล่าง';

    container.innerHTML =
      '<div class="container">' +
      '  <section class="fallback-card" data-testid="planned-unit-fallback">' +
      '    <span class="badge badge-planned">' + icon('clock', 'nl-icon-sm') + '<span>สถานะ: ยังไม่เปิดใช้งานในเฟสนี้</span></span>' +
      '    <h1 class="section-title">' + esc(titleText) + '</h1>' +
      '    <p style="color: var(--ink-muted); max-width: 56ch;">' + esc(descText) + '</p>' +
      '    <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 8px;">' +
      '      <a href="#/roadmap" class="btn btn-primary">' + icon('layers', 'nl-icon-sm') + '<span>กลับไปหน้าแผน 17 สัปดาห์</span></a>' +
      '      <a href="#/unit/w01/lab" class="btn btn-secondary">' + icon('flask', 'nl-icon-sm') + '<span>เริ่มเรียนสัปดาห์ที่ 1</span></a>' +
      '      <a href="#/home" class="btn btn-ghost">' + icon('arrow-left', 'nl-icon-sm') + '<span>กลับหน้าหลัก</span></a>' +
      '    </div>' +
      '  </section>' +
      '</div>';
  }

  /* ========================================================================
     Router
     ======================================================================== */
  function parseHash() {
    var raw = global.location.hash || '#/home';
    var clean = raw.replace(/^#\/?/, '').split('?')[0];
    var parts = clean.split('/').filter(Boolean);
    if (parts.length === 0) return { route: 'home' };
    return { route: parts[0], parts: parts };
  }

  function handleRoute() {
    var main = document.getElementById('app-main');
    if (!main) return;

    cleanupActiveView();
    closeDrawer();
    closeGlobalSearch(false);

    var parsed = parseHash();
    var route = parsed.route;

    if (route === 'home') {
      updateActiveNav('home');
      activeController = new AbortController();
      renderHomeView(main, { signal: activeController.signal });
    } else if (route === 'roadmap') {
      updateActiveNav('roadmap');
      activeController = new AbortController();
      renderRoadmapView(main, { signal: activeController.signal });
    } else if (route === 'glossary') {
      updateActiveNav('glossary');
      var termId = parsed.parts && parsed.parts[1] ? parsed.parts[1] : '';
      if (typeof NetLab.renderGlossaryView === 'function') {
        activeController = new AbortController();
        var glosUnmount = NetLab.renderGlossaryView(main, termId, {
          signal: activeController.signal
        });
        if (typeof glosUnmount === 'function') {
          activeUnmount = glosUnmount;
        }
      } else {
        renderPlannedFallback(main, '');
      }
    } else if (route === 'teacher-guide') {
      updateActiveNav('teacher-guide');
      if (typeof NetLab.renderTeacherGuideView === 'function') {
        activeController = new AbortController();
        var tgUnmount = NetLab.renderTeacherGuideView(main, {
          signal: activeController.signal
        });
        if (typeof tgUnmount === 'function') {
          activeUnmount = tgUnmount;
        }
      } else {
        renderPlannedFallback(main, '');
      }
    } else if (route === 'demo-guide') {
      updateActiveNav('demo-guide');
      renderDemoGuideView(main);
    } else if (route === 'unit') {
      updateActiveNav('unit');
      var unitId = parsed.parts[1] || '';
      var mode = parsed.parts[2] || 'lab';
      var validModes = { lab: true, slides: true, study: true, practice: true };
      var hasDemoUnit = NetLab.DEMO_UNITS && Object.prototype.hasOwnProperty.call(NetLab.DEMO_UNITS, unitId);

      if (!hasDemoUnit || !validModes[mode]) {
        renderPlannedFallback(main, unitId);
      } else if (typeof NetLab.renderUnitWorkspace === 'function') {
        activeController = new AbortController();
        var result = NetLab.renderUnitWorkspace(main, unitId, mode, {
          signal: activeController.signal
        });
        if (typeof result === 'function') {
          activeUnmount = result;
        } else if (result && typeof result.unmount === 'function') {
          activeUnmount = result.unmount;
        }
      } else {
        renderPlannedFallback(main, unitId);
      }
    } else {
      updateActiveNav('');
      renderPlannedFallback(main, '');
    }

    global.scrollTo({ top: 0, behavior: 'auto' });
  }

  function boot() {
    NetLab.initTheme();
    setupChromeIcons();
    setupGlobalListeners();
    initGlobalSearch();

    if (!global.location.hash || global.location.hash === '#' || global.location.hash === '#/') {
      global.history.replaceState(null, '', '#/home');
    }

    global.addEventListener('hashchange', handleRoute);
    handleRoute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
