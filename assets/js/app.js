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

    var futureBtns = document.querySelectorAll('[data-future-trigger]');
    for (var i = 0; i < futureBtns.length; i++) {
      futureBtns[i].innerHTML = icon('lock', 'nl-icon-sm') + '<span>ระบบผู้เรียน (แผนเฟส 2)</span>';
    }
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
     View 1: #/home — Course Hub, 3-Pillar Loop, 5 Demo Units & Future Plan
     ======================================================================== */
  function renderHomeView(container) {
    var meta = NetLab.COURSE_META;
    var highlights = NetLab.DEMO_HIGHLIGHTS || [];
    var futureItems = NetLab.FUTURE_FEATURES || [];

    document.title = meta.code + ' ' + meta.titleTh + ' | สื่อการสอนอีเลิร์นนิง Demo v2.0';

    var demoCardsHtml = highlights
      .map(function (item) {
        return (
          '<article class="demo-card">' +
          '<div class="demo-card-top">' +
          '<span class="demo-card-icon">' + icon(item.icon, 'nl-icon') + '</span>' +
          '<span class="badge badge-demo">' + esc(item.badge) + '</span>' +
          '</div>' +
          '<div>' +
          '<div style="font-size: var(--text-xs); color: var(--ink-muted); font-weight: 600;">' +
          esc(item.unitLabel) + ' • ' + esc(item.weekLabel) +
          '</div>' +
          '<h3 class="demo-card-title" style="margin-top: 4px;">' + esc(item.title) + '</h3>' +
          '</div>' +
          '<p class="demo-card-desc">' + esc(item.desc) + '</p>' +
          '<div class="demo-card-actions">' +
          '<a href="#/unit/' + esc(item.id) + '/lab" class="btn btn-primary btn-sm">' +
          icon('flask', 'nl-icon-sm') + '<span>ทดลองเล่นกิจกรรม</span></a>' +
          '<a href="#/unit/' + esc(item.id) + '/slides" class="btn btn-ghost btn-sm">' +
          icon('slides', 'nl-icon-sm') + '<span>สไลด์</span></a>' +
          '<a href="#/unit/' + esc(item.id) + '/study" class="btn btn-ghost btn-sm">' +
          icon('book', 'nl-icon-sm') + '<span>ใบเนื้อหา/ใบงาน</span></a>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    var futureHtml = futureItems
      .map(function (item) {
        return (
          '<div class="future-item">' +
          '<div class="future-item-head">' +
          icon(item.icon, 'nl-icon-sm') +
          '<span>' + esc(item.title) + '</span>' +
          '</div>' +
          '<p>' + esc(item.desc) + '</p>' +
          '</div>'
        );
      })
      .join('');

    container.innerHTML =
      '<div class="container">' +
      '  <section class="hero" aria-labelledby="hero-heading">' +
      '    <div class="hero-grid">' +
      '      <div>' +
      '        <div class="hero-badge-row">' +
      '          <span class="badge badge-primary">' + icon('compass', 'nl-icon-sm') + '<span>' + esc(meta.code) + ' ' + esc(meta.level) + '</span></span>' +
      '          <span class="badge badge-demo">' + icon('check-circle', 'nl-icon-sm') + '<span>Demo v2.0 พร้อมใช้งานทันที ไม่ต้องล็อกอิน</span></span>' +
      '        </div>' +
      '        <h1 id="hero-heading" class="hero-heading">สื่อการสอนเครือข่ายคอมพิวเตอร์แบบโต้ตอบ ครบวงจรสไลด์ ใบงาน และห้องทดลอง</h1>' +
      '        <p class="hero-lead">' +
      '          ต่อยอดจากคลังแล็บเดิมสู่เว็บอีเลิร์นนิงสำหรับการสอนจริงและงานวิจัยในชั้นเรียน เชื่อมโยงทุกกิจกรรมทดลองเข้ากับสไลด์เนื้อหาและใบงานทบทวนแบบโต้ตอบในที่เดียว' +
      '        </p>' +
      '        <div class="hero-cta-row">' +
      '          <a href="#/unit/w04/lab" class="btn btn-primary">' +
      icon('flask', 'nl-icon-sm') + '<span>เริ่มทดลองหน่วยตัวอย่าง (สัปดาห์ที่ 4)</span></a>' +
      '          <a href="#/roadmap" class="btn btn-secondary">' +
      icon('layers', 'nl-icon-sm') + '<span>ดูแผนการสอนครบ 17 สัปดาห์</span></a>' +
      '          <a href="#/demo-guide" class="btn btn-ghost">' +
      icon('info', 'nl-icon-sm') + '<span>เปรียบเทียบแผนกับเดโม v2.0</span></a>' +
      '        </div>' +
      '      </div>' +
      '      <div class="hero-stats-panel" aria-label="ภาพรวมรายวิชา">' +
      '        <div class="hero-stat-item">' +
      '          <div class="hero-stat-value">6 หน่วย</div>' +
      '          <div class="hero-stat-label">โครงสร้างตามประมวลรายวิชา (72 ชม.)</div>' +
      '        </div>' +
      '        <div class="hero-stat-item">' +
      '          <div class="hero-stat-value">17 สัปดาห์</div>' +
      '          <div class="hero-stat-label">แผนทฤษฎีและปฏิบัติครบภาคเรียน (+ สอบ ส.18)</div>' +
      '        </div>' +
      '        <div class="hero-stat-item">' +
      '          <div class="hero-stat-value">5 หน่วยเดโม</div>' +
      '          <div class="hero-stat-label">ครบ 3 เสาหลัก: สไลด์ + ใบเนื้อหา/ใบงาน + แล็บ</div>' +
      '        </div>' +
      '        <div class="hero-stat-item">' +
      '          <div class="hero-stat-value">3 เสาหลัก</div>' +
      '          <div class="hero-stat-label">ติดขัดในแล็บ กดย้อนอ่านสไลด์และใบงานได้ทันที</div>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +

      '  <section class="page-section" aria-labelledby="pillars-heading">' +
      '    <div class="section-header">' +
      '      <div>' +
      '        <h2 id="pillars-heading" class="section-title">วงจรการเรียนรู้อีเลิร์นนิง 3 เสาหลักในทุกหน่วยตัวอย่าง</h2>' +
      '        <p class="section-subtitle">ออกแบบให้ผู้เรียนสลับระหว่างการดูภาพรวม ทดลองลงมือทำ และย้อนทบทวนได้อย่างไร้รอยต่อ</p>' +
      '      </div>' +
      '    </div>' +
      '    <div class="pillars-grid">' +
      '      <article class="pillar-card">' +
      '        <span class="pillar-icon-box">' + icon('slides', 'nl-icon-lg') + '</span>' +
      '        <h3>1. สไลด์เนื้อหาบทเรียน (Slide Viewer)</h3>' +
      '        <p>สรุปประเด็นสำคัญจากสไลด์สอนจริงในชั้นเรียน แยกหัวข้อชัดเจน กดเลื่อนดูทีละหน้าหรือใช้ปุ่มลูกศรคีย์บอร์ดได้</p>' +
      '      </article>' +
      '      <article class="pillar-card">' +
      '        <span class="pillar-icon-box">' + icon('book', 'nl-icon-lg') + '</span>' +
      '        <h3>2. ใบเนื้อหา และใบงานทบทวนพร้อมเฉลย</h3>' +
      '        <p>รวบรวมเนื้อหาอ่านทบทวนและแบบฝึกหัดจากใบงานจริง ตรวจคำตอบรับคะแนนทันทีพร้อมคำอธิบายเหตุผลทุกข้อ</p>' +
      '      </article>' +
      '      <article class="pillar-card">' +
      '        <span class="pillar-icon-box">' + icon('flask', 'nl-icon-lg') + '</span>' +
      '        <h3>3. กิจกรรมทดลองโต้ตอบ + ปุ่มย้อนทบทวน</h3>' +
      '        <p>ลงมือปรับบิต แบ่งซับเน็ต รันคำสั่ง CLI ทดสอบ DHCP/DNS หรือกรองแพ็กเก็ต Firewall พร้อมแถบทางลัดกลับไปอ่านทบทวนเมื่อไม่เข้าใจ</p>' +
      '      </article>' +
      '    </div>' +
      '  </section>' +

      '  <section class="page-section" aria-labelledby="demo-units-heading">' +
      '    <div class="section-header">' +
      '      <div>' +
      '        <h2 id="demo-units-heading" class="section-title">5 หน่วยการเรียนตัวอย่างที่เปิดให้ใช้งานจริงใน Demo v2.0</h2>' +
      '        <p class="section-subtitle">ครอบคลุมสัปดาห์ที่ 4 (สร้างใหม่), สัปดาห์ที่ 8, 9–10, 13 และ 15 (อัปเกรดจากเว็บเดิมพร้อมเพิ่มสไลด์และใบงาน)</p>' +
      '      </div>' +
      '      <a href="#/roadmap" class="btn btn-ghost">' + icon('arrow-right', 'nl-icon-sm') + '<span>ดูครบทั้ง 17 สัปดาห์</span></a>' +
      '    </div>' +
      '    <div class="unit-cards-grid">' + demoCardsHtml + '</div>' +
      '  </section>' +

      '  <section class="page-section" aria-labelledby="future-plan-heading">' +
      '    <div class="future-notice-card" id="future-plan-notice" data-testid="future-plan-notice">' +
      '      <div class="future-notice-header">' +
      '        <div>' +
      '          <span class="badge badge-planned">' + icon('lock', 'nl-icon-sm') + '<span>ขอบเขตเวอร์ชันปัจจุบันเทียบกับแผนในอนาคต</span></span>' +
      '          <h2 id="future-plan-heading" class="section-title" style="margin-top: 8px;">ระบบล็อกอินและการเก็บข้อมูลผู้เรียน (วางแผนไว้ในเฟส 2)</h2>' +
      '          <p class="section-subtitle">ในเวอร์ชันตัวอย่างนี้เน้นให้สื่อการสอนและกิจกรรมทดลองทำงานได้ทันทีแบบ Client-Side 100% ส่วนระบบจัดการบัญชีและฐานข้อมูลคะแนนถูกกำหนดไว้ในแผนพัฒนาระยะถัดไป</p>' +
      '        </div>' +
      '        <a href="#/demo-guide" class="btn btn-secondary btn-sm">' + icon('info', 'nl-icon-sm') + '<span>อ่านสรุปขอบเขต Demo v2.0</span></a>' +
      '      </div>' +
      '      <div class="future-grid">' + futureHtml + '</div>' +
      '    </div>' +
      '  </section>' +
      '</div>';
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
            '<article class="roadmap-card">' +
            '  <div class="roadmap-week-badge">' +
            '    <span class="roadmap-week-num">' + esc(w.week) + '</span>' +
            '    <span class="roadmap-week-lbl">สัปดาห์</span>' +
            '  </div>' +
            '  <div class="roadmap-body">' +
            '    <div class="roadmap-meta">' +
            '      <span class="badge badge-unit">' + esc(getUnitName(w.unitId)) + '</span>' +
            statusBadge +
            '    </div>' +
            '    <h3 class="roadmap-title">' + esc(w.title) + '</h3>' +
            '    <p class="roadmap-detail"><strong>จุดประสงค์เชิงพฤติกรรม:</strong> ' + esc(w.objectives) + '</p>' +
            '    <p class="roadmap-detail"><strong>สื่อต้นฉบับในรายวิชา:</strong> ' + esc(w.assets) + '</p>' +
            '    <p class="roadmap-detail"><strong>กิจกรรมโต้ตอบตามแผน:</strong> ' + esc(w.plannedActivity) + '</p>' +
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
      '    <p class="section-subtitle">แสดงความเชื่อมโยงระหว่างแผนทฤษฎี สไลด์สอน ใบเนื้อหา ใบงาน และกิจกรรมโต้ตอบ โดยระบุชัดว่าหน่วยใดเปิดให้ทดลองแล้วใน Demo v2.0 และหน่วยใดอยู่ในแผนขยายผล</p>' +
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
      '        <button type="button" class="filter-chip' + (roadmapState.status === 'demo' ? ' is-active' : '') + '" data-status-filter="demo">เปิดให้ทดลองใน Demo v2.0 (สัปดาห์ 4, 8, 9-10, 13, 15)</button>' +
      '        <button type="button" class="filter-chip' + (roadmapState.status === 'planned' ? ' is-active' : '') + '" data-status-filter="planned">อยู่ในแผนพัฒนาถัดไป (v2.1 ถึง v2.3)</button>' +
      '      </div>' +
      '      <span id="roadmap-count" style="font-size: var(--text-xs); color: var(--ink-muted); font-weight: 600;"></span>' +
      '    </div>' +
      '  </section>' +

      '  <section class="roadmap-list" data-testid="roadmap-list" aria-label="รายการแผนการสอนรายสัปดาห์"></section>' +

      '  <section class="page-section">' +
      '    <div class="card-muted" style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 16px; align-items: center;">' +
      '      <div>' +
      '        <strong>สัปดาห์ที่ 18: การสอบปลายภาคและการประเมินสมรรถนะรายวิชา</strong>' +
      '        <p style="font-size: var(--text-sm); color: var(--ink-muted); margin-top: 4px;">ทฤษฎี 1 ชั่วโมง + ปฏิบัติ 3 ชั่วโมง ประเมินผลรวมหน่วยที่ 1 ถึง 6 (วางแผนเพิ่มโหมดฝึกซ้อม Mock Final Exam ใน v2.3)</p>' +
      '      </div>' +
      '      <a href="#/demo-guide" class="btn btn-secondary btn-sm">ดูสรุปสิ่งที่พัฒนาแล้วใน Demo v2.0</a>' +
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
    document.title = 'สรุปเวอร์ชันตัวอย่าง Demo v2.0 | ' + meta.code + ' ' + meta.titleTh;

    container.innerHTML =
      '<div class="container" data-testid="demo-guide-view">' +
      '  <section class="page-header-card">' +
      '    <span class="badge badge-demo">คำอธิบายสรุปเทียบแผนพัฒนาและเวอร์ชันตัวอย่าง</span>' +
      '    <h1 class="page-title" style="margin-top: 10px;">ในเวอร์ชันตัวอย่าง (Demo v2.0) ได้พัฒนาส่วนใดออกมาจากแผนแล้วบ้าง</h1>' +
      '    <p class="section-subtitle">ตารางด้านล่างสรุปผลต่อยอดจากเว็บไซต์เดิม (v1.0.0) สู่เว็บอีเลิร์นนิงต้นแบบ (v2.0.0-demo) และส่วนที่วางแผนไว้ในเวอร์ชันถัดไป (v2.1 ถึง v2.3 และเฟส 2)</p>' +
      '  </section>' +

      '  <section class="card">' +
      '    <h2 class="section-title" style="margin-bottom: 16px;">ตารางเปรียบเทียบ v1.0 เดิม • Demo v2.0 ปัจจุบัน • แผนระยะถัดไป</h2>' +
      '    <div class="table-scroll">' +
      '      <table class="data-table">' +
      '        <thead>' +
      '          <tr>' +
      '            <th>องค์ประกอบในแผนพัฒนา</th>' +
      '            <th>เว็บไซต์เดิม (v1.0.0)</th>' +
      '            <th>สิ่งที่พัฒนาจริงใน Demo v2.0</th>' +
      '            <th>แผนพัฒนาต่อในเวอร์ชันถัดไป</th>' +
      '          </tr>' +
      '        </thead>' +
      '        <tbody>' +
      '          <tr>' +
      '            <td><strong>โครงสร้างเว็บอีเลิร์นนิงและ UI/UX</strong></td>' +
      '            <td>มีหน้า Portal รวม 4 แล็บ (Theme ไม่เท่ากันทุกหน้า และบางตารางล้นบนมือถือ)</td>' +
      '            <td>ออกแบบระบบสี Crisp Academic Studio (สว่าง/มืด), ไอคอน SVG มาตรฐาน, เมนูมือถือ และจัดหน้า Responsive ไร้การล้นกรอบ</td>' +
      '            <td>ขยายรองรับหน่วยที่เหลือและเพิ่มตัวช่วยการนำทางระดับหน่วย</td>' +
      '          </tr>' +
      '          <tr>' +
      '            <td><strong>ความครอบคลุม 17 สัปดาห์ (6 หน่วย)</strong></td>' +
      '            <td>มีเฉพาะสัปดาห์ 8, 9-10, 13, 15</td>' +
      '            <td>เพิ่มแผนผัง 17 สัปดาห์ครบ 6 หน่วย พร้อมหน้า <code>#/roadmap</code> กรองดูรายหน่วยได้ และสร้าง <strong>สัปดาห์ที่ 4 (OSI &amp; สื่อกลาง)</strong> เพิ่มใหม่</td>' +
      '            <td>v2.1 (สัปดาห์ 1-3, 5-6), v2.2 (สัปดาห์ 7, 10 เชิงลึก, 11-12), v2.3 (สัปดาห์ 14, 16-18)</td>' +
      '          </tr>' +
      '          <tr>' +
      '            <td><strong>หน้าสไลด์เนื้อหา (Slide Viewer)</strong></td>' +
      '            <td>ยังไม่มี</td>' +
      '            <td>พัฒนา Slide Viewer ครบทั้ง 5 หน่วยตัวอย่าง (<code>w04, w08, w09, w13, w15</code>) พร้อมสารบัญสไลด์และคีย์ลัดซ้าย/ขวา</td>' +
      '            <td>เพิ่มสไลด์ครบอีก 12 สัปดาห์ตามลำดับแผน v2.1 ถึง v2.3</td>' +
      '          </tr>' +
      '          <tr>' +
      '            <td><strong>หน้าใบเนื้อหา + ใบงานทบทวน</strong></td>' +
      '            <td>ยังไม่มี</td>' +
      '            <td>พัฒนาครบ 5 หน่วยตัวอย่าง มีตารางสรุปเนื้อหาจากใบเนื้อหาจริง และใบงานตรวจคำตอบพร้อมคะแนนกับเฉลยทันทีในหน่วยความจำ</td>' +
      '            <td>เพิ่มใบเนื้อหาและใบงานพร้อมเฉลยครบทุกสัปดาห์</td>' +
      '          </tr>' +
      '          <tr>' +
      '            <td><strong>ทางลัดทบทวนจากกิจกรรมทดลอง</strong></td>' +
      '            <td>ยังไม่มี</td>' +
      '            <td>เพิ่มแถบ Contextual Bridge ในทุกหน้าแล็บเพื่อกดข้ามไปอ่านสไลด์หรือทำใบงานทบทวนได้ทันทีเมื่อทดลองแล้วยังไม่เข้าใจ</td>' +
      '            <td>เชื่อมโยงจุดประสงค์รายข้อกลับไปยังตำแหน่งสไลด์ที่เกี่ยวข้องโดยตรง</td>' +
      '          </tr>' +
      '          <tr>' +
      '            <td><strong>ระบบล็อกอินและการเก็บข้อมูล (R3)</strong></td>' +
      '            <td>ไม่มี</td>' +
      '            <td><strong>ยังไม่ทำในเดโมตามข้อกำหนด</strong> แต่แสดงขอบเขตและแผนไว้ชัดเจนทั้งหน้าแรกและหน้าต่างแผนเฟส 2</td>' +
      '            <td>เฟส 2: Login/SSO ผู้เรียน, โปรไฟล์, เก็บคะแนน Pre/Post-test และแดชบอร์ด CAR</td>' +
      '          </tr>' +
      '        </tbody>' +
      '      </table>' +
      '    </div>' +
      '  </section>' +

      '  <section class="page-section">' +
      '    <div class="lab-grid-2">' +
      '      <article class="card">' +
      '        <span class="badge badge-demo">เปิดให้ทดลองใช้งานทันที</span>' +
      '        <h2 style="margin-top: 10px; font-size: var(--text-xl);">ทางเข้าด่วน 5 หน่วยตัวอย่างใน Demo v2.0</h2>' +
      '        <div style="display: grid; gap: 10px; margin-top: 14px;">' +
      '          <a href="#/unit/w04/lab" class="btn btn-primary btn-wrap">สัปดาห์ที่ 4: OSI 7 Layers &amp; สื่อกลาง (ใหม่)</a>' +
      '          <a href="#/unit/w08/lab" class="btn btn-secondary btn-wrap">สัปดาห์ที่ 8: เลขฐานสอง 8 บิต &amp; Subnetting</a>' +
      '          <a href="#/unit/w09/lab" class="btn btn-secondary btn-wrap">สัปดาห์ที่ 9-10: IPv6, ncpa.cpl &amp; CLI Terminal</a>' +
      '          <a href="#/unit/w13/lab" class="btn btn-secondary btn-wrap">สัปดาห์ที่ 13: DHCP (DORA) &amp; DNS Server</a>' +
      '          <a href="#/unit/w15/lab" class="btn btn-secondary btn-wrap">สัปดาห์ที่ 15: Firewall ACL &amp; Phishing Forensics</a>' +
      '        </div>' +
      '      </article>' +
      '      <article class="card">' +
      '        <span class="badge badge-planned">การเก็บรักษาโค้ดเดิมและการแยกเวอร์ชัน (R5)</span>' +
      '        <h2 style="margin-top: 10px; font-size: var(--text-xl);">การจัดโครงสร้างเวอร์ชันบน GitHub</h2>' +
      '        <p style="color: var(--ink-muted); font-size: var(--text-sm); margin-top: 10px;">' +
      '          โค้ดเว็บไซต์เดิมถูกเก็บรักษาไว้อย่างสมบูรณ์ทั้งในโฟลเดอร์ <code>archive/v1.0-original/</code> และในกิ่ง <code>v1.0-original</code> / แท็ก <code>v1.0.0-original</code> ' +
      '          ขณะที่เวอร์ชันต้นแบบใหม่นี้อยู่บน <code>v2.0-demo</code> (แท็ก <code>v2.0.0-demo</code>) พร้อมบันทึก Patch Notes แยกแต่ละเวอร์ชันอย่างเป็นระบบ' +
      '        </p>' +
      '        <div style="margin-top: 16px; display: flex; flex-wrap: wrap; gap: 8px;">' +
      '          <a href="#/roadmap" class="btn btn-ghost">กลับไปดูแผน 17 สัปดาห์</a>' +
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
      : 'เส้นทางที่เปิดไม่ตรงกับหน่วยการเรียนในเวอร์ชันตัวอย่าง Demo v2.0 คุณสามารถเลือกดูแผนครบ 17 สัปดาห์ หรือทดลอง 5 หน่วยที่เปิดใช้งานแล้วได้ด้านล่าง';

    container.innerHTML =
      '<div class="container">' +
      '  <section class="fallback-card" data-testid="planned-unit-fallback">' +
      '    <span class="badge badge-planned">' + icon('clock', 'nl-icon-sm') + '<span>สถานะ: อยู่ในแผนพัฒนา</span></span>' +
      '    <h1 class="section-title">' + esc(titleText) + '</h1>' +
      '    <p style="color: var(--ink-muted); max-width: 56ch;">' + esc(descText) + '</p>' +
      '    <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-top: 8px;">' +
      '      <a href="#/roadmap" class="btn btn-primary">' + icon('layers', 'nl-icon-sm') + '<span>กลับไปหน้าแผน 17 สัปดาห์</span></a>' +
      '      <a href="#/unit/w04/lab" class="btn btn-secondary">' + icon('flask', 'nl-icon-sm') + '<span>ทดลองหน่วยตัวอย่าง (สัปดาห์ที่ 4)</span></a>' +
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

    var parsed = parseHash();
    var route = parsed.route;

    if (route === 'home') {
      updateActiveNav('home');
      renderHomeView(main);
    } else if (route === 'roadmap') {
      updateActiveNav('roadmap');
      activeController = new AbortController();
      renderRoadmapView(main, { signal: activeController.signal });
    } else if (route === 'demo-guide') {
      updateActiveNav('demo-guide');
      renderDemoGuideView(main);
    } else if (route === 'unit') {
      updateActiveNav('unit');
      var unitId = parsed.parts[1] || '';
      var mode = parsed.parts[2] || 'lab';
      var validModes = { lab: true, slides: true, study: true };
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
