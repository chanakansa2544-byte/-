/* ==========================================================================
   Week 15 Interactive Lab: Firewall Filter Rules & Phishing URL Forensics
   Course: 21900-1005 เครือข่ายคอมพิวเตอร์ (ปวช.1)
   Owner: คุณ ชนกันต์ แสงขัติย์ (Chanakan)
   ========================================================================== */
(function () {
  'use strict';

  window.NetLab = window.NetLab || {};
  window.NetLab.labs = window.NetLab.labs || {};

  function escapeHtml(str) {
    if (window.NetLab && typeof window.NetLab.escapeHtml === 'function') {
      return window.NetLab.escapeHtml(str);
    }
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function icon(name, cls) {
    if (window.NetLab && window.NetLab.icons && typeof window.NetLab.icons.svg === 'function') {
      var rendered = window.NetLab.icons.svg(name, cls || 'nl-icon-sm');
      if (rendered) return rendered;
    }
    return '';
  }

  function injectStyles() {
    if (document.getElementById('netlab-style-w15')) return;
    var style = document.createElement('style');
    style.id = 'netlab-style-w15';
    style.textContent = [
      '.w15-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); }',
      '.w15-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w15-tab { min-height: 44px; padding: 10px 16px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: background 200ms, color 200ms, border-color 200ms; }',
      '.w15-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w15-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w15-panel { display: none; }',
      '.w15-panel.active { display: block; }',
      '.w15-fw-layout { display: grid; grid-template-columns: 1.25fr 1fr; gap: 16px; align-items: start; }',
      '.w15-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w15-card-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }',
      '.w15-card-title { margin: 0; font-size: 1.05rem; font-weight: 700; display: inline-flex; align-items: center; gap: 7px; }',
      '.w15-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }',
      '.w15-btn { min-height: 44px; padding: 9px 15px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: transform 200ms var(--ease-out-expo), border-color 200ms; }',
      '.w15-btn:hover { border-color: var(--primary); transform: translateY(-1px); }',
      '.w15-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w15-btn.accent { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w15-btn.amber { background: var(--amber); color: #fff; border-color: var(--amber); }',
      '.w15-btn.danger { background: var(--danger); color: #fff; border-color: var(--danger); }',
      '.w15-btn.sm { min-height: 36px; padding: 6px 11px; font-size: 0.84rem; border-radius: var(--radius-md); }',
      '.w15-btn.xs { min-height: 34px; min-width: 34px; padding: 4px 8px; font-size: 0.8rem; border-radius: var(--radius-sm); }',
      '.w15-input, .w15-select { min-height: 40px; padding: 7px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; min-width: 0; width: 100%; }',
      '.w15-input:focus, .w15-select:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',

      /* Rules */
      '.w15-rule-list { display: flex; flex-direction: column; gap: 8px; }',
      '.w15-rule-row { display: grid; grid-template-columns: 42px minmax(0, 1fr) 110px 104px auto; gap: 8px; align-items: center; background: var(--surface-muted); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 10px 12px; transition: border-color 200ms, background 200ms; }',
      '.w15-rule-row.matched-allow { border-color: var(--success); background: var(--success-soft); }',
      '.w15-rule-row.matched-block { border-color: var(--danger); background: var(--danger-soft); }',
      '.w15-rule-num { width: 34px; height: 34px; border-radius: var(--radius-md); background: var(--surface); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-weight: 700; font-family: var(--font-mono); color: var(--amber-ink); font-size: 0.88rem; }',
      '.w15-port-pill { font-family: var(--font-mono); font-size: 0.82rem; font-weight: 700; background: var(--accent-soft); color: var(--accent-ink); border: 1px solid var(--accent); padding: 4px 8px; border-radius: var(--radius-pill); text-align: center; white-space: nowrap; }',
      '.w15-toggle-act { min-height: 36px; padding: 6px 10px; border-radius: var(--radius-md); border: none; font-weight: 700; font-size: 0.82rem; cursor: pointer; font-family: var(--font-mono); }',
      '.w15-toggle-act.allow { background: var(--success); color: #fff; }',
      '.w15-toggle-act.block { background: var(--danger); color: #fff; }',
      '.w15-rule-ops { display: flex; gap: 4px; }',
      '.w15-default-rule { margin-top: 10px; padding: 10px 12px; border-radius: var(--radius-md); border: 1px dashed var(--border-strong); background: var(--surface-muted); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; font-size: 0.86rem; color: var(--ink-muted); }',
      '.w15-add-rule { margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--border); display: grid; grid-template-columns: 1.4fr 0.8fr 0.8fr 0.9fr auto; gap: 8px; align-items: center; }',

      /* Packet Launcher & Stage */
      '.w15-pkt-chip { min-height: 40px; padding: 7px 12px; border-radius: var(--radius-md); background: var(--surface-muted); border: 1px solid var(--border); color: var(--ink); font-size: 0.88rem; font-weight: 600; cursor: pointer; }',
      '.w15-pkt-chip.selected { background: var(--primary-soft); border-color: var(--primary); color: var(--primary-ink); font-weight: 700; }',
      '.w15-fire-btn { width: 100%; min-height: 48px; padding: 12px 16px; font-size: 1rem; border-radius: var(--radius-lg); background: var(--amber); color: #fff; border: none; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }',
      '.w15-fire-btn:hover { filter: brightness(1.06); }',
      '.w15-stage-box { margin-top: 14px; padding: 16px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 2px solid var(--border); text-align: center; min-height: 150px; display: flex; flex-direction: column; justify-content: center; gap: 8px; }',
      '.w15-stage-box.ok { border-color: var(--success); background: var(--success-soft); }',
      '.w15-stage-box.blocked { border-color: var(--danger); background: var(--danger-soft); }',
      '.w15-stage-flow { display: flex; align-items: center; justify-content: center; gap: 8px; flex-wrap: wrap; font-family: var(--font-mono); font-size: 0.88rem; font-weight: 700; }',
      '.w15-flow-node { padding: 5px 10px; border-radius: var(--radius-md); background: var(--surface); border: 1px solid var(--border); }',
      '.w15-verdict-big { font-size: 1.35rem; font-weight: 700; }',
      '.w15-log-list { max-height: 200px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; background: var(--surface-muted); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 10px; margin-top: 8px; }',
      '.w15-log-item { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; padding: 6px 10px; border-radius: var(--radius-sm); background: var(--surface); border: 1px solid var(--border); font-size: 0.82rem; font-family: var(--font-mono); }',

      /* Phishing */
      '.w15-case-dots { display: flex; gap: 6px; flex-wrap: wrap; }',
      '.w15-case-dot { width: 42px; height: 42px; border-radius: var(--radius-md); border: 1px solid var(--border); background: var(--surface); color: var(--ink); font-size: 1rem; font-weight: 700; cursor: pointer; font-family: var(--font-mono); }',
      '.w15-case-dot.active { border-color: var(--amber); background: var(--amber-soft); color: var(--amber-ink); }',
      '.w15-case-dot.done-ok { border-color: var(--success); background: var(--success-soft); color: var(--success-ink); }',
      '.w15-case-dot.done-no { border-color: var(--danger); background: var(--danger-soft); color: var(--danger-ink); }',
      '.w15-browser-mock { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); overflow: hidden; margin-bottom: 16px; box-shadow: var(--shadow-sm); }',
      '.w15-browser-bar { background: var(--surface-muted); padding: 12px 16px; display: flex; align-items: center; gap: 10px; border-bottom: 1px solid var(--border); flex-wrap: wrap; }',
      '.w15-url-box { flex: 1; min-width: 0; background: var(--surface); border: 1px solid var(--border-strong); border-radius: var(--radius-pill); padding: 10px 16px; font-family: var(--font-mono); font-size: clamp(0.92rem, 2.5vw, 1.25rem); font-weight: 700; color: var(--ink); overflow-wrap: anywhere; word-break: break-word; display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }',
      '.w15-url-hl-bad { background: var(--danger); color: #fff; padding: 2px 7px; border-radius: var(--radius-sm); }',
      '.w15-url-hl-good { background: var(--success); color: #fff; padding: 2px 7px; border-radius: var(--radius-sm); }',
      '.w15-sms-context { font-size: 1rem; color: var(--ink); background: var(--surface-muted); border: 1px solid var(--border); padding: 14px 16px; border-radius: var(--radius-lg); line-height: 1.55; }',
      '.w15-vote-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; }',
      '.w15-vote-btn { min-height: 62px; padding: 14px 16px; border-radius: var(--radius-xl); font-size: 1.1rem; font-weight: 700; cursor: pointer; border: 2px solid; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }',
      '.w15-vote-safe { background: var(--success-soft); color: var(--success-ink); border-color: var(--success); }',
      '.w15-vote-safe:hover { background: var(--success); color: #fff; }',
      '.w15-vote-fake { background: var(--danger-soft); color: var(--danger-ink); border-color: var(--danger); }',
      '.w15-vote-fake:hover { background: var(--danger); color: #fff; }',
      '.w15-explain-box { display: none; padding: 16px; border-radius: var(--radius-lg); font-size: 0.96rem; line-height: 1.55; margin-bottom: 14px; }',
      '.w15-explain-box.show { display: block; }',
      '.w15-explain-box.win { background: var(--success-soft); border: 1px solid var(--success); color: var(--success-ink); }',
      '.w15-explain-box.lose { background: var(--danger-soft); border: 1px solid var(--danger); color: var(--danger-ink); }',

      /* Picker & Timer */
      '.w15-picker-wrap { display: grid; grid-template-columns: 1.15fr 1fr; gap: 16px; align-items: stretch; }',
      '.w15-panel-box { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 24px; text-align: center; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }',
      '.w15-wheel-num { font-size: clamp(3rem, 9vw, 5rem); font-weight: 700; color: var(--amber); line-height: 1.1; font-family: var(--font-mono); }',
      '.w15-timer-num { font-size: clamp(3rem, 9vw, 5rem); font-weight: 700; color: var(--primary); line-height: 1.1; font-family: var(--font-mono); }',
      '.w15-timer-num.danger { color: var(--danger); }',

      '@media (max-width: 960px) { .w15-fw-layout, .w15-picker-wrap { grid-template-columns: 1fr; } }',
      '@media (max-width: 640px) { .w15-rule-row { grid-template-columns: 1fr; } .w15-add-rule { grid-template-columns: 1fr 1fr; } .w15-vote-row { grid-template-columns: 1fr; } .w15-card, .w15-panel-box { padding: 14px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var PRESETS = {
    lab9: [
      { name: 'HTTPS Web Server', proto: 'TCP', port: '443', action: 'ALLOW' },
      { name: 'HTTP Web Traffic', proto: 'TCP', port: '80', action: 'ALLOW' },
      { name: 'Telnet Remote (เสี่ยง!)', proto: 'TCP', port: '23', action: 'BLOCK' },
      { name: 'SSH Admin Remote', proto: 'TCP', port: '22', action: 'BLOCK' },
      { name: 'ICMP Ping Echo', proto: 'ICMP', port: 'ANY', action: 'ALLOW' }
    ],
    topdown: [
      { name: 'BLOCK ALL TRAFFIC (กับดักบนสุด!)', proto: 'ANY', port: 'ANY', action: 'BLOCK' },
      { name: 'HTTPS Web Server', proto: 'TCP', port: '443', action: 'ALLOW' },
      { name: 'HTTP Web Traffic', proto: 'TCP', port: '80', action: 'ALLOW' },
      { name: 'ICMP Ping Echo', proto: 'ICMP', port: 'ANY', action: 'ALLOW' }
    ],
    open: [
      { name: 'HTTPS Web Server', proto: 'TCP', port: '443', action: 'ALLOW' },
      { name: 'HTTP Web Traffic', proto: 'TCP', port: '80', action: 'ALLOW' },
      { name: 'Telnet Remote', proto: 'TCP', port: '23', action: 'ALLOW' },
      { name: 'SSH Admin', proto: 'TCP', port: '22', action: 'ALLOW' },
      { name: 'RDP Remote Desktop', proto: 'TCP', port: '3389', action: 'ALLOW' }
    ]
  };

  var PHISH_CASES = [
    {
      tag: 'เคสที่ 1 / 5 • SMS แจ้งเตือนบัญชีธนาคารถูกระงับ',
      context: 'SMS จาก "K-Alert": บัญชีของท่านถูกระงับชั่วคราว กรุณายืนยันรหัส OTP ภายใน 15 นาที ที่ลิงก์ด้านบน',
      prefix: 'https://',
      domain: 'kbank-verify-login.xyz',
      suffix: '/th/otp-confirm',
      isFake: true,
      explain: 'ลิงก์ปลอม (Phishing)! แม้จะมี HTTPS แต่โดเมนหลักหน้าเครื่องหมาย / คือ "kbank-verify-login.xyz" ซึ่งเป็นนามสกุล .xyz ไม่ใช่เว็บจริงของธนาคาร (kasikornbank.com)'
    },
    {
      tag: 'เคสที่ 2 / 5 • หน้าเว็บธนาคารกสิกรไทยทางการ',
      context: 'ต้องการตรวจสอบโปรโมชั่นบัตรเดบิตผ่านเบราว์เซอร์โดยพิมพ์ชื่อเว็บไซต์ทางการด้วยตนเอง',
      prefix: 'https://www.',
      domain: 'kasikornbank.com',
      suffix: '/th/personal',
      isFake: false,
      explain: 'ปลอดภัย (เว็บจริง 100%)! โดเมนหลักหน้าเครื่องหมาย / คือ "kasikornbank.com" ตรงกับชื่อองค์กรจริง ไม่มีคำหลอกหรือนามสกุลแปลกปลอม'
    },
    {
      tag: 'เคสที่ 3 / 5 • SMS แจ้งพัสดุตกค้างให้โอนค่าธรรมเนียม 25 บาท',
      context: 'SMS จาก "ThaiPost-Delivery": พัสดุหมายเลข TH8821 ที่อยู่ไม่ครบถ้วน กรุณากดยืนยันและชำระค่าส่งซ้ำ 25 บาท',
      prefix: 'https://',
      domain: 'thaipost-parcel-fee.com',
      suffix: '/track?id=TH8821',
      isFake: true,
      explain: 'ลิงก์ปลอม (Phishing)! เว็บไปรษณีย์ไทยจริงคือ thailandpost.co.th ไม่ใช่ "thaipost-parcel-fee.com" และไม่มีนโยบายส่ง SMS เก็บค่าส่งเพิ่มผ่านลิงก์'
    },
    {
      tag: 'เคสที่ 4 / 5 • หน้าลงชื่อเข้าใช้ Google Account เพื่อส่งใบงาน',
      context: 'เข้า Google Drive เพื่ออัปโหลดใบงานวิชาเครือข่ายคอมพิวเตอร์ ระบบพาไปหน้า Login ด้านบน',
      prefix: 'https://accounts.',
      domain: 'google.com',
      suffix: '/signin/v2',
      isFake: false,
      explain: 'ปลอดภัย (เว็บจริง 100%)! accounts เป็น Subdomain ที่ถูกต้องภายใต้โดเมนหลัก "google.com" (ดูคำก่อนเครื่องหมาย / ตัวแรกเสมอ)'
    },
    {
      tag: 'เคสที่ 5 / 5 • ลิงก์เช็กเกรดเฉลี่ยที่แชร์ต่อกันในกลุ่มแชต',
      context: 'ข้อความในแชต: "ด่วน! เกรดเทอม 2 ออกแล้ว รีบกรอกรหัสนักศึกษา + รหัสผ่านเช็กเกรดก่อนระบบปิด!"',
      prefix: 'https://lanna-poly-ac-th.',
      domain: 'free-login.net',
      suffix: '/grade',
      isFake: true,
      explain: 'ลิงก์ปลอม (Phishing)! ผู้โจมตีนำคำว่า lanna-poly-ac-th ไปหลอกไว้เป็น Subdomain ด้านหน้า แต่โดเมนจริงที่คุมเว็บคือ "free-login.net"'
    }
  ];

  function mount(container, ctx) {
    injectStyles();

    var state = {
      rules: PRESETS.lab9.map(function (r) { return Object.assign({}, r); }),
      matchedRuleIndex: -1,
      matchedResult: '',
      logs: [],
      batchTimers: [],
      phishIdx: 0,
      phishResults: [null, null, null, null, null],
      phishRevealed: [false, false, false, false, false],
      calledSet: [],
      spinIv: null,
      timerBase: 30,
      timerLeft: 30,
      timerIv: null
    };

    function clearAllTimers() {
      state.batchTimers.forEach(function (id) { window.clearTimeout(id); });
      state.batchTimers = [];
      if (state.spinIv) { window.clearInterval(state.spinIv); state.spinIv = null; }
      if (state.timerIv) { window.clearInterval(state.timerIv); state.timerIv = null; }
    }

    container.innerHTML = [
      '<div class="w15-lab" data-testid="w15-lab-root">',
      '  <div class="w15-tabs" role="tablist" aria-label="กิจกรรมสัปดาห์ที่ 15">',
      '    <button type="button" class="w15-tab active" role="tab" aria-selected="true" data-w15-tab="fw" data-testid="w15-tab-fw">' + icon('shield') + '<span>1. จำลองกฎ Firewall (Top-Down)</span></button>',
      '    <button type="button" class="w15-tab" role="tab" aria-selected="false" data-w15-tab="phish" data-testid="w15-tab-phish">' + icon('alert') + '<span>2. เกมจับผิด Phishing URL (5 เคส)</span></button>',
      '    <button type="button" class="w15-tab" role="tab" aria-selected="false" data-w15-tab="pick" data-testid="w15-tab-pick">' + icon('clock') + '<span>3. สุ่มเลขที่ &amp; จับเวลา</span></button>',
      '  </div>',

      '  <section class="w15-panel active" role="tabpanel" data-w15-panel="fw">',
      '    <div class="w15-fw-layout">',
      '      <div class="w15-card">',
      '        <div class="w15-card-head">',
      '          <h3 class="w15-card-title">' + icon('shield') + '<span>ตารางกฎคัดกรองแพ็กเก็ต (อ่านจากบนลงล่าง)</span></h3>',
      '          <span style="font-size:0.82rem;color:var(--amber-ink);font-weight:600;">คลิก ALLOW / BLOCK หรือเลื่อนลำดับได้ทันที</span>',
      '        </div>',
      '        <div class="w15-row" style="margin-bottom:12px;">',
      '          <button type="button" class="w15-btn primary sm" data-w15-preset="lab9">ชุดมาตรฐาน Lab 9</button>',
      '          <button type="button" class="w15-btn amber sm" data-w15-preset="topdown">โจทย์กับดัก: Block All บนสุด</button>',
      '          <button type="button" class="w15-btn danger sm" data-w15-preset="open">โหมดเปิดทุกพอร์ต (เสี่ยง)</button>',
      '        </div>',
      '        <div class="w15-rule-list" data-w15-rule-list></div>',
      '        <div class="w15-default-rule">',
      '          <span>กฎข้อสุดท้ายอัตโนมัติ (Implicit Default Policy)</span>',
      '          <strong style="color:var(--danger-ink);">BLOCK (Default Deny)</strong>',
      '        </div>',
      '        <div class="w15-add-rule">',
      '          <input type="text" class="w15-input" data-w15-new-name aria-label="ชื่อกฎใหม่" placeholder="ชื่อกฎ เช่น RDP Remote">',
      '          <select class="w15-select" data-w15-new-proto aria-label="Protocol"><option value="TCP">TCP</option><option value="UDP">UDP</option><option value="ICMP">ICMP</option><option value="ANY">ANY</option></select>',
      '          <input type="text" class="w15-input" data-w15-new-port aria-label="Port" value="3389" placeholder="Port">',
      '          <select class="w15-select" data-w15-new-action aria-label="Action"><option value="BLOCK">BLOCK</option><option value="ALLOW">ALLOW</option></select>',
      '          <button type="button" class="w15-btn accent sm" data-w15-act="add-rule">+ เพิ่มกฎ</button>',
      '        </div>',
      '      </div>',

      '      <div class="w15-card">',
      '        <div class="w15-card-head">',
      '          <h3 class="w15-card-title">' + icon('play') + '<span>เครื่องยิงแพ็กเก็ตทดสอบ</span></h3>',
      '          <button type="button" class="w15-btn accent sm" data-w15-act="fire-all">ยิงรัว 5 พอร์ตหลัก</button>',
      '        </div>',
      '        <div style="font-size:0.86rem;color:var(--ink-muted);margin-bottom:8px;">เลือกแพ็กเก็ตที่จะยิงเข้าด่าน Firewall:</div>',
      '        <div class="w15-row" style="margin-bottom:12px;">',
      '          <button type="button" class="w15-pkt-chip selected" data-w15-pkt="HTTPS Web|TCP|443" data-testid="w15-pkt-443">HTTPS :443</button>',
      '          <button type="button" class="w15-pkt-chip" data-w15-pkt="HTTP Web|TCP|80">HTTP :80</button>',
      '          <button type="button" class="w15-pkt-chip" data-w15-pkt="Telnet Remote|TCP|23" data-testid="w15-pkt-23">Telnet :23</button>',
      '          <button type="button" class="w15-pkt-chip" data-w15-pkt="SSH Admin|TCP|22">SSH :22</button>',
      '          <button type="button" class="w15-pkt-chip" data-w15-pkt="ICMP Ping|ICMP|ANY">ICMP Ping</button>',
      '          <button type="button" class="w15-pkt-chip" data-w15-pkt="RDP Remote|TCP|3389">RDP :3389</button>',
      '        </div>',
      '        <div class="w15-row" style="margin-bottom:12px;">',
      '          <select class="w15-select" data-w15-test-proto aria-label="Test Protocol" style="width:90px;"><option value="TCP">TCP</option><option value="UDP">UDP</option><option value="ICMP">ICMP</option></select>',
      '          <input type="text" class="w15-input" data-w15-test-port aria-label="Test Port" value="443" style="width:86px;font-family:var(--font-mono);text-align:center;">',
      '          <input type="text" class="w15-input" data-w15-test-label aria-label="Test Label" value="HTTPS Web" style="flex:1;min-width:120px;">',
      '        </div>',
      '        <button type="button" class="w15-fire-btn" data-testid="w15-fire-btn">' + icon('play') + '<span>ยิงแพ็กเก็ตทดสอบเข้า Firewall</span></button>',
      '        <div class="w15-stage-box" data-testid="w15-verdict-stage">',
      '          <div style="color:var(--ink-muted);">กดปุ่ม <strong>ยิงแพ็กเก็ตทดสอบเข้า Firewall</strong> เพื่อดูการประเมินแบบ Top-Down</div>',
      '        </div>',
      '        <div style="margin-top:14px;">',
      '          <div style="display:flex;justify-content:space-between;align-items:center;">',
      '            <span style="font-size:0.9rem;font-weight:700;">บันทึกแพ็กเก็ตสด (Security Event Log)</span>',
      '            <button type="button" class="w15-btn xs" data-w15-act="clear-logs">ล้าง Log</button>',
      '          </div>',
      '          <div class="w15-log-list" data-testid="w15-log-list"></div>',
      '        </div>',
      '      </div>',
      '    </div>',
      '  </section>',

      '  <section class="w15-panel" role="tabpanel" data-w15-panel="phish">',
      '    <div class="w15-card">',
      '      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">',
      '        <div>',
      '          <h3 class="w15-card-title">เกมจับผิด Phishing URL — 5 เคสจริง</h3>',
      '          <div style="color:var(--ink-muted);font-size:0.88rem;margin-top:4px;">ให้นักเรียนวิเคราะห์ว่าลิงก์นี้ "ปลอดภัย" หรือ "ลิงก์ปลอม" ก่อนกดเฉลย</div>',
      '        </div>',
      '        <div class="w15-row">',
      '          <div style="font-weight:700;color:var(--success-ink);" data-testid="w15-phish-score">คะแนน: 0 / 5</div>',
      '          <div class="w15-case-dots" data-w15-case-dots></div>',
      '          <button type="button" class="w15-btn sm" data-w15-act="reset-phish">เริ่มเกมใหม่</button>',
      '        </div>',
      '      </div>',
      '      <div class="w15-browser-mock">',
      '        <div class="w15-browser-bar">',
      '          <span style="display:inline-flex;align-items:center;color:var(--primary);">' + icon('lock') + '</span>',
      '          <div class="w15-url-box" data-testid="w15-phish-url"></div>',
      '        </div>',
      '        <div style="padding:18px;">',
      '          <div style="font-size:0.88rem;color:var(--primary-ink);font-weight:700;margin-bottom:8px;" data-w15-phish-tag></div>',
      '          <div class="w15-sms-context" data-w15-phish-context></div>',
      '        </div>',
      '      </div>',
      '      <div class="w15-vote-row">',
      '        <button type="button" class="w15-vote-btn w15-vote-safe" data-testid="w15-vote-safe">' + icon('check-circle') + '<span>ปลอดภัย (เว็บจริง 100%)</span></button>',
      '        <button type="button" class="w15-vote-btn w15-vote-fake" data-testid="w15-vote-fake">' + icon('x-circle') + '<span>ลิงก์ปลอม (Phishing)</span></button>',
      '      </div>',
      '      <div class="w15-explain-box" data-testid="w15-phish-explain"></div>',
      '      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">',
      '        <button type="button" class="w15-btn sm" data-w15-phish-step="-1">เคสก่อนหน้า</button>',
      '        <button type="button" class="w15-btn amber sm" data-w15-act="reveal-phish">เฉลย &amp; ไฮไลต์โดเมนหลัก</button>',
      '        <button type="button" class="w15-btn primary sm" data-w15-phish-step="1">เคสถัดไป</button>',
      '      </div>',
      '    </div>',
      '  </section>',

      '  <section class="w15-panel" role="tabpanel" data-w15-panel="pick">',
      '    <div class="w15-picker-wrap">',
      '      <div class="w15-panel-box">',
      '        <div>',
      '          <div style="font-size:1.2rem;font-weight:700;color:var(--amber-ink);">สุ่มเลขที่นักเรียนตอบคำถาม</div>',
      '          <div style="margin-top:10px;display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;">',
      '            <span style="color:var(--ink-muted);">ตั้งแต่เลขที่</span>',
      '            <input type="number" class="w15-input" data-w15-min-no value="1" min="1" max="100" style="width:72px;text-align:center;font-family:var(--font-mono);">',
      '            <span style="color:var(--ink-muted);">ถึง</span>',
      '            <input type="number" class="w15-input" data-w15-max-no value="40" min="1" max="100" style="width:72px;text-align:center;font-family:var(--font-mono);">',
      '          </div>',
      '        </div>',
      '        <div class="w15-wheel-num" data-testid="w15-picked-num">--</div>',
      '        <div>',
      '          <div class="w15-row" style="justify-content:center;">',
      '            <button type="button" class="w15-btn amber" data-w15-act="roll-student">สุ่มเลขที่</button>',
      '            <button type="button" class="w15-btn" data-w15-act="reset-called">ล้างรายชื่อที่สุ่มแล้ว</button>',
      '          </div>',
      '          <div data-w15-called-list style="margin-top:10px;font-size:0.88rem;color:var(--ink-muted);">ยังไม่ได้สุ่มเลขที่ (ระบบจะไม่สุ่มซ้ำจนกว่าจะกดล้าง)</div>',
      '        </div>',
      '      </div>',
      '      <div class="w15-panel-box">',
      '        <div>',
      '          <div style="font-size:1.2rem;font-weight:700;color:var(--primary);">จับเวลาตอบคำถามสด</div>',
      '          <div class="w15-row" style="justify-content:center;margin-top:10px;">',
      '            <button type="button" class="w15-btn sm" data-w15-set-timer="15">15 วินาที</button>',
      '            <button type="button" class="w15-btn sm" data-w15-set-timer="30">30 วินาที</button>',
      '            <button type="button" class="w15-btn sm" data-w15-set-timer="60">60 วินาที</button>',
      '          </div>',
      '        </div>',
      '        <div class="w15-timer-num" data-testid="w15-timer-out">30</div>',
      '        <div class="w15-row" style="justify-content:center;">',
      '          <button type="button" class="w15-btn primary" data-testid="w15-timer-start">เริ่มจับเวลา</button>',
      '          <button type="button" class="w15-btn" data-w15-act="reset-timer">รีเซ็ต</button>',
      '        </div>',
      '      </div>',
      '    </div>',
      '  </section>',
      '</div>'
    ].join('\n');

    var ruleListEl = container.querySelector('[data-w15-rule-list]');
    var newRuleNameEl = container.querySelector('[data-w15-new-name]');
    var newRuleProtoEl = container.querySelector('[data-w15-new-proto]');
    var newRulePortEl = container.querySelector('[data-w15-new-port]');
    var newRuleActionEl = container.querySelector('[data-w15-new-action]');
    var testProtoEl = container.querySelector('[data-w15-test-proto]');
    var testPortEl = container.querySelector('[data-w15-test-port]');
    var testLabelEl = container.querySelector('[data-w15-test-label]');
    var stageBoxEl = container.querySelector('[data-testid="w15-verdict-stage"]');
    var logListEl = container.querySelector('[data-testid="w15-log-list"]');

    var phishScoreEl = container.querySelector('[data-testid="w15-phish-score"]');
    var caseDotsEl = container.querySelector('[data-w15-case-dots]');
    var phishUrlEl = container.querySelector('[data-testid="w15-phish-url"]');
    var phishTagEl = container.querySelector('[data-w15-phish-tag]');
    var phishCtxEl = container.querySelector('[data-w15-phish-context]');
    var phishExpEl = container.querySelector('[data-testid="w15-phish-explain"]');

    var minNoEl = container.querySelector('[data-w15-min-no]');
    var maxNoEl = container.querySelector('[data-w15-max-no]');
    var pickedNumEl = container.querySelector('[data-testid="w15-picked-num"]');
    var calledListEl = container.querySelector('[data-w15-called-list]');
    var timerOutEl = container.querySelector('[data-testid="w15-timer-out"]');
    var timerStartBtn = container.querySelector('[data-testid="w15-timer-start"]');

    function renderRules() {
      ruleListEl.innerHTML = state.rules.map(function (r, idx) {
        var cls = 'w15-rule-row';
        if (idx === state.matchedRuleIndex) {
          cls += state.matchedResult === 'ALLOW' ? ' matched-allow' : ' matched-block';
        }
        var portText = r.proto === 'ICMP' ? 'ICMP' : (r.proto === 'ANY' ? 'ANY' : (r.proto + ' :' + r.port));
        return '<div class="' + cls + '">' +
          '<div class="w15-rule-num">#' + (idx + 1) + '</div>' +
          '<div style="min-width:0;"><div style="font-weight:700;overflow-wrap:anywhere;">' + escapeHtml(r.name) + '</div><div style="font-size:0.78rem;color:var(--ink-muted);">ลำดับตรวจข้อที่ ' + (idx + 1) + '</div></div>' +
          '<div class="w15-port-pill">' + escapeHtml(portText) + '</div>' +
          '<button type="button" class="w15-toggle-act ' + (r.action === 'ALLOW' ? 'allow' : 'block') + '" data-w15-toggle="' + idx + '">' +
            (r.action === 'ALLOW' ? 'ALLOW' : 'BLOCK') + '</button>' +
          '<div class="w15-rule-ops">' +
            '<button type="button" class="w15-btn xs" aria-label="เลื่อนขึ้น" data-w15-move="' + idx + ',-1">▲</button>' +
            '<button type="button" class="w15-btn xs" aria-label="เลื่อนลง" data-w15-move="' + idx + ',1">▼</button>' +
            '<button type="button" class="w15-btn xs" aria-label="ลบกฎ" data-w15-del="' + idx + '">×</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    function evaluatePacket(label, proto, port) {
      var pNorm = String(port).trim().toUpperCase();
      for (var i = 0; i < state.rules.length; i++) {
        var r = state.rules[i];
        var protoMatch = r.proto === 'ANY' || r.proto === proto;
        var portMatch = r.port === 'ANY' || proto === 'ICMP' || r.port === pNorm;
        if (protoMatch && portMatch) {
          return { action: r.action, ruleIdx: i, ruleName: r.name, isDefault: false };
        }
      }
      return { action: 'BLOCK', ruleIdx: -1, ruleName: 'Implicit Default Deny (ไม่ตรงกฎใดเลย)', isDefault: true };
    }

    function renderLogs() {
      if (!state.logs.length) {
        logListEl.innerHTML = '<div style="color:var(--ink-muted);font-size:0.86rem;text-align:center;padding:10px;">ยังไม่มีประวัติการยิงแพ็กเก็ต</div>';
        return;
      }
      logListEl.innerHTML = state.logs.map(function (l) {
        var ok = l.action === 'ALLOW';
        return '<div class="w15-log-item">' +
          '<span style="color:var(--ink-muted);">[' + escapeHtml(l.ts) + ']</span>' +
          '<span style="flex:1;min-width:120px;">' + escapeHtml(l.label) + ' (' + escapeHtml(l.pktDesc) + ')</span>' +
          '<span style="color:var(--amber-ink);">' + escapeHtml(l.ruleStr) + '</span>' +
          '<span style="padding:2px 8px;border-radius:var(--radius-pill);font-weight:700;background:' + (ok ? 'var(--success-soft)' : 'var(--danger-soft)') + ';color:' + (ok ? 'var(--success-ink)' : 'var(--danger-ink)') + ';">' + (ok ? 'ALLOW' : 'DENY') + '</span>' +
        '</div>';
      }).join('');
    }

    function runSinglePacket(label, proto, port) {
      var res = evaluatePacket(label, proto, port);
      state.matchedRuleIndex = res.ruleIdx;
      state.matchedResult = res.action;
      renderRules();

      stageBoxEl.className = 'w15-stage-box ' + (res.action === 'ALLOW' ? 'ok' : 'blocked');
      var pktDesc = proto === 'ICMP' ? 'ICMP Ping' : (proto + ' Port ' + port);
      var matchInfo = res.isDefault
        ? 'ไม่ตรงกฎใดเลย -> โดนกฎ Default Deny ข้อสุดท้าย'
        : ('ตรงเงื่อนไขกฎข้อ #' + (res.ruleIdx + 1) + ' (' + res.ruleName + ') จึงตัดสินทันที');

      if (res.action === 'ALLOW') {
        stageBoxEl.innerHTML =
          '<div class="w15-stage-flow">' +
            '<span class="w15-flow-node">' + escapeHtml(label) + ' (' + escapeHtml(pktDesc) + ')</span>' +
            '<span>--&gt;</span><span class="w15-flow-node">Firewall</span><span>--&gt;</span>' +
            '<span class="w15-flow-node" style="border-color:var(--success);color:var(--success-ink);">เข้า LAN สำเร็จ</span>' +
          '</div>' +
          '<div class="w15-verdict-big" style="color:var(--success-ink);">ALLOW — ผ่านด่านได้</div>' +
          '<div style="font-size:0.9rem;">' + escapeHtml(matchInfo) + '</div>';
      } else {
        stageBoxEl.innerHTML =
          '<div class="w15-stage-flow">' +
            '<span class="w15-flow-node">' + escapeHtml(label) + ' (' + escapeHtml(pktDesc) + ')</span>' +
            '<span>--&gt;</span><span class="w15-flow-node" style="border-color:var(--danger);color:var(--danger-ink);">สกัดกั้น</span>' +
          '</div>' +
          '<div class="w15-verdict-big" style="color:var(--danger-ink);">DENY / BLOCKED — ถูกบล็อกทันที</div>' +
          '<div style="font-size:0.9rem;">' + escapeHtml(matchInfo) + '</div>';
      }

      var ts = new Date().toTimeString().slice(0, 8);
      state.logs.unshift({
        ts: ts,
        label: label,
        pktDesc: pktDesc,
        ruleStr: res.isDefault ? 'Default Deny' : ('Rule #' + (res.ruleIdx + 1)),
        action: res.action
      });
      if (state.logs.length > 25) state.logs.pop();
      renderLogs();
    }

    function renderPhish() {
      var c = PHISH_CASES[state.phishIdx];
      var rev = state.phishRevealed[state.phishIdx];

      phishTagEl.textContent = c.tag;
      phishCtxEl.textContent = c.context;

      if (!rev) {
        phishUrlEl.textContent = c.prefix + c.domain + c.suffix;
      } else {
        var hlClass = c.isFake ? 'w15-url-hl-bad' : 'w15-url-hl-good';
        phishUrlEl.innerHTML =
          '<span>' + escapeHtml(c.prefix) + '</span>' +
          '<span class="' + hlClass + '">' + escapeHtml(c.domain) + '</span>' +
          '<span>' + escapeHtml(c.suffix) + '</span>';
      }

      if (rev) {
        phishExpEl.textContent = c.explain;
        phishExpEl.className = 'w15-explain-box show ' + (c.isFake ? 'lose' : 'win');
      } else {
        phishExpEl.className = 'w15-explain-box';
        phishExpEl.textContent = '';
      }

      var score = state.phishResults.filter(function (x) { return x === true; }).length;
      phishScoreEl.textContent = 'คะแนน: ' + score + ' / ' + PHISH_CASES.length;

      caseDotsEl.innerHTML = PHISH_CASES.map(function (_, i) {
        var cls = 'w15-case-dot' +
          (i === state.phishIdx ? ' active' : '') +
          (state.phishResults[i] === true ? ' done-ok' : (state.phishResults[i] === false ? ' done-no' : ''));
        return '<button type="button" class="' + cls + '" data-w15-case="' + i + '">' + (i + 1) + '</button>';
      }).join('');
    }

    function rollStudent() {
      if (state.spinIv) { window.clearInterval(state.spinIv); state.spinIv = null; }
      var minN = Math.max(1, parseInt(minNoEl.value, 10) || 1);
      var maxN = Math.max(minN, parseInt(maxNoEl.value, 10) || 40);
      var pool = [];
      for (var i = minN; i <= maxN; i++) {
        if (state.calledSet.indexOf(i) === -1) pool.push(i);
      }
      if (pool.length === 0) {
        state.calledSet = [];
        for (var k = minN; k <= maxN; k++) pool.push(k);
      }
      var ticks = 0;
      state.spinIv = window.setInterval(function () {
        pickedNumEl.textContent = String(pool[Math.floor(Math.random() * pool.length)]).padStart(2, '0');
        ticks++;
        if (ticks >= 12) {
          window.clearInterval(state.spinIv);
          state.spinIv = null;
          var winner = pool[Math.floor(Math.random() * pool.length)];
          state.calledSet.push(winner);
          pickedNumEl.textContent = String(winner).padStart(2, '0');
          calledListEl.textContent = 'สุ่มไปแล้ว (' + state.calledSet.length + ' คน): เลขที่ ' + state.calledSet.join(', ');
        }
      }, 45);
    }

    function updateTimerUI() {
      timerOutEl.textContent = String(state.timerLeft);
      timerOutEl.classList.toggle('danger', state.timerLeft <= 5);
    }

    function stopTimer() {
      if (state.timerIv) { window.clearInterval(state.timerIv); state.timerIv = null; }
      timerStartBtn.textContent = 'เริ่มจับเวลา';
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-w15-tab]');
      if (tabBtn) {
        var target = tabBtn.getAttribute('data-w15-tab');
        container.querySelectorAll('[data-w15-tab]').forEach(function (b) {
          var active = b.getAttribute('data-w15-tab') === target;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        container.querySelectorAll('[data-w15-panel]').forEach(function (p) {
          p.classList.toggle('active', p.getAttribute('data-w15-panel') === target);
        });
        return;
      }

      var presetBtn = e.target.closest('[data-w15-preset]');
      if (presetBtn) {
        var key = presetBtn.getAttribute('data-w15-preset');
        state.rules = PRESETS[key].map(function (r) { return Object.assign({}, r); });
        state.matchedRuleIndex = -1;
        state.matchedResult = '';
        renderRules();
        return;
      }

      var togBtn = e.target.closest('[data-w15-toggle]');
      if (togBtn) {
        var tIdx = parseInt(togBtn.getAttribute('data-w15-toggle'), 10);
        state.rules[tIdx].action = state.rules[tIdx].action === 'ALLOW' ? 'BLOCK' : 'ALLOW';
        state.matchedRuleIndex = -1;
        renderRules();
        return;
      }

      var mvBtn = e.target.closest('[data-w15-move]');
      if (mvBtn) {
        var parts = mvBtn.getAttribute('data-w15-move').split(',').map(Number);
        var idx = parts[0], ni = idx + parts[1];
        if (ni >= 0 && ni < state.rules.length) {
          var tmp = state.rules[idx];
          state.rules[idx] = state.rules[ni];
          state.rules[ni] = tmp;
          state.matchedRuleIndex = -1;
          renderRules();
        }
        return;
      }

      var delBtn = e.target.closest('[data-w15-del]');
      if (delBtn) {
        state.rules.splice(parseInt(delBtn.getAttribute('data-w15-del'), 10), 1);
        state.matchedRuleIndex = -1;
        renderRules();
        return;
      }

      var pktChip = e.target.closest('[data-w15-pkt]');
      if (pktChip) {
        container.querySelectorAll('[data-w15-pkt]').forEach(function (c) { c.classList.remove('selected'); });
        pktChip.classList.add('selected');
        var pParts = pktChip.getAttribute('data-w15-pkt').split('|');
        testLabelEl.value = pParts[0];
        testProtoEl.value = pParts[1];
        testPortEl.value = pParts[2];
        return;
      }

      if (e.target.closest('[data-testid="w15-fire-btn"]')) {
        var label = testLabelEl.value.trim() || 'Custom Packet';
        var proto = testProtoEl.value;
        var port = proto === 'ICMP' ? 'ANY' : (testPortEl.value.trim() || '80');
        runSinglePacket(label, proto, port);
        return;
      }

      var caseBtn = e.target.closest('[data-w15-case]');
      if (caseBtn) {
        state.phishIdx = parseInt(caseBtn.getAttribute('data-w15-case'), 10);
        renderPhish();
        return;
      }

      if (e.target.closest('[data-testid="w15-vote-safe"]')) {
        state.phishResults[state.phishIdx] = (PHISH_CASES[state.phishIdx].isFake === false);
        state.phishRevealed[state.phishIdx] = true;
        renderPhish();
        return;
      }
      if (e.target.closest('[data-testid="w15-vote-fake"]')) {
        state.phishResults[state.phishIdx] = (PHISH_CASES[state.phishIdx].isFake === true);
        state.phishRevealed[state.phishIdx] = true;
        renderPhish();
        return;
      }

      var stepBtn = e.target.closest('[data-w15-phish-step]');
      if (stepBtn) {
        var delta = parseInt(stepBtn.getAttribute('data-w15-phish-step'), 10);
        state.phishIdx = (state.phishIdx + delta + PHISH_CASES.length) % PHISH_CASES.length;
        renderPhish();
        return;
      }

      var setTBtn = e.target.closest('[data-w15-set-timer]');
      if (setTBtn) {
        stopTimer();
        state.timerBase = parseInt(setTBtn.getAttribute('data-w15-set-timer'), 10);
        state.timerLeft = state.timerBase;
        updateTimerUI();
        return;
      }

      if (e.target.closest('[data-testid="w15-timer-start"]')) {
        if (state.timerIv) {
          stopTimer();
          return;
        }
        if (state.timerLeft <= 0) state.timerLeft = state.timerBase;
        timerStartBtn.textContent = 'หยุดชั่วคราว';
        state.timerIv = window.setInterval(function () {
          state.timerLeft--;
          updateTimerUI();
          if (state.timerLeft <= 0) stopTimer();
        }, 1000);
        return;
      }

      var actBtn = e.target.closest('[data-w15-act]');
      if (actBtn) {
        var act = actBtn.getAttribute('data-w15-act');
        if (act === 'add-rule') {
          var name = newRuleNameEl.value.trim() || 'Custom Port Rule';
          var protoN = newRuleProtoEl.value;
          var portN = newRulePortEl.value.trim().toUpperCase() || 'ANY';
          if (protoN === 'ICMP' || protoN === 'ANY') portN = 'ANY';
          state.rules.push({ name: name, proto: protoN, port: portN, action: newRuleActionEl.value });
          newRuleNameEl.value = '';
          state.matchedRuleIndex = -1;
          renderRules();
        } else if (act === 'fire-all') {
          var batch = [
            ['HTTPS Web', 'TCP', '443'],
            ['HTTP Web', 'TCP', '80'],
            ['Telnet Remote', 'TCP', '23'],
            ['SSH Admin', 'TCP', '22'],
            ['ICMP Ping', 'ICMP', 'ANY']
          ];
          batch.forEach(function (item, i) {
            var id = window.setTimeout(function () {
              runSinglePacket(item[0], item[1], item[2]);
            }, i * 250);
            state.batchTimers.push(id);
          });
        } else if (act === 'clear-logs') {
          state.logs = [];
          renderLogs();
        } else if (act === 'reveal-phish') {
          state.phishRevealed[state.phishIdx] = true;
          renderPhish();
        } else if (act === 'reset-phish') {
          state.phishIdx = 0;
          state.phishResults = [null, null, null, null, null];
          state.phishRevealed = [false, false, false, false, false];
          renderPhish();
        } else if (act === 'roll-student') {
          rollStudent();
        } else if (act === 'reset-called') {
          state.calledSet = [];
          pickedNumEl.textContent = '--';
          calledListEl.textContent = 'ล้างรายชื่อแล้ว พร้อมสุ่มรอบใหม่';
        } else if (act === 'reset-timer') {
          stopTimer();
          state.timerLeft = state.timerBase;
          updateTimerUI();
        }
      }
    }

    container.addEventListener('click', onClick);

    renderRules();
    renderLogs();
    renderPhish();
    updateTimerUI();

    function unmount() {
      clearAllTimers();
      container.removeEventListener('click', onClick);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  window.NetLab.labs.w15 = { mount: mount };
})();
