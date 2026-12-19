/* ==========================================================================
   NetLab 21900-1005 — Teacher Guide, Local Progress & Projector-Safe Control Panel
   Route: #/teacher-guide
   Security invariant:
   - Strictly locked by default on load (in-memory only)
   - Locked DOM NEVER reveals the bypass shortcut string or student-clickable resets
   Owner: คุณ ชนกันต์ แสงขัติย์ (Chanakan)
   ========================================================================== */
(function (global) {
  'use strict';

  var NetLab = global.NetLab = global.NetLab || {};

  function esc(str) {
    return NetLab.escapeHtml ? NetLab.escapeHtml(str) : String(str || '');
  }

  function icon(name, cls) {
    return NetLab.icons && NetLab.icons.svg ? NetLab.icons.svg(name, cls) : '';
  }

  NetLab.renderTeacherGuideView = function (container, ctx) {
    if (!container) return function () {};

    var meta = NetLab.COURSE_META || { code: '21900-1005', titleTh: 'เครือข่ายคอมพิวเตอร์' };
    document.title = 'คู่มือครู & สถานะการเรียนเฉพาะเครื่อง | ' + meta.code + ' ' + meta.titleTh;

    var pinFormOpen = false;
    var pinErrorMsg = '';
    var actionNotice = '';

    function padWeek(n) {
      return 'w' + (n < 10 ? '0' + n : String(n));
    }

    function getStatusText(status) {
      if (status === 'complete') {
        return '<span class="badge badge-demo progress-badge is-complete">' + icon('check-circle', 'nl-icon-sm') + '<span>✓ เรียนแล้ว</span></span>';
      }
      if (status === 'in-progress') {
        return '<span class="badge badge-primary progress-badge is-progress">' + icon('clock', 'nl-icon-sm') + '<span>กำลังเรียน</span></span>';
      }
      return '<span class="badge progress-badge"><span>ยังไม่เริ่ม</span></span>';
    }

    function renderView() {
      var weeks = Array.isArray(NetLab.WEEKS) ? NetLab.WEEKS : [];
      var termsCount = Array.isArray(NetLab.GLOSSARY_TERMS) ? NetLab.GLOSSARY_TERMS.length : 48;
      var summary = NetLab.progress && typeof NetLab.progress.getCourseSummary === 'function'
        ? NetLab.progress.getCourseSummary()
        : { completedWeeks: 0, totalWeeks: 17, pct: 0 };
      var flashStats = NetLab.progress && typeof NetLab.progress.getFlashcardStats === 'function'
        ? NetLab.progress.getFlashcardStats(termsCount)
        : { mastered: 0, review: 0, unseen: termsCount };
      var fullState = NetLab.progress && typeof NetLab.progress.getState === 'function'
        ? NetLab.progress.getState()
        : { lessons: {} };
      var unlocked = Boolean(NetLab.teacherAuth && typeof NetLab.teacherAuth.isUnlocked === 'function' && NetLab.teacherAuth.isUnlocked());

      var progressRowsHtml = weeks
        .map(function (w) {
          var wkId = w.demoUnitId || padWeek(w.week);
          var lesson = (fullState.lessons && fullState.lessons[wkId]) || {};
          var checklistSum = NetLab.progress && typeof NetLab.progress.getUnitChecklistSummary === 'function'
            ? NetLab.progress.getUnitChecklistSummary(wkId)
            : { done: 0, total: 0, pct: 0 };
          var status = NetLab.progress && typeof NetLab.progress.getLessonStatus === 'function'
            ? NetLab.progress.getLessonStatus(wkId)
            : 'not-started';

          var scoreText = lesson.lastScore
            ? lesson.lastScore.earned + ' / ' + lesson.lastScore.total + ' (' + lesson.lastScore.pct + '%)'
            : 'ยังไม่ตรวจ';
          var overrideBadge = lesson.manualOverride === true
            ? '<span class="badge badge-demo">ครูตั้ง ✓</span>'
            : lesson.manualOverride === false
              ? '<span class="badge badge-planned">ครูตั้งยังไม่ผ่าน</span>'
              : '<span class="badge">อัตโนมัติ</span>';

          return (
            '<tr data-testid="teacher-progress-row-' + esc(wkId) + '">' +
            '  <td class="mono"><strong>ส.' + esc(w.week) + '</strong></td>' +
            '  <td><a href="#/unit/' + esc(wkId) + '/lab">' + esc(w.title) + '</a></td>' +
            '  <td>' + (lesson.slidesRead ? 'อ่านแล้ว' : '—') + '</td>' +
            '  <td>' + (lesson.studyRead ? 'อ่านแล้ว' : '—') + '</td>' +
            '  <td class="mono">' + esc(scoreText) + '</td>' +
            '  <td class="mono">' + checklistSum.done + ' / ' + checklistSum.total + '</td>' +
            '  <td>' + overrideBadge + '</td>' +
            '  <td>' + getStatusText(status) + '</td>' +
            '</tr>'
          );
        })
        .join('');

      var controlPanelHtml = '';
      if (!unlocked) {
        // Projector-safe locked panel: zero bypass shortcut text & zero reset/override buttons
        controlPanelHtml =
          '<section class="card teacher-control-panel is-locked" data-testid="teacher-panel-locked">' +
          '  <div class="teacher-control-head">' +
          '    <div class="teacher-lock-badge">' +
          '      <span class="pillar-icon-box">' + icon('lock', 'nl-icon') + '</span>' +
          '      <div>' +
          '        <h2 class="section-title">แผงควบคุมสำหรับครูผู้สอน (ล็อกไว้เพื่อความปลอดภัยหน้าจอโปรเจกเตอร์)</h2>' +
          '        <p class="section-subtitle">ระบบซ่อนปุ่มปรับสถานะและปุ่มรีเซ็ตทั้งหมดโดยอัตโนมัติ ป้องกันไม่ให้นักเรียนกดเปลี่ยนสถานะบนหน้าจอระหว่างสอน</p>' +
          '      </div>' +
          '    </div>' +
          '  </div>' +
          '  <div class="teacher-locked-actions">' +
          '    <button type="button" class="btn btn-primary" data-testid="teacher-unlock-btn">' +
          icon('unlock', 'nl-icon-sm') + '<span>ปลดล็อกด้วยรหัสผ่านผู้สอน</span></button>' +
          '    <span class="teacher-shortcut-hint">หรือใช้คีย์ลัดเฉพาะผู้สอน</span>' +
          '  </div>' +
          (pinFormOpen
            ? '<form class="teacher-pin-form" data-testid="teacher-pin-form" id="teacher-pin-form">' +
              '  <label for="teacher-pin-input" style="font-weight: 600; font-size: var(--text-sm);">กรอกรหัสผ่านผู้สอน (PIN):</label>' +
              '  <div class="teacher-pin-row">' +
              '    <input type="password" inputmode="numeric" autocomplete="off" class="form-input" id="teacher-pin-input" data-testid="teacher-pin-input" placeholder="รหัสผ่านผู้สอน" aria-label="รหัสผ่านผู้สอน" />' +
              '    <button type="submit" class="btn btn-primary btn-sm" data-testid="teacher-pin-submit">ยืนยันปลดล็อก</button>' +
              '    <button type="button" class="btn btn-ghost btn-sm" data-testid="teacher-pin-cancel">ยกเลิก</button>' +
              '  </div>' +
              (pinErrorMsg
                ? '<div class="feedback-box is-error" data-testid="teacher-pin-error" role="alert">' + esc(pinErrorMsg) + '</div>'
                : '') +
              '</form>'
            : '') +
          '</section>';
      } else {
        var overrideRowsHtml = weeks
          .map(function (w) {
            var wkId = w.demoUnitId || padWeek(w.week);
            var lesson = (fullState.lessons && fullState.lessons[wkId]) || {};
            var curVal = lesson.manualOverride === true ? 'true' : lesson.manualOverride === false ? 'false' : 'auto';
            return (
              '<div class="teacher-override-row">' +
              '  <div class="teacher-override-label"><span class="mono badge">ส.' + esc(w.week) + '</span> <span>' + esc(w.title) + '</span></div>' +
              '  <select class="form-select teacher-override-select" data-teacher-override="' + esc(wkId) + '" aria-label="กำหนดสถานะสัปดาห์ที่ ' + esc(w.week) + '">' +
              '    <option value="auto"' + (curVal === 'auto' ? ' selected' : '') + '>อัตโนมัติ (ตามการเรียนจริง)</option>' +
              '    <option value="true"' + (curVal === 'true' ? ' selected' : '') + '>ตั้งเป็น ✓ ผ่านแล้ว</option>' +
              '    <option value="false"' + (curVal === 'false' ? ' selected' : '') + '>ตั้งเป็นยังไม่เรียน</option>' +
              '  </select>' +
              '</div>'
            );
          })
          .join('');

        controlPanelHtml =
          '<section class="card teacher-control-panel is-unlocked" data-testid="teacher-panel-unlocked">' +
          '  <div class="teacher-control-head">' +
          '    <div class="teacher-lock-badge">' +
          '      <span class="pillar-icon-box">' + icon('unlock', 'nl-icon') + '</span>' +
          '      <div>' +
          '        <span class="badge badge-demo">ปลดล็อกโหมดผู้สอนแล้ว (เฉพาะเซสชันนี้)</span>' +
          '        <h2 class="section-title" style="margin-top: 6px;">แผงควบคุมครูผู้สอน (จัดการสถานะบนเครื่องนี้)</h2>' +
          '      </div>' +
          '    </div>' +
          '    <button type="button" class="btn btn-secondary btn-sm" data-testid="teacher-lock-btn">' +
          icon('lock', 'nl-icon-sm') + '<span>ล็อกแผงควบคุมครูทันที</span></button>' +
          '  </div>' +
          (actionNotice
            ? '<div class="feedback-box is-success" role="status">' + esc(actionNotice) + '</div>'
            : '') +
          '  <div class="teacher-bulk-actions">' +
          '    <button type="button" class="btn btn-primary btn-sm" data-testid="teacher-mark-all-btn">' +
          icon('check-circle', 'nl-icon-sm') + '<span>ทำเครื่องหมาย ✓ ครบ 17 สัปดาห์ (สาธิต)</span></button>' +
          '    <button type="button" class="btn btn-secondary btn-sm" data-testid="teacher-reset-checklists-btn">' +
          icon('refresh', 'nl-icon-sm') + '<span>รีเซ็ต Checklist ปฏิบัติการทั้งหมด</span></button>' +
          '    <button type="button" class="btn btn-secondary btn-sm" data-testid="teacher-reset-flashcards-btn">' +
          icon('refresh', 'nl-icon-sm') + '<span>รีเซ็ตสถานะ Flashcards</span></button>' +
          '    <button type="button" class="btn btn-ghost btn-sm" data-testid="teacher-reset-all-btn">' +
          icon('trash', 'nl-icon-sm') + '<span>ล้างความก้าวหน้าทั้งหมดในเครื่องนี้</span></button>' +
          '  </div>' +
          '  <details class="objectives-disclosure" style="margin-top: 8px;">' +
          '    <summary>' + icon('sliders', 'nl-icon-sm') + '<span>ปรับสถานะรายสัปดาห์ด้วยตนเอง (w01–w17)</span></summary>' +
          '    <div class="teacher-override-grid">' + overrideRowsHtml + '</div>' +
          '  </details>' +
          '</section>';
      }

      container.innerHTML =
        '<div class="container teacher-guide-panel" id="teacher-guide-root" data-testid="teacher-guide-panel">' +
        '  <section class="page-header-card">' +
        '    <span class="badge badge-primary">' + icon('users', 'nl-icon-sm') + '<span>สำหรับครูผู้สอนและผู้เรียน (Local-Only Classroom Mode)</span></span>' +
        '    <h1 class="page-title" style="margin-top: 10px;">คู่มือครู &amp; สถานะการเรียนเฉพาะเครื่อง</h1>' +
        '    <p class="section-subtitle">ติดตามความคืบหน้าการเปิดอ่านสไลด์ ใบเนื้อหา คะแนนใบงาน และ Checklist ปฏิบัติการครบทั้ง 17 สัปดาห์ พร้อมคู่มือการสอนในห้องเรียน</p>' +
        '    <div class="local-notice-banner" data-testid="local-only-notice">' +
        icon('info', 'nl-icon-sm') +
        '      <span>บันทึกสถานะเฉพาะบนเบราว์เซอร์เครื่องนี้เท่านั้น (Local-Only — ไม่ใช้ระบบ Login หรือฐานข้อมูลหลังบ้าน)</span>' +
        '    </div>' +
        '  </section>' +

        '  <section class="card">' +
        '    <div class="teacher-summary-head">' +
        '      <div>' +
        '        <h2 class="section-title">สรุปความก้าวหน้าบนเครื่องนี้</h2>' +
        '        <p class="section-subtitle">บทเรียนจะขึ้นเครื่องหมาย ✓ เรียนแล้ว เมื่อตรวจใบงานผ่าน &ge; 70% หรือติ๊ก Checklist ปฏิบัติการครบ 100% หรืออ่านครบทั้งสไลด์และใบเนื้อหา</p>' +
        '      </div>' +
        '      <div class="teacher-meter-box">' +
        '        <div class="teacher-meter-value mono" data-testid="course-completion-meter">' + summary.completedWeeks + ' / ' + summary.totalWeeks + ' สัปดาห์ (' + summary.pct + '%)</div>' +
        '        <div class="practice-progress-track" aria-hidden="true"><div class="practice-progress-fill" style="width: ' + summary.pct + '%;"></div></div>' +
        '        <div style="font-size: var(--text-xs); color: var(--ink-muted);">Flashcards: จำได้แล้ว ' + flashStats.mastered + ' • ทบทวน ' + flashStats.review + ' • ยังไม่ระบุ ' + flashStats.unseen + '</div>' +
        '      </div>' +
        '    </div>' +
        '    <div class="table-scroll" style="margin-top: 16px;">' +
        '      <table class="data-table" data-testid="teacher-progress-table">' +
        '        <thead>' +
        '          <tr>' +
        '            <th scope="col">สัปดาห์</th>' +
        '            <th scope="col">หัวข้อบทเรียน</th>' +
        '            <th scope="col">สไลด์</th>' +
        '            <th scope="col">ใบเนื้อหา</th>' +
        '            <th scope="col">ใบงานล่าสุด</th>' +
        '            <th scope="col">Checklist ปฏิบัติ</th>' +
        '            <th scope="col">โหมดสถานะ</th>' +
        '            <th scope="col">ผลสรุป</th>' +
        '          </tr>' +
        '        </thead>' +
        '        <tbody>' + progressRowsHtml + '</tbody>' +
        '      </table>' +
        '    </div>' +
        '  </section>' +

        controlPanelHtml +

        '  <section class="card">' +
        '    <span class="badge badge-accent">' + icon('book', 'nl-icon-sm') + '<span>แนวทางการใช้สอน 4 เสาหลักในห้องเรียน (180 นาที/สัปดาห์)</span></span>' +
        '    <h2 class="section-title" style="margin-top: 10px;">คู่มือการใช้งานสื่อการสอนสำหรับครูผู้สอน</h2>' +
        '    <div class="lab-grid-2" style="margin-top: 16px;">' +
        '      <div class="card-muted">' +
        '        <h3 class="practice-subhead">1. ขั้นนำเข้าสู่บทเรียน &amp; ทฤษฎี (60 นาที)</h3>' +
        '        <p style="font-size: var(--text-sm); color: var(--ink-muted); margin-top: 6px;">เปิดแท็บ <strong>1. สไลด์เนื้อหา</strong> เพื่อฉายขึ้นโปรเจกเตอร์ พร้อมไดอะแกรม SVG ประกอบการอธิบาย และให้ผู้เรียนกดคีย์ลัด <code>/</code> เพื่อค้นหาคำศัพท์ในคลัง Flashcards ควบคู่กัน</p>' +
        '      </div>' +
        '      <div class="card-muted">' +
        '        <h3 class="practice-subhead">2. ขั้นทดลอง &amp; ทบทวนความเข้าใจ (60 นาที)</h3>' +
        '        <p style="font-size: var(--text-sm); color: var(--ink-muted); margin-top: 6px;">ให้ผู้เรียนลงมือเล่น <strong>3. กิจกรรมทดลอง (Lab)</strong> เช่น จำลอง DORA, Subnetting, เข้าหัวสาย RJ-45 หรือ Firewall ก่อนทำแบบฝึกหัดใน <strong>2. ใบเนื้อหา &amp; ใบงาน</strong> (เกณฑ์ผ่าน 70%)</p>' +
        '      </div>' +
        '      <div class="card-muted">' +
        '        <h3 class="practice-subhead">3. ขั้นปฏิบัติงานจริงหน้างาน &amp; Rubric (60 นาที)</h3>' +
        '        <p style="font-size: var(--text-sm); color: var(--ink-muted); margin-top: 6px;">ใช้แท็บเสาเสริม <strong>4. คู่มือปฏิบัติการ &amp; Rubric</strong> ให้นักศึกษาติ๊ก Checklist ขั้นตอนการปฏิบัติจริงจากแผนปฏิบัติ ส.1–17 พร้อมตรวจสอบเกณฑ์คะแนน Rubric</p>' +
        '      </div>' +
        '      <div class="card-muted">' +
        '        <h3 class="practice-subhead">4. ความปลอดภัยในห้องเรียน</h3>' +
        '        <p style="font-size: var(--text-sm); color: var(--ink-muted); margin-top: 6px;">ระบบป้องกัน DevTools และการแก้ไขคะแนนหน้าเว็บทำงานอัตโนมัติ แผงควบคุมครูจะล็อกไว้เสมอเมื่อเปิดหน้าเว็บใหม่เพื่อความปลอดภัยเวลาฉายขึ้นจอ</p>' +
        '      </div>' +
        '    </div>' +
        '  </section>' +
        '</div>';
    }

    function handleClick(evt) {
      var target = evt.target;
      if (!target || !target.closest) return;

      if (target.closest('[data-testid="teacher-unlock-btn"]')) {
        pinFormOpen = !pinFormOpen;
        pinErrorMsg = '';
        renderView();
        var pinInput = container.querySelector('[data-testid="teacher-pin-input"]');
        if (pinInput) pinInput.focus();
        return;
      }

      if (target.closest('[data-testid="teacher-pin-cancel"]')) {
        pinFormOpen = false;
        pinErrorMsg = '';
        renderView();
        return;
      }

      if (target.closest('[data-testid="teacher-lock-btn"]')) {
        pinFormOpen = false;
        pinErrorMsg = '';
        actionNotice = '';
        if (NetLab.teacherAuth && typeof NetLab.teacherAuth.lock === 'function') {
          NetLab.teacherAuth.lock();
        }
        renderView();
        return;
      }

      if (target.closest('[data-testid="teacher-mark-all-btn"]')) {
        if (NetLab.progress && NetLab.progress.markAllComplete()) {
          actionNotice = 'ตั้งค่าสถานะ ✓ เรียนแล้วครบทั้ง 17 สัปดาห์เรียบร้อย (เฉพาะเครื่องนี้)';
        }
        renderView();
        return;
      }

      if (target.closest('[data-testid="teacher-reset-checklists-btn"]')) {
        if (NetLab.progress && NetLab.progress.resetAllChecklists()) {
          actionNotice = 'รีเซ็ต Checklist ปฏิบัติการทั้งหมดเรียบร้อย';
        }
        renderView();
        return;
      }

      if (target.closest('[data-testid="teacher-reset-flashcards-btn"]')) {
        if (NetLab.progress && NetLab.progress.resetFlashcards()) {
          actionNotice = 'รีเซ็ตสถานะ Flashcards ทั้งหมดเรียบร้อย';
        }
        renderView();
        return;
      }

      if (target.closest('[data-testid="teacher-reset-all-btn"]')) {
        if (NetLab.progress && NetLab.progress.resetAllProgress()) {
          actionNotice = 'ล้างข้อมูลความก้าวหน้าทั้งหมดบนเครื่องนี้เรียบร้อย';
        }
        renderView();
      }
    }

    function handleSubmit(evt) {
      var form = evt.target;
      if (!form || form.id !== 'teacher-pin-form') return;
      evt.preventDefault();
      var input = container.querySelector('[data-testid="teacher-pin-input"]');
      var pinVal = input ? input.value : '';
      if (NetLab.teacherAuth && NetLab.teacherAuth.unlockWithPin(pinVal)) {
        pinFormOpen = false;
        pinErrorMsg = '';
        actionNotice = 'ปลดล็อกแผงควบคุมครูผู้สอนสำเร็จ';
        renderView();
      } else {
        pinErrorMsg = 'รหัสผ่านผู้สอนไม่ถูกต้อง';
        renderView();
        var nextInput = container.querySelector('[data-testid="teacher-pin-input"]');
        if (nextInput) {
          nextInput.focus();
        }
      }
    }

    function handleChange(evt) {
      var target = evt.target;
      if (!target) return;
      var wkId = target.getAttribute('data-teacher-override');
      if (!wkId || !NetLab.progress) return;
      var val = target.value;
      var parsed = val === 'true' ? true : val === 'false' ? false : null;
      NetLab.progress.setManualOverride(wkId, parsed);
      actionNotice = 'อัปเดตสถานะของ ' + wkId.toUpperCase() + ' เรียบร้อย';
      renderView();
    }

    function onTeacherToggle() {
      pinFormOpen = false;
      pinErrorMsg = '';
      renderView();
    }

    var listenerOpts = ctx && ctx.signal ? { signal: ctx.signal } : false;
    container.addEventListener('click', handleClick, listenerOpts);
    container.addEventListener('submit', handleSubmit, listenerOpts);
    container.addEventListener('change', handleChange, listenerOpts);
    global.addEventListener('netlab:teacher-toggle', onTeacherToggle, listenerOpts);

    renderView();

    return function () {
      if (!listenerOpts) {
        container.removeEventListener('click', handleClick);
        container.removeEventListener('submit', handleSubmit);
        container.removeEventListener('change', handleChange);
        global.removeEventListener('netlab:teacher-toggle', onTeacherToggle);
      }
    };
  };
})(window);
