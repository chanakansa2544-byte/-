/* ==========================================================================
   NetLab 21900-1005 — 3-Pillar Unit Workspace View
   Modes: 'slides' | 'study' | 'lab'
   Exposes: window.NetLab.renderUnitWorkspace(container, unitId, mode, ctx)
   Owner: คุณ ชนกันต์ แสงขัติย์ (Chanakan)
   ========================================================================== */
(function (global) {
  'use strict';

  var NetLab = global.NetLab = global.NetLab || {};

  /* Strictly in-memory session state for quiz answers and scores per R3 */
  var slideIndexByUnit = {};
  var worksheetStateByUnit = {};

  function esc(str) {
    return NetLab.escapeHtml ? NetLab.escapeHtml(str) : String(str || '');
  }

  function icon(name, cls) {
    return NetLab.icons && NetLab.icons.svg ? NetLab.icons.svg(name, cls) : '';
  }

  function normalizeAnswer(str) {
    return String(str || '').trim().toLowerCase().replace(/\s+/g, ' ');
  }

  function getOrderedOptions(item) {
    var opts = Array.isArray(item.options) ? item.options.slice() : [];
    if (opts.length <= 1) return opts;
    var seedStr = String(item.id || '') + ':' + opts.length;
    var hash = 2166136261;
    for (var i = 0; i < seedStr.length; i++) {
      hash ^= seedStr.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    for (var j = opts.length - 1; j > 0; j--) {
      hash ^= hash << 13;
      hash ^= hash >>> 17;
      hash ^= hash << 5;
      var k = (hash >>> 0) % (j + 1);
      var tmp = opts[j];
      opts[j] = opts[k];
      opts[k] = tmp;
    }
    return opts;
  }

  function renderTableHtml(table, tableClass) {
    if (!table || !Array.isArray(table.headers) || !Array.isArray(table.rows)) return '';
    var headCells = table.headers
      .map(function (h) {
        return '<th scope="col">' + esc(h) + '</th>';
      })
      .join('');
    var bodyRows = table.rows
      .map(function (row) {
        var cells = row
          .map(function (cell) {
            return '<td>' + esc(cell) + '</td>';
          })
          .join('');
        return '<tr>' + cells + '</tr>';
      })
      .join('');
    return (
      '<div class="table-scroll">' +
      '  <table class="' + esc(tableClass || 'data-table') + '">' +
      '    <thead><tr>' + headCells + '</tr></thead>' +
      '    <tbody>' + bodyRows + '</tbody>' +
      '  </table>' +
      '</div>'
    );
  }

  function renderUnitSwitcherHtml(activeUnitId, activeMode) {
    var highlights = NetLab.DEMO_HIGHLIGHTS || [];
    var units = NetLab.UNITS || [];
    if (!highlights.length) return '';

    var activeIdx = -1;
    var activeUnitNum = 1;
    for (var i = 0; i < highlights.length; i++) {
      if (highlights[i].id === activeUnitId) {
        activeIdx = i;
        activeUnitNum = highlights[i].unitId || 1;
        break;
      }
    }

    var prevItem = activeIdx > 0 ? highlights[activeIdx - 1] : null;
    var nextItem = activeIdx >= 0 && activeIdx < highlights.length - 1 ? highlights[activeIdx + 1] : null;

    var optGroupsHtml = units
      .map(function (u) {
        var groupItems = highlights.filter(function (h) { return h.unitId === u.id; });
        if (!groupItems.length) return '';
        var opts = groupItems
          .map(function (item) {
            var sel = item.id === activeUnitId ? ' selected' : '';
            return '<option value="' + esc(item.id) + '"' + sel + '>' + esc(item.weekLabel) + ': ' + esc(item.title) + '</option>';
          })
          .join('');
        return '<optgroup label="' + esc(u.code + ' — ' + u.title) + '">' + opts + '</optgroup>';
      })
      .join('');

    var unitPeers = highlights.filter(function (h) { return h.unitId === activeUnitNum; });
    var peersHtml = unitPeers
      .map(function (item) {
        var isActive = item.id === activeUnitId;
        var cls = 'unit-switch-pill unit-accent-u' + esc(item.unitId || 1) + (isActive ? ' is-active' : '');
        return (
          '<a href="#/unit/' + esc(item.id) + '/' + esc(activeMode) + '" class="' + cls + '"' +
          (isActive ? ' aria-current="page"' : '') + '>' +
          '<span class="unit-switch-wk">' + esc(item.shortWeek || item.weekLabel) + '</span>' +
          '<span class="unit-switch-name">' + esc(item.shortTitle || item.title) + '</span>' +
          '</a>'
        );
      })
      .join('');

    return (
      '<nav class="unit-switcher" data-testid="unit-switcher" aria-label="สลับบทเรียนด่วน">' +
      '  <div class="unit-switcher-top">' +
      '    <div class="unit-switcher-select-wrap">' +
      '      <label for="unit-switcher-select" class="unit-switcher-label">เลือกบทเรียน:</label>' +
      '      <select id="unit-switcher-select" class="unit-switcher-select" data-unit-select="' + esc(activeMode) + '">' +
      optGroupsHtml +
      '      </select>' +
      '    </div>' +
      '    <div class="unit-switcher-nav">' +
      (prevItem
        ? '<a href="#/unit/' + esc(prevItem.id) + '/' + esc(activeMode) + '" class="btn btn-ghost btn-sm">' + icon('chevron-left', 'nl-icon-sm') + '<span>' + esc(prevItem.shortWeek) + '</span></a>'
        : '') +
      (nextItem
        ? '<a href="#/unit/' + esc(nextItem.id) + '/' + esc(activeMode) + '" class="btn btn-ghost btn-sm"><span>' + esc(nextItem.shortWeek) + '</span>' + icon('chevron-right', 'nl-icon-sm') + '</a>'
        : '') +
      '    </div>' +
      '  </div>' +
      '  <div class="unit-switcher-pills">' +
      '    <span class="unit-switcher-label">ในหน่วยที่ ' + esc(activeUnitNum) + ':</span>' +
      peersHtml +
      '  </div>' +
      '</nav>'
    );
  }

  function renderHeaderHtml(unit, mode) {
    var slideCount = Array.isArray(unit.slides) ? unit.slides.length : 0;
    var objectives = Array.isArray(unit.objectives) ? unit.objectives : [];
    var objectivesHtml = objectives
      .map(function (obj) {
        return '<li>' + esc(obj) + '</li>';
      })
      .join('');

    return (
      renderUnitSwitcherHtml(unit.id, mode) +
      '<section class="workspace-header unit-accent-' + esc(unit.id) + '" aria-label="หัวข้อหน่วยการเรียนและแถบสลับ 3 เสาหลัก">' +
      '  <div class="workspace-top-meta">' +
      '    <nav class="workspace-breadcrumb" aria-label="เส้นทางนำทาง">' +
      '      <a href="#/home">หน้าหลัก</a>' +
      icon('chevron-right', 'nl-icon-sm') +
      '      <a href="#/roadmap">แผน 17 สัปดาห์</a>' +
      icon('chevron-right', 'nl-icon-sm') +
      '      <span>' + esc(unit.weekLabel) + '</span>' +
      '    </nav>' +
      '    <span class="unit-pill-tag unit-accent-' + esc(unit.id) + '">' + esc(unit.weekLabel) + '</span>' +
      '  </div>' +
      '  <div class="workspace-title-row">' +
      '    <h1 class="workspace-heading">' + esc(unit.title) + '</h1>' +
      '  </div>' +
      (objectivesHtml
        ? '<details class="objectives-disclosure">' +
          '  <summary>' + icon('info', 'nl-icon-sm') + '<span>ดูจุดประสงค์การเรียนรู้ประจำบทนี้ (' + objectives.length + ' ข้อ)</span></summary>' +
          '  <ul class="workspace-objectives" aria-label="จุดประสงค์การเรียนรู้">' + objectivesHtml + '</ul>' +
          '</details>'
        : '') +
      '  <nav class="pillar-tabs" aria-label="สลับรูปแบบการเรียนรู้ในหน่วยนี้">' +
      '    <a href="#/unit/' + esc(unit.id) + '/slides" class="pillar-tab' + (mode === 'slides' ? ' is-active' : '') + '"' +
      (mode === 'slides' ? ' aria-current="page"' : '') + ' data-testid="pillar-tab-slides">' +
      '      <span class="pillar-step-num">1</span>' +
      icon('slides', 'nl-icon-sm') +
      '      <span>สไลด์เนื้อหา (' + slideCount + ' หน้า)</span>' +
      '    </a>' +
      '    <a href="#/unit/' + esc(unit.id) + '/study" class="pillar-tab' + (mode === 'study' ? ' is-active' : '') + '"' +
      (mode === 'study' ? ' aria-current="page"' : '') + ' data-testid="pillar-tab-study">' +
      '      <span class="pillar-step-num">2</span>' +
      icon('book', 'nl-icon-sm') +
      '      <span>ใบเนื้อหา &amp; ใบงาน</span>' +
      '    </a>' +
      '    <a href="#/unit/' + esc(unit.id) + '/lab" class="pillar-tab' + (mode === 'lab' ? ' is-active' : '') + '"' +
      (mode === 'lab' ? ' aria-current="page"' : '') + ' data-testid="pillar-tab-lab">' +
      '      <span class="pillar-step-num">3</span>' +
      icon('flask', 'nl-icon-sm') +
      '      <span>ทดลองเล่นกิจกรรม (Lab)</span>' +
      '    </a>' +
      '  </nav>' +
      '</section>'
    );
  }

  /* ======================================================================
     Mode 1: Interactive Lab + Contextual Review Bridge
     ====================================================================== */
  function mountLabMode(bodyEl, unit, ctx) {
    bodyEl.innerHTML =
      '<div class="review-bridge" data-testid="lab-review-bridge">' +
      '  <div class="review-bridge-copy">' +
      icon('info', 'nl-icon-sm') +
      '    <span>ติดขัดหรือไม่เข้าใจขั้นตอน? เปิดดูสไลด์หรือใบเนื้อหาทบทวนได้ทันที</span>' +
      '  </div>' +
      '  <div class="review-bridge-actions">' +
      '    <a href="#/unit/' + esc(unit.id) + '/slides" class="btn btn-sm review-bridge-btn" data-testid="jump-to-slides">' +
      icon('slides', 'nl-icon-sm') + '<span>เปิดสไลด์</span>' +
      '    </a>' +
      '    <a href="#/unit/' + esc(unit.id) + '/study" class="btn btn-sm review-bridge-btn" data-testid="jump-to-study">' +
      icon('book', 'nl-icon-sm') + '<span>อ่านใบเนื้อหา / ใบงาน</span>' +
      '    </a>' +
      '  </div>' +
      '</div>' +
      '<div id="unit-lab-mount" data-testid="lab-container"></div>';

    var labHost = bodyEl.querySelector('[data-testid="lab-container"]');
    var labMod = NetLab.labs && NetLab.labs[unit.id];
    if (!labHost || !labMod || typeof labMod.mount !== 'function') {
      if (labHost) {
        labHost.innerHTML =
          '<div class="card">' +
          '  <p style="color: var(--ink-muted);">ไม่พบโมดูลกิจกรรมทดลองสำหรับหน่วย ' + esc(unit.id) + ' กรุณารีเฟรชหน้าเว็บหรือเลือกหน่วยอื่น</p>' +
          '</div>';
      }
      return null;
    }

    var ret = labMod.mount(labHost, ctx);
    if (typeof ret === 'function') {
      return ret;
    }
    if (ret && typeof ret.unmount === 'function') {
      return function () {
        ret.unmount();
      };
    }
    return null;
  }

  /* ======================================================================
     Mode 2: Slide Viewer + Keyboard Navigation + Reverse Bridge
     ====================================================================== */
  function mountSlidesMode(bodyEl, unit, ctx) {
    var slides = Array.isArray(unit.slides) ? unit.slides : [];
    if (slides.length === 0) {
      bodyEl.innerHTML =
        '<div class="card" data-testid="slide-viewer"><p>ยังไม่มีข้อมูลสไลด์สำหรับหน่วยนี้</p></div>';
      return null;
    }

    var idx = slideIndexByUnit[unit.id] || 0;
    if (idx < 0 || idx >= slides.length) idx = 0;

    bodyEl.innerHTML =
      '<div class="slide-viewer" data-testid="slide-viewer">' +
      '  <div class="slide-layout">' +
      '    <aside class="slide-sidebar" aria-label="สารบัญสไลด์บทเรียน" id="slide-outline-list"></aside>' +
      '    <article class="slide-stage" aria-live="polite" id="slide-stage-panel"></article>' +
      '  </div>' +
      '  <div class="reverse-bridge">' +
      '    <div class="reverse-bridge-copy">' +
      '      <span>พร้อมแล้ว? ทดลองเล่นกิจกรรมโต้ตอบ หรือเข้าไปอ่านใบเนื้อหา/ทำใบงานทบทวนความเข้าใจ</span>' +
      '    </div>' +
      '    <div class="review-bridge-actions">' +
      '      <a href="#/unit/' + esc(unit.id) + '/study" class="btn btn-secondary btn-sm" data-testid="jump-to-study">' +
      icon('book', 'nl-icon-sm') + '<span>อ่านใบเนื้อหา / ทำใบงาน</span>' +
      '      </a>' +
      '      <a href="#/unit/' + esc(unit.id) + '/lab" class="btn btn-primary btn-sm" data-testid="jump-to-lab">' +
      icon('flask', 'nl-icon-sm') + '<span>พร้อมแล้ว? ทดลองเล่นกิจกรรมโต้ตอบ</span>' +
      '      </a>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    var outlineEl = bodyEl.querySelector('#slide-outline-list');
    var stageEl = bodyEl.querySelector('#slide-stage-panel');

    function renderSlide() {
      slideIndexByUnit[unit.id] = idx;
      var s = slides[idx];

      if (outlineEl) {
        outlineEl.innerHTML = slides
          .map(function (item, i) {
            var activeCls = i === idx ? ' is-active' : '';
            return (
              '<button type="button" class="slide-outline-btn' + activeCls + '" data-slide-index="' + i + '"' +
              (i === idx ? ' aria-current="true"' : '') + '>' +
              '<span class="mono" style="font-weight: 700; min-width: 24px;">' + (i + 1) + '.</span>' +
              '<span>' + esc(item.title) + '</span>' +
              '</button>'
            );
          })
          .join('');
      }

      if (stageEl) {
        var bulletsHtml = Array.isArray(s.bullets) && s.bullets.length
          ? '<ul class="slide-bullets">' +
            s.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') +
            '</ul>'
          : '';
        var tableHtml = s.table ? renderTableHtml(s.table, 'slide-table') : '';
        var takeawayHtml = s.takeaway
          ? '<div class="slide-takeaway">' +
            '  <div style="display: inline-flex; align-items: center; gap: 6px; font-weight: 700; margin-bottom: 4px;">' +
            icon('check-circle', 'nl-icon-sm') + '<span>ประเด็นสำคัญ</span>' +
            '  </div>' +
            '  <div>' + esc(s.takeaway) + '</div>' +
            '</div>'
          : '';

        stageEl.innerHTML =
          '<div class="slide-stage-meta">' +
          '  <span class="badge badge-primary">' + esc(s.tag || unit.weekLabel) + '</span>' +
          '  <span class="badge">สไลด์ที่ ' + (idx + 1) + ' จาก ' + slides.length + ' (ใช้ปุ่มลูกศรซ้าย/ขวาได้)</span>' +
          '</div>' +
          '<h2 class="slide-stage-title">' + esc(s.title) + '</h2>' +
          (s.lead ? '<p class="slide-stage-lead">' + esc(s.lead) + '</p>' : '') +
          bulletsHtml +
          tableHtml +
          takeawayHtml +
          '<div class="slide-controls">' +
          '  <button type="button" class="btn btn-secondary btn-sm" data-testid="slide-prev"' + (idx === 0 ? ' disabled' : '') + '>' +
          icon('chevron-left', 'nl-icon-sm') + '<span>สไลด์ก่อนหน้า</span>' +
          '  </button>' +
          '  <span class="slide-counter" data-testid="slide-counter">' + (idx + 1) + ' / ' + slides.length + '</span>' +
          '  <button type="button" class="btn btn-primary btn-sm" data-testid="slide-next"' + (idx === slides.length - 1 ? ' disabled' : '') + '>' +
          '<span>สไลด์ถัดไป</span>' + icon('chevron-right', 'nl-icon-sm') +
          '  </button>' +
          '</div>';
      }
    }

    function handleClick(evt) {
      var target = evt.target;
      if (!target || !target.closest) return;

      var outlineBtn = target.closest('[data-slide-index]');
      if (outlineBtn) {
        var nextIdx = parseInt(outlineBtn.getAttribute('data-slide-index'), 10);
        if (!isNaN(nextIdx) && nextIdx >= 0 && nextIdx < slides.length) {
          idx = nextIdx;
          renderSlide();
        }
        return;
      }

      if (target.closest('[data-testid="slide-prev"]')) {
        if (idx > 0) {
          idx -= 1;
          renderSlide();
        }
        return;
      }

      if (target.closest('[data-testid="slide-next"]')) {
        if (idx < slides.length - 1) {
          idx += 1;
          renderSlide();
        }
      }
    }

    function handleKeydown(evt) {
      var active = global.document && global.document.activeElement;
      if (active) {
        var tag = active.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active.isContentEditable) {
          return;
        }
      }
      if (evt.key === 'ArrowLeft') {
        if (idx > 0) {
          idx -= 1;
          renderSlide();
        }
      } else if (evt.key === 'ArrowRight') {
        if (idx < slides.length - 1) {
          idx += 1;
          renderSlide();
        }
      }
    }

    bodyEl.addEventListener('click', handleClick);
    global.document.addEventListener('keydown', handleKeydown);
    renderSlide();

    return function () {
      bodyEl.removeEventListener('click', handleClick);
      global.document.removeEventListener('keydown', handleKeydown);
    };
  }

  /* ======================================================================
     Mode 3: Study Content + Interactive Worksheet Self-Check + Reverse Bridge
     ====================================================================== */
  function getWorksheetState(unitId) {
    if (!worksheetStateByUnit[unitId]) {
      worksheetStateByUnit[unitId] = {
        answers: {},
        checked: false
      };
    }
    return worksheetStateByUnit[unitId];
  }

  function isItemCorrect(item, userVal) {
    var normUser = normalizeAnswer(userVal);
    if (!normUser) return false;
    var candidates = [item.answer].concat(Array.isArray(item.acceptedAnswers) ? item.acceptedAnswers : []);
    for (var i = 0; i < candidates.length; i++) {
      if (normalizeAnswer(candidates[i]) === normUser) return true;
    }
    return false;
  }

  function mountStudyMode(bodyEl, unit) {
    var study = unit.study || { summary: '', sections: [] };
    var worksheet = unit.worksheet || { title: 'ใบงานทบทวน', totalScore: 10, items: [] };
    var state = getWorksheetState(unit.id);

    var sectionsHtml = (study.sections || [])
      .map(function (sec) {
        var tableHtml = sec.table ? renderTableHtml(sec.table, 'study-table') : '';
        var calloutHtml = sec.callout
          ? '<div class="study-callout">' +
            '  <div style="display: inline-flex; align-items: center; gap: 6px; font-weight: 700; margin-bottom: 4px;">' +
            icon('info', 'nl-icon-sm') + '<span>ข้อควรจำและเชื่อมโยงหน้างาน</span>' +
            '  </div>' +
            '  <div>' + esc(sec.callout) + '</div>' +
            '</div>'
          : '';
        return (
          '<article class="study-section">' +
          '  <h3>' + esc(sec.heading) + '</h3>' +
          '  <p>' + esc(sec.body) + '</p>' +
          tableHtml +
          calloutHtml +
          '</article>'
        );
      })
      .join('');

    bodyEl.innerHTML =
      '<div class="study-layout">' +
      '  <section class="study-content" data-testid="study-content" aria-label="ใบเนื้อหาบทเรียน">' +
      '    <div>' +
      '      <span class="badge badge-primary">' + icon('book', 'nl-icon-sm') + '<span>ใบเนื้อหาประจำ' + esc(unit.weekLabel) + '</span></span>' +
      '      <h2 class="section-title" style="margin-top: 8px;">สรุปองค์ความรู้สำหรับอ่านทบทวน</h2>' +
      '      <p class="section-subtitle" style="margin-top: 6px;">' + esc(study.summary) + '</p>' +
      '    </div>' +
      sectionsHtml +
      '  </section>' +
      '  <section class="worksheet-quiz" data-testid="worksheet-quiz" aria-label="ใบงานทบทวนพร้อมเฉลย" id="worksheet-quiz-section"></section>' +
      '  <div class="reverse-bridge">' +
      '    <div class="reverse-bridge-copy">' +
      '      <span>ทบทวนใบเนื้อหาและใบงานครบแล้ว? พร้อมกลับไปลงมือทดลองในกิจกรรมโต้ตอบได้ทันที</span>' +
      '    </div>' +
      '    <div class="review-bridge-actions">' +
      '      <a href="#/unit/' + esc(unit.id) + '/slides" class="btn btn-secondary btn-sm" data-testid="jump-to-slides">' +
      icon('slides', 'nl-icon-sm') + '<span>เปิดสไลด์บทเรียน</span>' +
      '      </a>' +
      '      <a href="#/unit/' + esc(unit.id) + '/lab" class="btn btn-primary btn-sm" data-testid="jump-to-lab">' +
      icon('flask', 'nl-icon-sm') + '<span>พร้อมแล้ว? ทดลองเล่นกิจกรรมโต้ตอบ</span>' +
      '      </a>' +
      '    </div>' +
      '  </div>' +
      '</div>';

    var quizEl = bodyEl.querySelector('#worksheet-quiz-section');

    function renderWorksheet() {
      if (!quizEl) return;
      var items = Array.isArray(worksheet.items) ? worksheet.items : [];
      var totalScore = worksheet.totalScore || 0;
      var earnedScore = 0;
      var correctCount = 0;

      if (state.checked) {
        for (var k = 0; k < items.length; k++) {
          if (isItemCorrect(items[k], state.answers[items[k].id])) {
            earnedScore += Number(items[k].points || 0);
            correctCount += 1;
          }
        }
      }

      var pct = totalScore > 0 ? Math.round((earnedScore / totalScore) * 100) : 0;
      var bannerInnerHtml =
        '  <span style="display: inline-flex; align-items: center; gap: 8px;">' + icon(pct >= 70 ? 'award' : 'info', 'nl-icon-sm') +
        '<span>ผลตรวจใบงาน: ได้ ' + earnedScore + ' / ' + totalScore + ' คะแนน (' + pct + '%) — ถูก ' + correctCount + ' จาก ' + items.length + ' ข้อ</span></span>' +
        '  <span class="badge ' + (pct >= 70 ? 'badge-demo' : 'badge-planned') + '">' +
        (pct >= 70 ? 'ผ่านเกณฑ์ร้อยละ 70' : 'แนะนำอ่านใบเนื้อหาและลองทบทวนอีกครั้ง') +
        '  </span>';
      var bannerHtml = state.checked
        ? '<div class="quiz-score-banner" data-testid="worksheet-score-banner" role="status">' + bannerInnerHtml + '</div>'
        : '';

      var itemsHtml = items
        .map(function (item, idx) {
          var savedVal = state.answers[item.id] || '';
          var inputHtml = '';

          if (item.type === 'choice' && Array.isArray(item.options)) {
            var displayOptions = getOrderedOptions(item);
            inputHtml =
              '<div class="quiz-options">' +
              displayOptions
                .map(function (opt) {
                  var checkedAttr = savedVal === opt ? ' checked' : '';
                  return (
                    '<label class="quiz-option">' +
                    '  <input type="radio" name="q-' + esc(item.id) + '" value="' + esc(opt) + '" data-quiz-choice="' + esc(item.id) + '"' + checkedAttr + ' />' +
                    '  <span>' + esc(opt) + '</span>' +
                    '</label>'
                  );
                })
                .join('') +
              '</div>';
          } else {
            inputHtml =
              '<input type="text" class="quiz-input" data-quiz-input="' + esc(item.id) + '"' +
              ' placeholder="พิมพ์คำตอบที่นี่ (เช่น ตัวเลข, IPv6 ย่อ, ชื่อคำสั่ง CLI)"' +
              ' value="' + esc(savedVal) + '" aria-label="คำตอบข้อที่ ' + (idx + 1) + '" />';
          }

          var feedbackHtml = '';
          if (state.checked) {
            var ok = isItemCorrect(item, savedVal);
            feedbackHtml =
              '<div class="quiz-feedback ' + (ok ? 'is-correct' : 'is-wrong') + '" data-testid="quiz-feedback-' + esc(item.id) + '">' +
              '  <div style="display: flex; align-items: center; gap: 6px; font-weight: 700; margin-bottom: 4px;">' +
              icon(ok ? 'check-circle' : 'x-circle', 'nl-icon-sm') +
              '    <span>' + (ok
                ? 'ถูกต้อง (+' + esc(item.points) + ' คะแนน)'
                : 'ยังไม่ถูกต้อง — เฉลย: ' + esc(item.answer)) + '</span>' +
              '  </div>' +
              '  <div><strong>คำอธิบาย:</strong> ' + esc(item.explanation) + '</div>' +
              '</div>';
          }

          return (
            '<div class="quiz-item" data-quiz-item="' + esc(item.id) + '">' +
            '  <div class="quiz-prompt-row">' +
            '    <p><strong>ข้อที่ ' + (idx + 1) + '.</strong> ' + esc(item.prompt) + '</p>' +
            '    <span class="badge">' + esc(item.points) + ' คะแนน</span>' +
            '  </div>' +
            inputHtml +
            feedbackHtml +
            '</div>'
          );
        })
        .join('');

      quizEl.innerHTML =
        '<div class="quiz-header">' +
        '  <div>' +
        '    <span class="badge badge-accent">' + icon('check-circle', 'nl-icon-sm') + '<span>แบบฝึกทบทวนพร้อมตรวจคำตอบทันที</span></span>' +
        '    <h2 class="section-title" style="margin-top: 8px;">' + esc(worksheet.title) + '</h2>' +
        '    <p class="section-subtitle" style="margin-top: 4px;">ประมวลผลตรวจคะแนนและแสดงเฉลยในหน่วยความจำทันที พร้อมระบบป้องกันการแก้ไขผลคะแนนบนหน้าเว็บ</p>' +
        '  </div>' +
        '  <span class="badge badge-primary">คะแนนเต็ม ' + esc(totalScore) + ' คะแนน</span>' +
        '</div>' +
        bannerHtml +
        '<div style="display: grid; gap: 16px;">' + itemsHtml + '</div>' +
        '<div class="quiz-actions">' +
        '  <button type="button" class="btn btn-primary" data-testid="check-worksheet-btn">' +
        icon('check-circle', 'nl-icon-sm') + '<span>ตรวจคำตอบและดูเฉลย</span>' +
        '  </button>' +
        '  <button type="button" class="btn btn-secondary" data-testid="reset-worksheet-btn">' +
        icon('refresh', 'nl-icon-sm') + '<span>ล้างคำตอบทำใหม่</span>' +
        '  </button>' +
        '</div>';

      if (NetLab.security) {
        if (state.checked) {
          var liveBanner = quizEl.querySelector('[data-testid="worksheet-score-banner"]');
          if (liveBanner && typeof NetLab.security.guardScoreElement === 'function') {
            NetLab.security.guardScoreElement(liveBanner, bannerInnerHtml);
          }
        } else if (typeof NetLab.security.disconnectScoreGuard === 'function') {
          NetLab.security.disconnectScoreGuard();
        }
      }
    }

    function handleInput(evt) {
      var target = evt.target;
      if (!target) return;
      var inputId = target.getAttribute('data-quiz-input');
      if (inputId) {
        state.answers[inputId] = target.value;
      }
    }

    function handleChange(evt) {
      var target = evt.target;
      if (!target) return;
      var choiceId = target.getAttribute('data-quiz-choice');
      if (choiceId) {
        state.answers[choiceId] = target.value;
      }
    }

    function handleClick(evt) {
      var target = evt.target;
      if (!target || !target.closest) return;

      if (target.closest('[data-testid="check-worksheet-btn"]')) {
        state.checked = true;
        renderWorksheet();
        var banner = quizEl.querySelector('[data-testid="worksheet-score-banner"]');
        if (banner && typeof banner.scrollIntoView === 'function') {
          banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        return;
      }

      if (target.closest('[data-testid="reset-worksheet-btn"]')) {
        state.answers = {};
        state.checked = false;
        renderWorksheet();
      }
    }

    quizEl.addEventListener('input', handleInput);
    quizEl.addEventListener('change', handleChange);
    quizEl.addEventListener('click', handleClick);
    renderWorksheet();

    return function () {
      if (NetLab.security && typeof NetLab.security.disconnectScoreGuard === 'function') {
        NetLab.security.disconnectScoreGuard();
      }
      quizEl.removeEventListener('input', handleInput);
      quizEl.removeEventListener('change', handleChange);
      quizEl.removeEventListener('click', handleClick);
    };
  }

  /* ======================================================================
     Public Entry: window.NetLab.renderUnitWorkspace(container, unitId, mode, ctx)
     ====================================================================== */
  NetLab.renderUnitWorkspace = function (container, unitId, mode, ctx) {
    if (!container) return function () {};

    var units = NetLab.DEMO_UNITS || {};
    var unit = units[unitId];
    if (!unit) {
      container.innerHTML =
        '<div class="container"><div class="card" data-testid="planned-unit-fallback"><p>ไม่พบข้อมูลหน่วยการเรียน</p></div></div>';
      return function () {};
    }

    var safeMode = mode === 'slides' || mode === 'study' ? mode : 'lab';
    var meta = NetLab.COURSE_META || { code: '21900-1005' };
    var modeLabel = safeMode === 'slides' ? 'สไลด์เนื้อหา' : safeMode === 'study' ? 'ใบเนื้อหาและใบงาน' : 'กิจกรรมทดลองโต้ตอบ';
    document.title = unit.weekLabel + ' (' + modeLabel + ') | ' + meta.code;

    container.innerHTML =
      '<div class="container">' +
      renderHeaderHtml(unit, safeMode) +
      '  <div id="workspace-mode-body"></div>' +
      '</div>';

    var bodyEl = container.querySelector('#workspace-mode-body');
    var switcherSelect = container.querySelector('[data-unit-select]');
    function onSwitchSelectChange() {
      var targetUnit = switcherSelect.value;
      if (targetUnit) {
        global.location.hash = '#/unit/' + targetUnit + '/' + safeMode;
      }
    }
    if (switcherSelect) {
      switcherSelect.addEventListener('change', onSwitchSelectChange);
    }

    var modeUnmount = null;

    if (safeMode === 'slides') {
      modeUnmount = mountSlidesMode(bodyEl, unit, ctx);
    } else if (safeMode === 'study') {
      modeUnmount = mountStudyMode(bodyEl, unit, ctx);
    } else {
      modeUnmount = mountLabMode(bodyEl, unit, ctx);
    }

    var cleaned = false;
    function unmount() {
      if (cleaned) return;
      cleaned = true;
      if (switcherSelect) {
        switcherSelect.removeEventListener('change', onSwitchSelectChange);
      }
      if (typeof modeUnmount === 'function') {
        try {
          modeUnmount();
        } catch (e) {
          /* ignore cleanup errors */
        }
        modeUnmount = null;
      }
    }

    if (ctx && ctx.signal) {
      if (ctx.signal.aborted) {
        unmount();
      } else {
        ctx.signal.addEventListener('abort', unmount, { once: true });
      }
    }

    return unmount;
  };
})(window);
