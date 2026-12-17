/* ==========================================================================
   Week 12 Interactive Lab: Linux chmod Studio & Windows NTFS vs Share Simulator
   Course: 21900-1005 เครือข่ายคอมพิวเตอร์ (ปวช.1)
   Owner: คุณ ชนกันต์ แสงขัติย์ (Chanakan)
   ========================================================================== */
(function (global) {
  'use strict';

  global.NetLab = global.NetLab || {};
  global.NetLab.labs = global.NetLab.labs || {};

  function escapeHtml(str) {
    if (global.NetLab && typeof global.NetLab.escapeHtml === 'function') {
      return global.NetLab.escapeHtml(str);
    }
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function icon(name) {
    if (global.NetLab && global.NetLab.icons && typeof global.NetLab.icons.svg === 'function') {
      var rendered = global.NetLab.icons.svg(name, 'nl-ico');
      if (rendered) return rendered;
    }
    var map = {
      lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      check: '<polyline points="20 6 9 17 4 12"/>'
    };
    return '<svg class="nl-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (map[name] || '<circle cx="12" cy="12" r="9"/>') + '</svg>';
  }

  function injectStyles() {
    if (document.getElementById('w12-lab-style')) return;
    var style = document.createElement('style');
    style.id = 'w12-lab-style';
    style.textContent = [
      '.w12-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); min-width: 0; }',
      '.w12-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w12-tab { min-height: 44px; padding: 10px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-family: var(--font-sans); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }',
      '.w12-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w12-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w12-panel { display: none; min-width: 0; }',
      '.w12-panel.active { display: block; }',
      '.w12-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w12-card-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }',
      '.w12-card-title { margin: 0; font-size: 1.08rem; font-weight: 700; color: var(--ink); display: inline-flex; align-items: center; gap: 8px; }',
      '.w12-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; background: var(--primary-soft); color: var(--primary-ink); border: 1px solid var(--border); }',
      '.w12-badge.accent { background: var(--accent-soft); color: var(--accent-ink); }',
      '.w12-badge.amber { background: var(--amber-soft); color: var(--amber-ink); }',
      '.w12-badge.success { background: var(--success-soft); color: var(--success-ink); }',
      '.w12-badge.danger { background: var(--danger-soft); color: var(--danger-ink); }',
      '.w12-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }',
      '.w12-btn { min-height: 40px; padding: 8px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }',
      '.w12-btn:hover { border-color: var(--primary); }',
      '.w12-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w12-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w12-btn.solved { border-color: var(--success); background: var(--success-soft); color: var(--success-ink); }',
      '.w12-chmod-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 12px; }',
      '.w12-role-box { padding: 14px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); display: flex; flex-direction: column; gap: 10px; min-width: 0; }',
      '.w12-role-head { display: flex; justify-content: space-between; align-items: center; gap: 6px; }',
      '.w12-role-digit { font-family: var(--font-mono); font-size: 1.45rem; font-weight: 800; color: var(--primary-ink); }',
      '.w12-toggle-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }',
      '.w12-toggle { min-height: 54px; padding: 6px; border-radius: var(--radius-md); border: 2px solid var(--border); background: var(--surface); color: var(--ink-muted); font-family: var(--font-mono); font-weight: 700; font-size: 0.9rem; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; }',
      '.w12-toggle:hover { border-color: var(--primary); }',
      '.w12-toggle.on { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w12-toggle small { font-size: 0.72rem; opacity: 0.9; font-family: var(--font-sans); }',
      '.w12-readout { margin-top: 14px; padding: 14px 16px; border-radius: var(--radius-lg); background: var(--terminal-bg); color: var(--terminal-ink); border: 1px solid var(--terminal-border); display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; font-family: var(--font-mono); }',
      '.w12-readout-k { font-size: 0.74rem; color: var(--terminal-muted); font-family: var(--font-sans); }',
      '.w12-readout-v { font-size: 1.15rem; font-weight: 700; color: var(--terminal-accent); margin-top: 3px; word-break: break-word; }',
      '.w12-mission-box { margin-top: 14px; padding: 14px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); display: flex; flex-direction: column; gap: 10px; }',
      '.w12-ntfs-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; margin-top: 12px; align-items: start; }',
      '.w12-ntfs-grid > div { min-width: 0; }',
      '.w12-field { display: flex; flex-direction: column; gap: 5px; margin-bottom: 10px; min-width: 0; }',
      '.w12-label { font-size: 0.85rem; font-weight: 700; color: var(--ink-muted); }',
      '.w12-select { min-height: 40px; width: 100%; min-width: 0; padding: 7px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; }',
      '.w12-select:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',
      '.w12-step-list { display: flex; flex-direction: column; gap: 8px; }',
      '.w12-step { padding: 10px 12px; border-radius: var(--radius-md); border: 1px solid var(--border); background: var(--surface); font-size: 0.88rem; line-height: 1.5; }',
      '.w12-caps { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }',
      '.w12-cap { padding: 5px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; border: 1px solid var(--border); }',
      '.w12-cap.yes { background: var(--success-soft); color: var(--success-ink); border-color: var(--success); }',
      '.w12-cap.no { background: var(--danger-soft); color: var(--danger-ink); border-color: var(--danger); }',
      '.w12-feedback { margin-top: 10px; padding: 12px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); font-size: 0.9rem; line-height: 1.55; color: var(--ink); }',
      '.w12-feedback.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w12-feedback.warn { background: var(--amber-soft); border-color: var(--amber); color: var(--amber-ink); }',
      '.w12-feedback.err { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '@media (max-width: 900px) { .w12-chmod-grid, .w12-readout, .w12-ntfs-grid { grid-template-columns: minmax(0, 1fr); } }',
      '@media (max-width: 768px) { .w12-card { padding: 14px; } .w12-tab { flex: 1 1 auto; justify-content: center; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var ROLES = [
    { key: 'u', title: 'Owner (u)', sub: 'เจ้าของไฟล์' },
    { key: 'g', title: 'Group (g)', sub: 'กลุ่มเจ้าของ' },
    { key: 'o', title: 'Others (o)', sub: 'ผู้ใช้อื่นทั้งหมด' }
  ];

  var BITS = [
    { idx: 0, sym: 'r', weight: 4, label: 'Read (4)' },
    { idx: 1, sym: 'w', weight: 2, label: 'Write (2)' },
    { idx: 2, sym: 'x', weight: 1, label: 'Exec (1)' }
  ];

  var CHMOD_MISSIONS = [
    {
      id: 'm1',
      label: 'ภารกิจ 1: สคริปต์ 755',
      file: 'backup.sh',
      target: '755',
      prompt: 'ตั้งสิทธิ์ให้ไฟล์สคริปต์ backup.sh: เจ้าของ (Owner) อ่าน-เขียน-รันได้ครบ ส่วน Group และ Others อ่านและรันได้แต่ห้ามแก้ไขไฟล์'
    },
    {
      id: 'm2',
      label: 'ภารกิจ 2: หน้าเว็บ 644',
      file: 'index.html',
      target: '644',
      prompt: 'ตั้งสิทธิ์ให้ไฟล์เว็บ index.html: เจ้าของอ่านและแก้ไขได้ (ไม่ต้องรัน) ส่วน Group และ Others อ่านได้อย่างเดียว'
    },
    {
      id: 'm3',
      label: 'ภารกิจ 3: ไฟล์ลับ 640',
      file: 'secret.txt',
      target: '640',
      prompt: 'ตั้งสิทธิ์ให้ไฟล์ความลับ secret.txt: เจ้าของอ่านและแก้ไขได้, Group อ่านได้อย่างเดียว และปิดไม่ให้ Others เข้าถึงได้โดยเด็ดขาด'
    },
    {
      id: 'm4',
      label: 'ภารกิจ 4: คีย์แอดมิน 700',
      file: 'admin_key.sh',
      target: '700',
      prompt: 'ตั้งสิทธิ์ให้สคริปต์ผู้ดูแลระบบ admin_key.sh: อนุญาตให้เฉพาะ Owner เท่านั้นที่อ่าน-เขียน-รันได้ ส่วน Group และ Others ห้ามเข้าถึงเลย'
    }
  ];

  // Capability vector: { r, x, w, del, perm }
  var NTFS_CAP_MAP = {
    none: { label: 'ไม่มีสิทธิ์ (None)', r: false, x: false, w: false, del: false, perm: false },
    read: { label: 'Read', r: true, x: false, w: false, del: false, perm: false },
    rx: { label: 'Read & Execute', r: true, x: true, w: false, del: false, perm: false },
    write: { label: 'Write', r: false, x: false, w: true, del: false, perm: false },
    modify: { label: 'Modify', r: true, x: true, w: true, del: true, perm: false },
    full: { label: 'Full Control', r: true, x: true, w: true, del: true, perm: true },
    deny_write: { label: 'Explicit Deny Write', denyWrite: true },
    deny_all: { label: 'Explicit Deny Full Control', denyAll: true }
  };

  var SHARE_CAP_MAP = {
    none: { label: 'ไม่มีสิทธิ์ Share (None)', r: false, x: false, w: false, del: false, perm: false },
    read: { label: 'Share: Read', r: true, x: true, w: false, del: false, perm: false },
    change: { label: 'Share: Change', r: true, x: true, w: true, del: true, perm: false },
    full: { label: 'Share: Full Control', r: true, x: true, w: true, del: true, perm: true },
    deny: { label: 'Share: Explicit Deny', denyAll: true }
  };

  var NTFS_PRESETS = [
    { label: 'Data_Public (Share Read + NTFS Modify)', path: 'network', share: 'read', g1: 'modify', g2: 'none' },
    { label: 'Data_Account (Share Full + NTFS Read)', path: 'network', share: 'full', g1: 'read', g2: 'none' },
    { label: 'Data_Sales (Share Change + NTFS Modify)', path: 'network', share: 'change', g1: 'modify', g2: 'none' },
    { label: 'Data_Confidential (Deny Wins!)', path: 'network', share: 'full', g1: 'read', g2: 'deny_all' },
    { label: 'นายสมชาย (Modify + Deny Write)', path: 'network', share: 'full', g1: 'modify', g2: 'deny_write' }
  ];

  function evalEffective(accessPath, shareKey, g1Key, g2Key) {
    var g1 = NTFS_CAP_MAP[g1Key] || NTFS_CAP_MAP.none;
    var g2 = NTFS_CAP_MAP[g2Key] || NTFS_CAP_MAP.none;

    // Step 1: Cumulative NTFS Allow
    var ntfs = {
      r: Boolean(g1.r || g2.r),
      x: Boolean(g1.x || g2.x),
      w: Boolean(g1.w || g2.w),
      del: Boolean(g1.del || g2.del),
      perm: Boolean(g1.perm || g2.perm)
    };
    var ntfsDenyNote = '';
    if (g1.denyAll || g2.denyAll) {
      ntfs = { r: false, x: false, w: false, del: false, perm: false };
      ntfsDenyNote = 'พบ Explicit Deny Full Control → ปฏิเสธสิทธิ์ NTFS ทั้งหมดทันที!';
    } else if (g1.denyWrite || g2.denyWrite) {
      ntfs.w = false;
      ntfs.del = false;
      ntfs.perm = false;
      ntfsDenyNote = 'พบ Explicit Deny Write → ระงับการเขียน แก้ไข และลบไฟล์ (Explicit Deny Wins!)';
    }

    // Step 2: Share permission (only over Network)
    var sh = SHARE_CAP_MAP[shareKey] || SHARE_CAP_MAP.none;
    var eff;
    var ruleNote;
    if (accessPath === 'local') {
      eff = { r: ntfs.r, x: ntfs.x, w: ntfs.w, del: ntfs.del, perm: ntfs.perm };
      ruleNote = 'เข้าถึงตรงหน้าเครื่อง (Local Console) → ระบบไม่นำ Share Permissions มาคิด ใช้ผลลัพธ์จาก NTFS โดยตรง';
    } else if (sh.denyAll) {
      eff = { r: false, x: false, w: false, del: false, perm: false };
      ruleNote = 'พบ Explicit Deny บน Share Permissions → ปฏิเสธการเข้าถึงผ่านเครือข่ายทั้งหมดทันที';
    } else {
      eff = {
        r: ntfs.r && sh.r,
        x: ntfs.x && sh.x,
        w: ntfs.w && sh.w,
        del: ntfs.del && sh.del,
        perm: ntfs.perm && sh.perm
      };
      ruleNote = 'เข้าผ่านเครือข่าย (SMB TCP 445) → เปรียบเทียบผลรวม Share กับ NTFS แล้วบังคับใช้ฝั่งที่เข้มงวดที่สุด (Most Restrictive)';
    }

    var level;
    var tone;
    if (!eff.r && !eff.w && !eff.x && !eff.del && !eff.perm) {
      level = 'Access Denied (ไม่มีสิทธิ์เข้าถึง)';
      tone = 'err';
    } else if (eff.perm) {
      level = 'Full Control (ควบคุมสมบูรณ์รวมแก้สิทธิ์)';
      tone = 'ok';
    } else if (eff.r && eff.w && eff.del) {
      level = 'Modify (อ่าน + เขียน + แก้ไข + ลบไฟล์ได้)';
      tone = 'ok';
    } else if (eff.r && eff.w) {
      level = 'Read & Write (อ่านและสร้าง/เขียนไฟล์ได้ แต่ลบไม่ได้)';
      tone = 'warn';
    } else if (eff.r && eff.x) {
      level = 'Read & Execute (อ่านและรันโปรแกรมได้ แก้ไขไม่ได้)';
      tone = 'warn';
    } else if (eff.r) {
      level = 'Read Only (อ่านได้อย่างเดียว แก้ไข/ลบไม่ได้)';
      tone = 'warn';
    } else {
      level = 'Write Only (สร้าง/เขียนไฟล์ได้ แต่อ่านไม่ได้)';
      tone = 'warn';
    }

    return { ntfs: ntfs, ntfsDenyNote: ntfsDenyNote, share: sh, eff: eff, level: level, tone: tone, ruleNote: ruleNote };
  }

  function mount(host, ctx) {
    injectStyles();

    var state = {
      activeTab: 'chmod',
      bits: { u: [true, true, true], g: [true, false, true], o: [true, false, true] }, // 755
      missionIdx: 0,
      missionSolved: {},
      missionFeedback: '',
      missionOk: false,
      accessPath: 'network',
      shareKey: 'read',
      g1Key: 'modify',
      g2Key: 'none'
    };

    host.innerHTML = [
      '<div class="w12-lab" data-testid="w12-lab">',
      '  <div class="w12-tabs" role="tablist">',
      '    <button type="button" class="w12-tab active" data-tab="chmod" role="tab" aria-selected="true">' + icon('lock') + ' <span>1. Linux chmod Studio (9 สวิตช์ r/w/x)</span></button>',
      '    <button type="button" class="w12-tab" data-tab="ntfs" role="tab" aria-selected="false">' + icon('shield') + ' <span>2. Windows Share vs NTFS Simulator</span></button>',
      '  </div>',
      '  <section class="w12-panel active" data-panel="chmod">',
      '    <div class="w12-card">',
      '      <div class="w12-card-head">',
      '        <h3 class="w12-card-title">' + icon('lock') + ' <span>Linux chmod Interactive Permission Calculator</span></h3>',
      '        <span class="w12-badge">r = 4 • w = 2 • x = 1</span>',
      '      </div>',
      '      <div class="w12-row" data-role="chmod-presets">',
      '        <button type="button" class="w12-btn" data-preset-oct="755">755 (Script)</button>',
      '        <button type="button" class="w12-btn" data-preset-oct="644">644 (Web/Doc)</button>',
      '        <button type="button" class="w12-btn" data-preset-oct="640">640 (Secret)</button>',
      '        <button type="button" class="w12-btn" data-preset-oct="700">700 (Private)</button>',
      '        <button type="button" class="w12-btn" data-preset-oct="777">777 (⚠ อันตราย!)</button>',
      '      </div>',
      '      <div class="w12-chmod-grid" data-role="chmod-grid"></div>',
      '      <div class="w12-readout" data-role="chmod-readout"></div>',
      '      <div class="w12-feedback" data-role="chmod-warn"></div>',
      '    </div>',
      '    <div class="w12-card" style="margin-top:16px;">',
      '      <div class="w12-card-head">',
      '        <h3 class="w12-card-title">ภารกิจปฏิบัติการ chmod (4 ภารกิจ)</h3>',
      '        <span class="w12-badge" data-role="mission-progress">ผ่านแล้ว: 0 / ' + CHMOD_MISSIONS.length + '</span>',
      '      </div>',
      '      <div class="w12-row" data-role="mission-bar"></div>',
      '      <div class="w12-mission-box" data-role="mission-box"></div>',
      '    </div>',
      '  </section>',
      '  <section class="w12-panel" data-panel="ntfs">',
      '    <div class="w12-card">',
      '      <div class="w12-card-head">',
      '        <h3 class="w12-card-title">' + icon('shield') + ' <span>Windows NTFS vs Share Effective Permission Simulator</span></h3>',
      '        <span class="w12-badge amber">Most Restrictive • Explicit Deny Wins</span>',
      '      </div>',
      '      <div class="w12-row" data-role="ntfs-presets"></div>',
      '      <div class="w12-ntfs-grid">',
      '        <div>',
      '          <div class="w12-field">',
      '            <label class="w12-label" for="w12-path">ช่องทางการเข้าถึงไฟล์</label>',
      '            <select id="w12-path" class="w12-select" data-ntfs-ctrl="path">',
      '              <option value="network">ผ่านเครือข่าย SMB (\\\\FS01\\Share — คิดทั้ง Share และ NTFS)</option>',
      '              <option value="local">เปิดตรงหน้าเครื่องเซิร์ฟเวอร์ (Local Console — คิดเฉพาะ NTFS)</option>',
      '            </select>',
      '          </div>',
      '          <div class="w12-field">',
      '            <label class="w12-label" for="w12-share">Share Permissions (ระดับการแชร์เครือข่าย)</label>',
      '            <select id="w12-share" class="w12-select" data-ntfs-ctrl="share">',
      '              <option value="none">ไม่มีสิทธิ์ Share (None)</option>',
      '              <option value="read">Read (อ่านอย่างเดียว)</option>',
      '              <option value="change">Change (อ่าน + เขียน + แก้ไข + ลบ)</option>',
      '              <option value="full">Full Control (ควบคุมสมบูรณ์)</option>',
      '              <option value="deny">Explicit Deny (ปฏิเสธทั้งหมด)</option>',
      '            </select>',
      '          </div>',
      '          <div class="w12-field">',
      '            <label class="w12-label" for="w12-g1">NTFS Permissions — กลุ่มที่ 1 (เช่น Staff_All / แผนก)</label>',
      '            <select id="w12-g1" class="w12-select" data-ntfs-ctrl="g1">',
      '              <option value="none">ไม่มีสิทธิ์ (None)</option>',
      '              <option value="read">Allow Read</option>',
      '              <option value="rx">Allow Read & Execute</option>',
      '              <option value="write">Allow Write</option>',
      '              <option value="modify">Allow Modify</option>',
      '              <option value="full">Allow Full Control</option>',
      '            </select>',
      '          </div>',
      '          <div class="w12-field">',
      '            <label class="w12-label" for="w12-g2">NTFS Permissions — กลุ่มที่ 2 (ทดสอบ Cumulative Allow / Deny Wins)</label>',
      '            <select id="w12-g2" class="w12-select" data-ntfs-ctrl="g2">',
      '              <option value="none">ไม่มีกลุ่มที่ 2 (None)</option>',
      '              <option value="read">Allow Read</option>',
      '              <option value="modify">Allow Modify</option>',
      '              <option value="full">Allow Full Control</option>',
      '              <option value="deny_write">Explicit Deny Write (ห้ามเขียน/ลบ)</option>',
      '              <option value="deny_all">Explicit Deny Full Control (ตัดสิทธิ์ทั้งหมด)</option>',
      '            </select>',
      '          </div>',
      '        </div>',
      '        <div data-role="ntfs-output"></div>',
      '      </div>',
      '    </div>',
      '  </section>',
      '</div>'
    ].join('\n');

    var container = host.querySelector('.w12-lab');
    var chmodGrid = container.querySelector('[data-role="chmod-grid"]');
    var chmodReadout = container.querySelector('[data-role="chmod-readout"]');
    var chmodWarn = container.querySelector('[data-role="chmod-warn"]');
    var missionBar = container.querySelector('[data-role="mission-bar"]');
    var missionBox = container.querySelector('[data-role="mission-box"]');
    var missionProgress = container.querySelector('[data-role="mission-progress"]');
    var ntfsPresets = container.querySelector('[data-role="ntfs-presets"]');
    var ntfsOutput = container.querySelector('[data-role="ntfs-output"]');
    var pathSel = container.querySelector('[data-ntfs-ctrl="path"]');
    var shareSel = container.querySelector('[data-ntfs-ctrl="share"]');
    var g1Sel = container.querySelector('[data-ntfs-ctrl="g1"]');
    var g2Sel = container.querySelector('[data-ntfs-ctrl="g2"]');

    function roleDigit(arr) {
      return (arr[0] ? 4 : 0) + (arr[1] ? 2 : 0) + (arr[2] ? 1 : 0);
    }

    function roleSym(arr) {
      return (arr[0] ? 'r' : '-') + (arr[1] ? 'w' : '-') + (arr[2] ? 'x' : '-');
    }

    function getOctal() {
      return String(roleDigit(state.bits.u)) + String(roleDigit(state.bits.g)) + String(roleDigit(state.bits.o));
    }

    function setOctal(octStr) {
      var keys = ['u', 'g', 'o'];
      for (var i = 0; i < 3; i++) {
        var d = parseInt(octStr.charAt(i), 10) || 0;
        state.bits[keys[i]] = [(d & 4) !== 0, (d & 2) !== 0, (d & 1) !== 0];
      }
    }

    function renderChmod() {
      var oct = getOctal();
      var sym = '-' + roleSym(state.bits.u) + roleSym(state.bits.g) + roleSym(state.bits.o);
      var m = CHMOD_MISSIONS[state.missionIdx];

      chmodGrid.innerHTML = ROLES.map(function (r) {
        var arr = state.bits[r.key];
        var d = roleDigit(arr);
        return [
          '<div class="w12-role-box">',
          '  <div class="w12-role-head">',
          '    <div><strong>' + escapeHtml(r.title) + '</strong><div style="font-size:0.8rem;color:var(--ink-muted);">' + escapeHtml(r.sub) + '</div></div>',
          '    <span class="w12-role-digit">' + d + '</span>',
          '  </div>',
          '  <div class="w12-toggle-grid">',
          BITS.map(function (b) {
            var on = arr[b.idx];
            return '<button type="button" class="w12-toggle' + (on ? ' on' : '') + '" data-bit-role="' + r.key + '" data-bit-idx="' + b.idx + '" aria-pressed="' + (on ? 'true' : 'false') + '"><span>' + (on ? b.sym : '-') + '</span><small>' + escapeHtml(b.label) + '</small></button>';
          }).join(''),
          '  </div>',
          '</div>'
        ].join('');
      }).join('');

      chmodReadout.innerHTML = [
        '<div><div class="w12-readout-k">รหัสเลขฐานแปด (Octal)</div><div class="w12-readout-v">' + escapeHtml(oct) + '</div></div>',
        '<div><div class="w12-readout-k">สัญลักษณ์ (ls -l)</div><div class="w12-readout-v">' + escapeHtml(sym) + '</div></div>',
        '<div><div class="w12-readout-k">คำสั่ง Linux CLI</div><div class="w12-readout-v">chmod ' + escapeHtml(oct + ' ' + m.file) + '</div></div>'
      ].join('');

      if (state.bits.o[1]) {
        chmodWarn.className = 'w12-feedback err';
        chmodWarn.textContent = '⚠ คำเตือนความปลอดภัย (Least Privilege): การเปิดสิทธิ์ Write (w) ให้กลุ่ม Others (เช่น 777 หรือ 666) ทำให้ผู้ใช้ทุกคนบนเซิร์ฟเวอร์แก้ไขหรือลบไฟล์นี้ได้ ไม่ควรใช้บนเซิร์ฟเวอร์จริง!';
      } else {
        chmodWarn.className = 'w12-feedback ok';
        chmodWarn.textContent = 'สรุปสิทธิ์ปัจจุบัน: Owner (' + roleSym(state.bits.u) + ' = ' + roleDigit(state.bits.u) + ') • Group (' + roleSym(state.bits.g) + ' = ' + roleDigit(state.bits.g) + ') • Others (' + roleSym(state.bits.o) + ' = ' + roleDigit(state.bits.o) + ')';
      }
    }

    function renderMissions() {
      var done = Object.keys(state.missionSolved).length;
      missionProgress.textContent = 'ผ่านแล้ว: ' + done + ' / ' + CHMOD_MISSIONS.length;
      missionProgress.className = 'w12-badge ' + (done === CHMOD_MISSIONS.length ? 'success' : '');

      missionBar.innerHTML = CHMOD_MISSIONS.map(function (ms, i) {
        var isDone = !!state.missionSolved[ms.id];
        var cls = 'w12-btn' + (i === state.missionIdx ? ' active' : '') + (isDone && i !== state.missionIdx ? ' solved' : '');
        return '<button type="button" class="' + cls + '" data-mission-idx="' + i + '">' + (isDone ? '✔ ' : '') + escapeHtml(ms.label) + '</button>';
      }).join('');

      var m = CHMOD_MISSIONS[state.missionIdx];
      missionBox.innerHTML = [
        '<div style="font-weight:700;color:var(--ink);">' + escapeHtml(m.prompt) + '</div>',
        '<div style="font-size:0.86rem;color:var(--ink-muted);">กดปรับสวิตช์ r/w/x ด้านบนให้ได้สิทธิ์ที่ตรงกับโจทย์ แล้วกดปุ่ม "ตรวจภารกิจ"</div>',
        '<div class="w12-row">',
        '  <button type="button" class="w12-btn primary" data-action="check-mission">' + icon('check') + ' <span>ตรวจภารกิจ (ค่าปัจจุบัน: ' + escapeHtml(getOctal()) + ')</span></button>',
        '  <button type="button" class="w12-btn" data-action="solve-mission">ตั้งค่าตามเฉลย</button>',
        '</div>',
        state.missionFeedback ? '<div class="w12-feedback ' + (state.missionOk ? 'ok' : 'err') + '" style="margin-top:0;">' + escapeHtml(state.missionFeedback) + '</div>' : ''
      ].join('');
    }

    function renderNtfs() {
      ntfsPresets.innerHTML = NTFS_PRESETS.map(function (p, i) {
        return '<button type="button" class="w12-btn" data-ntfs-preset="' + i + '">' + escapeHtml(p.label) + '</button>';
      }).join('');

      pathSel.value = state.accessPath;
      shareSel.value = state.shareKey;
      g1Sel.value = state.g1Key;
      g2Sel.value = state.g2Key;

      var res = evalEffective(state.accessPath, state.shareKey, state.g1Key, state.g2Key);
      var caps = [
        { k: 'อ่านไฟล์ (Read)', v: res.eff.r },
        { k: 'รันโปรแกรม (Execute)', v: res.eff.x },
        { k: 'สร้าง/แก้ไข (Write)', v: res.eff.w },
        { k: 'ลบไฟล์ (Delete)', v: res.eff.del },
        { k: 'เปลี่ยนสิทธิ์/เจ้าของ', v: res.eff.perm }
      ];

      ntfsOutput.innerHTML = [
        '<div class="w12-step-list">',
        '  <div class="w12-step"><strong>ขั้นที่ 1 — ผลรวม NTFS (Cumulative Allow & Deny):</strong><br>' +
          escapeHtml((NTFS_CAP_MAP[state.g1Key].label) + ' + ' + (NTFS_CAP_MAP[state.g2Key].label)) +
          (res.ntfsDenyNote ? '<br><span style="color:var(--danger-ink);font-weight:700;">' + escapeHtml(res.ntfsDenyNote) + '</span>' : '') + '</div>',
        '  <div class="w12-step"><strong>ขั้นที่ 2 — ผลฝั่ง Share Permissions:</strong><br>' +
          (state.accessPath === 'local' ? 'ไม่นำมาคำนวณ (เปิดไฟล์ตรงหน้าเครื่อง Local Console)' : escapeHtml(res.share.label)) + '</div>',
        '  <div class="w12-step"><strong>ขั้นที่ 3 — กฎประมวลผล:</strong><br>' + escapeHtml(res.ruleNote) + '</div>',
        '</div>',
        '<div class="w12-feedback ' + escapeHtml(res.tone) + '">',
        '  <div><strong>สิทธิ์สุทธิ (Effective Permission): ' + escapeHtml(res.level) + '</strong></div>',
        '  <div class="w12-caps">' + caps.map(function (c) {
          return '<span class="w12-cap ' + (c.v ? 'yes' : 'no') + '">' + (c.v ? '✔ ' : '✕ ') + escapeHtml(c.k) + '</span>';
        }).join('') + '</div>',
        '</div>'
      ].join('');
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-tab]');
      if (tabBtn) {
        state.activeTab = tabBtn.getAttribute('data-tab');
        container.querySelectorAll('[data-tab]').forEach(function (b) {
          var act = b.getAttribute('data-tab') === state.activeTab;
          b.classList.toggle('active', act);
          b.setAttribute('aria-selected', act ? 'true' : 'false');
        });
        container.querySelectorAll('[data-panel]').forEach(function (p) {
          p.classList.toggle('active', p.getAttribute('data-panel') === state.activeTab);
        });
        return;
      }

      var bitBtn = e.target.closest('[data-bit-role]');
      if (bitBtn) {
        var r = bitBtn.getAttribute('data-bit-role');
        var idx = parseInt(bitBtn.getAttribute('data-bit-idx'), 10);
        state.bits[r][idx] = !state.bits[r][idx];
        state.missionFeedback = '';
        renderChmod();
        renderMissions();
        return;
      }

      var presetOct = e.target.closest('[data-preset-oct]');
      if (presetOct) {
        setOctal(presetOct.getAttribute('data-preset-oct'));
        state.missionFeedback = '';
        renderChmod();
        renderMissions();
        return;
      }

      var mBtn = e.target.closest('[data-mission-idx]');
      if (mBtn) {
        state.missionIdx = parseInt(mBtn.getAttribute('data-mission-idx'), 10);
        state.missionFeedback = '';
        renderChmod();
        renderMissions();
        return;
      }

      var nPreset = e.target.closest('[data-ntfs-preset]');
      if (nPreset) {
        var p = NTFS_PRESETS[parseInt(nPreset.getAttribute('data-ntfs-preset'), 10)];
        state.accessPath = p.path;
        state.shareKey = p.share;
        state.g1Key = p.g1;
        state.g2Key = p.g2;
        renderNtfs();
        return;
      }

      var actBtn = e.target.closest('[data-action]');
      if (!actBtn) return;
      var act = actBtn.getAttribute('data-action');
      var m = CHMOD_MISSIONS[state.missionIdx];
      if (act === 'check-mission') {
        var curOct = getOctal();
        if (curOct === m.target) {
          state.missionSolved[m.id] = true;
          state.missionOk = true;
          state.missionFeedback = '✔ ภารกิจสำเร็จ! chmod ' + m.target + ' ' + m.file + ' ตรงตามข้อกำหนดความปลอดภัยเรียบร้อย';
        } else {
          state.missionOk = false;
          state.missionFeedback = 'ยังไม่ตรง (ค่าปัจจุบันคือ ' + curOct + ') — ลองคำนวณ r=4, w=2, x=1 ของแต่ละกลุ่ม u / g / o ใหม่อีกครั้ง';
        }
        renderMissions();
      } else if (act === 'solve-mission') {
        setOctal(m.target);
        state.missionSolved[m.id] = true;
        state.missionOk = true;
        state.missionFeedback = 'ตั้งค่าตามเฉลยแล้ว: chmod ' + m.target + ' ' + m.file + ' (สังเกตสวิตช์ r/w/x ด้านบน)';
        renderChmod();
        renderMissions();
      }
    }

    function onChange(e) {
      var ctrl = e.target.getAttribute('data-ntfs-ctrl');
      if (!ctrl) return;
      if (ctrl === 'path') state.accessPath = pathSel.value;
      else if (ctrl === 'share') state.shareKey = shareSel.value;
      else if (ctrl === 'g1') state.g1Key = g1Sel.value;
      else if (ctrl === 'g2') state.g2Key = g2Sel.value;
      renderNtfs();
    }

    renderChmod();
    renderMissions();
    renderNtfs();

    container.addEventListener('click', onClick);
    container.addEventListener('change', onChange);

    function unmount() {
      container.removeEventListener('click', onClick);
      container.removeEventListener('change', onChange);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  global.NetLab.labs.w12 = { mount: mount };
})(window);
