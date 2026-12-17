/* ==========================================================================
   Week 8 Interactive Lab: 8-Bit Binary Switchboard, IPv4 Inspector & Subnet Splitter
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
      var rendered = window.NetLab.icons.svg(name, cls || 'nl-ico');
      if (rendered) return rendered;
    }
    var map = {
      binary: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 9v6"/><path d="M16 9a2 2 0 0 1 0 6v0a2 2 0 0 1 0-6z"/>',
      network: '<rect x="9" y="2" width="6" height="4" rx="1"/><rect x="2" y="18" width="6" height="4" rx="1"/><rect x="16" y="18" width="6" height="4" rx="1"/><path d="M12 6v6"/><path d="M5 18v-4h14v4"/>',
      timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M9 2h6"/>',
      shuffle: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/>',
      target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
      pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'
    };
    var body = map[name] || '<circle cx="12" cy="12" r="9"/>';
    return '<svg class="' + escapeHtml(cls || 'nl-ico') + '" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  function injectStyles() {
    if (document.getElementById('netlab-style-w08')) return;
    var style = document.createElement('style');
    style.id = 'netlab-style-w08';
    style.textContent = [
      '.w08-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); }',
      '.w08-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w08-tab { min-height: 44px; padding: 10px 16px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: transform 200ms var(--ease-out-expo), background 200ms, color 200ms, border-color 200ms; }',
      '.w08-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w08-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w08-panel { display: none; }',
      '.w08-panel.active { display: block; }',
      '.w08-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w08-card + .w08-card { margin-top: 14px; }',
      '.w08-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }',
      '.w08-between { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; }',
      '.w08-btn { min-height: 44px; padding: 9px 16px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.92rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 7px; transition: transform 200ms var(--ease-out-expo), background 200ms; }',
      '.w08-btn:hover { border-color: var(--primary); transform: translateY(-1px); }',
      '.w08-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w08-btn.accent { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w08-btn.amber { background: var(--amber); color: #fff; border-color: var(--amber); }',
      '.w08-btn.sm { min-height: 38px; padding: 6px 12px; font-size: 0.84rem; border-radius: var(--radius-pill); }',
      '.w08-input, .w08-select { min-height: 42px; padding: 7px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface-muted); color: var(--ink); font-family: var(--font-mono); font-size: 1rem; font-weight: 700; text-align: center; min-width: 0; }',
      '.w08-input:focus, .w08-select:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',

      /* Tab 1: Binary Switchboard */
      '.w08-hero-readout { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; padding: 18px 22px; background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); margin-bottom: 14px; }',
      '.w08-big-num { font-size: clamp(2.4rem, 6vw, 4rem); font-weight: 700; color: var(--primary); font-family: var(--font-mono); line-height: 1.05; }',
      '.w08-bin-str { font-size: clamp(1.35rem, 4vw, 2rem); font-weight: 700; letter-spacing: 0.14em; color: var(--amber); font-family: var(--font-mono); word-break: break-all; }',
      '.w08-switches { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 10px; margin-bottom: 14px; }',
      '.w08-sw-col { text-align: center; min-width: 0; }',
      '.w08-sw-weight { font-size: 1.05rem; font-weight: 700; color: var(--ink-muted); margin-bottom: 6px; font-family: var(--font-mono); }',
      '.w08-sw-btn { width: 100%; min-height: 108px; border-radius: var(--radius-lg); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink-muted); font-size: 2.1rem; font-weight: 700; font-family: var(--font-mono); cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; transition: transform 200ms var(--ease-out-expo), background 200ms, color 200ms, border-color 200ms; }',
      '.w08-sw-btn:hover { border-color: var(--primary); }',
      '.w08-sw-btn .lbl { font-size: 0.78rem; font-family: var(--font-sans); font-weight: 600; }',
      '.w08-sw-btn.on { background: var(--primary); color: var(--on-primary); border-color: var(--primary); transform: translateY(-4px); box-shadow: var(--shadow-md); }',
      '.w08-challenge { margin-top: 14px; padding: 14px 18px; border-radius: var(--radius-lg); background: var(--accent-soft); border: 1px solid var(--accent); color: var(--accent-ink); display: none; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; font-weight: 700; }',
      '.w08-challenge.show { display: flex; }',
      '.w08-challenge.win { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w08-custom-box { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; background: var(--surface-muted); padding: 8px 12px; border-radius: var(--radius-lg); border: 1px solid var(--border); }',

      /* Tab 2: IP Inspector & Subnet Splitter */
      '.w08-ip-inputs { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }',
      '.w08-oct { width: 72px; }',
      '.w08-sep { font-size: 1.35rem; font-weight: 700; color: var(--ink-muted); }',
      '.w08-insp-bar { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--border); }',
      '.w08-pill { padding: 5px 12px; border-radius: var(--radius-pill); font-size: 0.85rem; font-weight: 700; border: 1px solid var(--border); }',
      '.w08-pill.blue { background: var(--accent-soft); color: var(--accent-ink); border-color: var(--accent); }',
      '.w08-pill.teal { background: var(--primary-soft); color: var(--primary-ink); border-color: var(--primary); }',
      '.w08-pill.amber { background: var(--amber-soft); color: var(--amber-ink); border-color: var(--amber); }',
      '.w08-pill.danger { background: var(--danger-soft); color: var(--danger-ink); border-color: var(--danger); }',
      '.w08-pill.success { background: var(--success-soft); color: var(--success-ink); border-color: var(--success); }',
      '.w08-bin-compare { margin-top: 14px; background: var(--terminal-bg); color: var(--terminal-ink); border: 1px solid var(--terminal-border); border-radius: var(--radius-lg); padding: 14px; }',
      '.w08-bin-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; font-size: 0.85rem; color: var(--terminal-muted); }',
      '.w08-bin-legend { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }',
      '.w08-leg-dot { width: 10px; height: 10px; border-radius: 3px; display: inline-block; margin-right: 5px; }',
      '.w08-bin-rows { display: flex; flex-direction: column; gap: 8px; font-family: var(--font-mono); font-size: 0.9rem; }',
      '.w08-bin-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }',
      '.w08-bin-lbl { width: 110px; color: var(--terminal-muted); font-family: var(--font-sans); font-size: 0.85rem; font-weight: 600; flex-shrink: 0; }',
      '.w08-bin-bits { overflow-wrap: anywhere; word-break: break-word; }',
      '.w08-bit-net { color: #94A3B8; }',
      '.w08-bit-sub { color: #2DD4BF; font-weight: 700; background: rgba(45, 212, 191, 0.16); padding: 1px 4px; border-radius: 4px; }',
      '.w08-bit-host { color: #FBBF24; font-weight: 700; background: rgba(251, 191, 36, 0.16); padding: 1px 4px; border-radius: 4px; }',
      '.w08-bit-sep { color: #FB7185; font-weight: 700; margin: 0 3px; }',
      '.w08-bin-dec { color: #E2E8F0; font-size: 0.86rem; margin-left: auto; }',
      '.w08-cidr-bar { display: flex; gap: 8px; flex-wrap: wrap; margin: 14px 0; }',
      '.w08-cidr-btn { min-height: 44px; padding: 8px 14px; border-radius: var(--radius-lg); background: var(--surface); color: var(--ink); border: 1px solid var(--border); font-size: 0.92rem; font-weight: 700; cursor: pointer; font-family: var(--font-mono); }',
      '.w08-cidr-btn.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w08-ruler-bar { display: flex; height: 36px; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border); }',
      '.w08-ruler-seg { flex: 1; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; color: #fff; border-right: 1px solid rgba(15,23,42,0.35); overflow: hidden; white-space: nowrap; }',
      '.w08-ruler-seg:last-child { border-right: none; }',
      '.w08-ruler-pin-row { position: relative; height: 30px; margin-top: 6px; }',
      '.w08-ruler-pin { position: absolute; transform: translateX(-50%); background: var(--amber); color: #fff; font-weight: 700; font-size: 0.78rem; font-family: var(--font-mono); padding: 3px 10px; border-radius: var(--radius-pill); white-space: nowrap; display: inline-flex; align-items: center; gap: 4px; }',
      '.w08-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 14px 0; }',
      '.w08-stat { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 12px 14px; min-width: 0; }',
      '.w08-stat-k { font-size: 0.82rem; color: var(--ink-muted); }',
      '.w08-stat-v { font-size: 1.25rem; font-weight: 700; color: var(--primary); font-family: var(--font-mono); margin-top: 4px; overflow-wrap: anywhere; }',
      '.w08-subnet-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px; }',
      '.w08-sub-room { border-radius: var(--radius-lg); padding: 14px 16px; background: var(--surface); border: 1px solid var(--border); transition: transform 200ms var(--ease-out-expo), border-color 200ms; min-width: 0; }',
      '.w08-sub-room.match { border: 2px solid var(--primary); background: var(--primary-soft); }',
      '.w08-sub-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; flex-wrap: wrap; }',
      '.w08-sub-title { margin: 0; font-size: 1rem; font-weight: 700; color: var(--ink); display: inline-flex; align-items: center; gap: 8px; }',
      '.w08-swatch { width: 10px; height: 10px; border-radius: 3px; display: inline-block; flex-shrink: 0; }',
      '.w08-sub-mono { font-family: var(--font-mono); font-size: 0.88rem; line-height: 1.65; background: var(--surface-muted); color: var(--ink); padding: 10px 12px; border-radius: var(--radius-md); border: 1px solid var(--border); overflow-wrap: anywhere; }',

      /* Tab 3: Picker & Timer */
      '.w08-picker-wrap { display: grid; grid-template-columns: 1.15fr 1fr; gap: 16px; align-items: stretch; }',
      '.w08-panel-box { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 24px; text-align: center; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; min-width: 0; }',
      '.w08-wheel-num { font-size: clamp(3rem, 9vw, 5.2rem); font-weight: 700; color: var(--amber); line-height: 1.1; font-family: var(--font-mono); }',
      '.w08-timer-num { font-size: clamp(3rem, 9vw, 5.2rem); font-weight: 700; color: var(--primary); line-height: 1.1; font-family: var(--font-mono); }',
      '.w08-timer-num.danger { color: var(--danger); }',
      '.w08-called-list { font-size: 0.9rem; color: var(--ink-muted); min-height: 22px; }',

      '@media (max-width: 820px) { .w08-picker-wrap { grid-template-columns: 1fr; } }',
      '@media (max-width: 640px) { .w08-switches { grid-template-columns: repeat(4, minmax(0, 1fr)); } .w08-sw-btn { min-height: 82px; font-size: 1.6rem; } .w08-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); } .w08-oct { width: 58px; } .w08-bin-lbl { width: auto; } .w08-bin-dec { margin-left: 0; } .w08-card, .w08-panel-box { padding: 14px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];
  var ROOM_COLORS = ['#1D4ED8', '#0F766E', '#B45309', '#6D28D9', '#BE123C', '#0369A1', '#047857', '#7E22CE'];

  function clampOctet(val) {
    var n = parseInt(val, 10);
    if (isNaN(n) || n < 0) return 0;
    if (n > 255) return 255;
    return n;
  }

  function toBin8(n) {
    return n.toString(2).padStart(8, '0');
  }

  function classifyIP(o1, o2) {
    var cls = 'Class E (Reserved)';
    if (o1 === 0) cls = 'Reserved (0.x.x.x)';
    else if (o1 <= 126) cls = 'Class A';
    else if (o1 === 127) cls = 'Loopback (127.x)';
    else if (o1 <= 191) cls = 'Class B';
    else if (o1 <= 223) cls = 'Class C';
    else if (o1 <= 239) cls = 'Class D (Multicast)';

    var scope = 'Public IP (สาธารณะ)';
    var scopeClass = 'blue';
    if (o1 === 127) {
      scope = 'Loopback (เช็กการ์ดแลนเครื่องตัวเอง)';
      scopeClass = 'teal';
    } else if (o1 === 169 && o2 === 254) {
      scope = 'APIPA (ขอ IP จาก DHCP ไม่สำเร็จ)';
      scopeClass = 'danger';
    } else if (o1 === 10 || (o1 === 172 && o2 >= 16 && o2 <= 31) || (o1 === 192 && o2 === 168)) {
      scope = 'Private IP (RFC 1918 • ใช้ใน LAN/ผ่าน NAT)';
      scopeClass = 'teal';
    } else if (o1 >= 224) {
      scope = 'IP พิเศษ (ไม่แจกเครื่องทั่วไป)';
      scopeClass = 'amber';
    }
    return { cls: cls, scope: scope, scopeClass: scopeClass };
  }

  function mount(container, ctx) {
    injectStyles();

    var state = {
      bits: [0, 0, 0, 0, 0, 0, 0, 0],
      challengeTarget: null,
      currentPrefix: 26,
      called: [],
      spinIv: null,
      timerIv: null
    };

    function clearTimers() {
      if (state.spinIv) { window.clearInterval(state.spinIv); state.spinIv = null; }
      if (state.timerIv) { window.clearInterval(state.timerIv); state.timerIv = null; }
    }

    container.innerHTML = [
      '<div class="w08-lab" data-testid="w08-lab-root">',
      '  <div class="w08-tabs" role="tablist" aria-label="กิจกรรมสัปดาห์ที่ 8">',
      '    <button type="button" class="w08-tab active" role="tab" aria-selected="true" data-w08-tab="bin" data-testid="w08-tab-bin">' + icon('binary') + '<span>1. สวิตช์ฐานสอง 8 บิต</span></button>',
      '    <button type="button" class="w08-tab" role="tab" aria-selected="false" data-w08-tab="sub" data-testid="w08-tab-sub">' + icon('network') + '<span>2. ตั้ง IP &amp; แยกวง Subnet</span></button>',
      '    <button type="button" class="w08-tab" role="tab" aria-selected="false" data-w08-tab="pick" data-testid="w08-tab-pick">' + icon('timer') + '<span>3. สุ่มเลขที่ &amp; จับเวลา</span></button>',
      '  </div>',

      '  <section class="w08-panel active" role="tabpanel" data-w08-panel="bin">',
      '    <div class="w08-hero-readout">',
      '      <div>',
      '        <div style="color:var(--ink-muted);font-size:0.9rem;">ค่าเลขฐานสิบปัจจุบัน (Decimal)</div>',
      '        <div class="w08-big-num" data-testid="w08-dec-out">0</div>',
      '      </div>',
      '      <div style="text-align:right;">',
      '        <div style="color:var(--ink-muted);font-size:0.9rem;">เลขฐานสอง 8 บิต (Binary)</div>',
      '        <div class="w08-bin-str" data-testid="w08-bin-out">00000000</div>',
      '        <div data-w08-formula style="color:var(--ink-muted);font-size:0.95rem;margin-top:4px;">ปิดทุกสวิตช์ = 0</div>',
      '      </div>',
      '    </div>',
      '    <div class="w08-switches" data-w08-switches></div>',
      '    <div class="w08-row">',
      '      <button type="button" class="w08-btn amber" data-w08-act="start-challenge">' + icon('target') + '<span>สุ่มโจทย์ท้าดวล</span></button>',
      '      <div class="w08-custom-box">',
      '        <label for="w08CustomBin" style="font-size:0.88rem;color:var(--ink-muted);font-weight:600;">ตั้งเลขเอง (0–255):</label>',
      '        <input id="w08CustomBin" type="number" class="w08-input" value="168" min="0" max="255" style="width:82px;">',
      '        <button type="button" class="w08-btn primary sm" data-w08-act="apply-show">แสดงทันที</button>',
      '        <button type="button" class="w08-btn amber sm" data-w08-act="apply-challenge">ตั้งเป็นโจทย์ให้เด็กกด</button>',
      '      </div>',
      '      <button type="button" class="w08-btn accent sm" data-w08-preset-bin="192">192</button>',
      '      <button type="button" class="w08-btn accent sm" data-w08-preset-bin="168">168</button>',
      '      <button type="button" class="w08-btn accent sm" data-w08-preset-bin="255">255</button>',
      '      <button type="button" class="w08-btn sm" data-w08-preset-bin="0">รีเซ็ต 0</button>',
      '    </div>',
      '    <div class="w08-challenge" data-w08-challenge-bar>',
      '      <div data-w08-challenge-text></div>',
      '      <button type="button" class="w08-btn sm" data-w08-act="start-challenge">สุ่มเลขใหม่</button>',
      '    </div>',
      '  </section>',

      '  <section class="w08-panel" role="tabpanel" data-w08-panel="sub">',
      '    <div class="w08-card">',
      '      <div class="w08-between">',
      '        <div>',
      '          <div style="font-size:0.9rem;color:var(--ink-muted);margin-bottom:8px;">กรอกหมายเลข IPv4 เพื่อวิเคราะห์และแยกวง Subnet ทันที:</div>',
      '          <div class="w08-ip-inputs">',
      '            <input type="number" class="w08-input w08-oct" aria-label="Octet 1" data-w08-oct="1" value="192" min="0" max="255">',
      '            <span class="w08-sep">.</span>',
      '            <input type="number" class="w08-input w08-oct" aria-label="Octet 2" data-w08-oct="2" value="168" min="0" max="255">',
      '            <span class="w08-sep">.</span>',
      '            <input type="number" class="w08-input w08-oct" aria-label="Octet 3" data-w08-oct="3" value="10" min="0" max="255">',
      '            <span class="w08-sep">.</span>',
      '            <input type="number" class="w08-input w08-oct" aria-label="Octet 4" data-w08-oct="4" value="45" min="0" max="255">',
      '            <span class="w08-sep">/</span>',
      '            <select class="w08-select" aria-label="CIDR Prefix" data-w08-prefix-select>',
      '              <option value="24">/24</option>',
      '              <option value="25">/25</option>',
      '              <option value="26" selected>/26</option>',
      '              <option value="27">/27</option>',
      '              <option value="28">/28</option>',
      '              <option value="29">/29</option>',
      '              <option value="30">/30</option>',
      '            </select>',
      '          </div>',
      '        </div>',
      '        <button type="button" class="w08-btn amber" data-w08-act="random-ip">' + icon('shuffle') + '<span>สุ่ม IP ตัวอย่าง</span></button>',
      '      </div>',
      '      <div class="w08-row" style="margin-top:12px;">',
      '        <span style="font-size:0.86rem;color:var(--ink-muted);">ตัวอย่างกดไว:</span>',
      '        <button type="button" class="w08-btn sm" data-w08-ip="192,168,10,0,26">192.168.10.0/26</button>',
      '        <button type="button" class="w08-btn sm" data-w08-ip="192,168,1,45,25">192.168.1.45/25</button>',
      '        <button type="button" class="w08-btn sm" data-w08-ip="172,16,20,130,26">172.16.20.130/26</button>',
      '        <button type="button" class="w08-btn sm" data-w08-ip="10,0,1,200,27">10.0.1.200/27</button>',
      '        <button type="button" class="w08-btn sm" data-w08-ip="169,254,12,5,24">169.254.12.5 (APIPA)</button>',
      '        <button type="button" class="w08-btn sm" data-w08-ip="127,0,0,1,24">127.0.0.1 (Loopback)</button>',
      '      </div>',
      '      <div class="w08-insp-bar" data-w08-inspector></div>',
      '      <div class="w08-bin-compare" data-w08-bin-compare></div>',
      '    </div>',

      '    <div class="w08-cidr-bar" data-w08-cidr-bar>',
      '      <button type="button" class="w08-cidr-btn" data-w08-cidr="24">/24 (1 วง)</button>',
      '      <button type="button" class="w08-cidr-btn" data-w08-cidr="25">/25 (2 วง)</button>',
      '      <button type="button" class="w08-cidr-btn active" data-w08-cidr="26">/26 (4 วง)</button>',
      '      <button type="button" class="w08-cidr-btn" data-w08-cidr="27">/27 (8 วง)</button>',
      '      <button type="button" class="w08-cidr-btn" data-w08-cidr="28">/28 (16 วง)</button>',
      '      <button type="button" class="w08-cidr-btn" data-w08-cidr="29">/29 (32 วง)</button>',
      '      <button type="button" class="w08-cidr-btn" data-w08-cidr="30">/30 (64 วง)</button>',
      '    </div>',

      '    <div class="w08-card">',
      '      <div class="w08-between" style="margin-bottom:8px;">',
      '        <span style="font-size:0.9rem;color:var(--ink-muted);">ภาพรวมการแบ่งช่วง Octet สุดท้าย (0 – 255)</span>',
      '        <span data-w08-ruler-summary style="color:var(--primary);font-weight:700;font-size:0.9rem;"></span>',
      '      </div>',
      '      <div class="w08-ruler-bar" data-w08-ruler-bar></div>',
      '      <div class="w08-ruler-pin-row"><div class="w08-ruler-pin" data-w08-ruler-pin></div></div>',
      '    </div>',

      '    <div class="w08-stats" data-w08-stats></div>',
      '    <div data-w08-grid-note style="font-size:0.9rem;color:var(--amber-ink);background:var(--amber-soft);border:1px solid var(--amber);padding:10px 14px;border-radius:var(--radius-md);margin-bottom:12px;display:none;"></div>',
      '    <div class="w08-subnet-grid" data-w08-subnet-grid data-testid="w08-subnet-grid"></div>',
      '  </section>',

      '  <section class="w08-panel" role="tabpanel" data-w08-panel="pick">',
      '    <div class="w08-picker-wrap">',
      '      <div class="w08-panel-box">',
      '        <div>',
      '          <div style="font-size:1.2rem;font-weight:700;color:var(--amber-ink);">สุ่มเลขที่ผู้โชคดีตอบคำถาม</div>',
      '          <div style="margin-top:10px;color:var(--ink-muted);">จำนวนนักเรียนในห้อง: <input type="number" class="w08-input" data-w08-max-stu value="35" min="1" max="60" style="width:80px;"> คน</div>',
      '        </div>',
      '        <div class="w08-wheel-num" data-testid="w08-picked-num">?</div>',
      '        <div>',
      '          <div class="w08-row" style="justify-content:center;">',
      '            <button type="button" class="w08-btn amber" data-w08-act="spin-student">' + icon('shuffle') + '<span>สุ่มเลขที่เลย</span></button>',
      '            <button type="button" class="w08-btn" data-w08-act="reset-called">ล้างประวัติ</button>',
      '          </div>',
      '          <div class="w08-called-list" data-w08-called-list style="margin-top:10px;">ยังไม่ได้สุ่ม</div>',
      '        </div>',
      '      </div>',
      '      <div class="w08-panel-box">',
      '        <div style="font-size:1.2rem;font-weight:700;color:var(--primary);">จับเวลาคิดคำตอบ</div>',
      '        <div class="w08-timer-num" data-testid="w08-timer-out">15</div>',
      '        <div class="w08-row" style="justify-content:center;">',
      '          <button type="button" class="w08-btn accent" data-w08-timer="15">เริ่ม 15 วิ</button>',
      '          <button type="button" class="w08-btn primary" data-w08-timer="30">เริ่ม 30 วิ</button>',
      '          <button type="button" class="w08-btn" data-w08-act="stop-timer">หยุด</button>',
      '        </div>',
      '      </div>',
      '    </div>',
      '  </section>',
      '</div>'
    ].join('\n');

    var switchesEl = container.querySelector('[data-w08-switches]');
    var decOutEl = container.querySelector('[data-testid="w08-dec-out"]');
    var binOutEl = container.querySelector('[data-testid="w08-bin-out"]');
    var formulaEl = container.querySelector('[data-w08-formula]');
    var challengeBarEl = container.querySelector('[data-w08-challenge-bar]');
    var challengeTextEl = container.querySelector('[data-w08-challenge-text]');
    var customBinEl = container.querySelector('#w08CustomBin');

    var prefixSelectEl = container.querySelector('[data-w08-prefix-select]');
    var inspectorEl = container.querySelector('[data-w08-inspector]');
    var binCompareEl = container.querySelector('[data-w08-bin-compare]');
    var rulerSummaryEl = container.querySelector('[data-w08-ruler-summary]');
    var rulerBarEl = container.querySelector('[data-w08-ruler-bar]');
    var rulerPinEl = container.querySelector('[data-w08-ruler-pin]');
    var statsEl = container.querySelector('[data-w08-stats]');
    var gridNoteEl = container.querySelector('[data-w08-grid-note]');
    var subnetGridEl = container.querySelector('[data-w08-subnet-grid]');

    var maxStuEl = container.querySelector('[data-w08-max-stu]');
    var pickedNumEl = container.querySelector('[data-testid="w08-picked-num"]');
    var calledListEl = container.querySelector('[data-w08-called-list]');
    var timerOutEl = container.querySelector('[data-testid="w08-timer-out"]');

    function renderSwitches() {
      var sum = 0;
      var parts = [];
      switchesEl.innerHTML = state.bits.map(function (b, idx) {
        if (b) {
          sum += WEIGHTS[idx];
          parts.push(WEIGHTS[idx]);
        }
        return '<div class="w08-sw-col">' +
          '<div class="w08-sw-weight">' + WEIGHTS[idx] + '</div>' +
          '<button type="button" class="w08-sw-btn' + (b ? ' on' : '') + '" data-w08-bit="' + idx + '" data-weight="' + WEIGHTS[idx] + '" aria-pressed="' + (b ? 'true' : 'false') + '">' +
            b + '<span class="lbl">' + (b ? 'เปิด (ON)' : 'ปิด (OFF)') + '</span>' +
          '</button>' +
        '</div>';
      }).join('');

      decOutEl.textContent = String(sum);
      binOutEl.textContent = state.bits.join('');
      formulaEl.textContent = parts.length ? (parts.join(' + ') + ' = ' + sum) : 'ปิดทุกสวิตช์ = 0';

      if (state.challengeTarget !== null) {
        challengeBarEl.classList.add('show');
        if (sum === state.challengeTarget) {
          challengeBarEl.classList.add('win');
          challengeTextEl.textContent = 'ถูกต้อง! เปิดสวิตช์ได้ ' + state.challengeTarget + ' (' + state.bits.join('') + ') สำเร็จ';
        } else {
          challengeBarEl.classList.remove('win');
          challengeTextEl.textContent = 'ภารกิจ: เปิดสวิตช์ให้ได้เลข ' + state.challengeTarget + ' (ตอนนี้ได้ ' + sum + ')';
        }
      }
    }

    function setPresetBin(num) {
      var n = clampOctet(num);
      state.challengeTarget = null;
      challengeBarEl.classList.remove('show', 'win');
      for (var i = 0; i < 8; i++) {
        state.bits[i] = (n & WEIGHTS[i]) ? 1 : 0;
      }
      renderSwitches();
    }

    function choosePrefix(p) {
      state.currentPrefix = p;
      prefixSelectEl.value = String(p);
      container.querySelectorAll('[data-w08-cidr]').forEach(function (btn) {
        btn.classList.toggle('active', parseInt(btn.getAttribute('data-w08-cidr'), 10) === p);
      });
      updateSubnetLive();
    }

    function setIP(a, b, c, d, p) {
      container.querySelector('[data-w08-oct="1"]').value = a;
      container.querySelector('[data-w08-oct="2"]').value = b;
      container.querySelector('[data-w08-oct="3"]').value = c;
      container.querySelector('[data-w08-oct="4"]').value = d;
      choosePrefix(p);
    }

    function updateSubnetLive() {
      var o1 = clampOctet(container.querySelector('[data-w08-oct="1"]').value);
      var o2 = clampOctet(container.querySelector('[data-w08-oct="2"]').value);
      var o3 = clampOctet(container.querySelector('[data-w08-oct="3"]').value);
      var o4 = clampOctet(container.querySelector('[data-w08-oct="4"]').value);
      var prefix = state.currentPrefix;
      var base3 = o1 + '.' + o2 + '.' + o3;
      var fullIP = base3 + '.' + o4;

      var borrowed = prefix - 24;
      var hostBits = 32 - prefix;
      var subnets = Math.pow(2, borrowed);
      var block = 256 / subnets;
      var usable = Math.pow(2, hostBits) - 2;
      var maskLast = 256 - block;

      var matchIdx = Math.floor(o4 / block);
      var matchNet = matchIdx * block;
      var matchBc = matchNet + block - 1;
      var roleTxt = 'Usable Host (ตั้งให้เครื่องได้ • วงย่อยที่ ' + (matchIdx + 1) + ')';
      var roleClass = 'success';
      if (o4 === matchNet) {
        roleTxt = 'Network ID (ชื่อวงที่ ' + (matchIdx + 1) + ' • ห้ามตั้งให้เครื่อง)';
        roleClass = 'danger';
      } else if (o4 === matchBc) {
        roleTxt = 'Broadcast (ท้ายวงที่ ' + (matchIdx + 1) + ' • ห้ามตั้งให้เครื่อง)';
        roleClass = 'danger';
      }

      var info = classifyIP(o1, o2);
      inspectorEl.innerHTML = [
        '<span class="w08-pill amber">' + escapeHtml(info.cls) + '</span>',
        '<span class="w08-pill ' + escapeHtml(info.scopeClass) + '">' + escapeHtml(info.scope) + '</span>',
        '<span class="w08-pill ' + roleClass + '">' + escapeHtml(roleTxt) + '</span>'
      ].join('');

      function formatLastOctet(num) {
        var b = toBin8(num);
        var subPart = b.slice(0, borrowed);
        var hostPart = b.slice(borrowed);
        return (borrowed > 0 ? '<span class="w08-bit-sub">' + subPart + '</span>' : '') +
          '<span class="w08-bit-sep">|</span><span class="w08-bit-host">' + hostPart + '</span>';
      }

      var net3Bin = '<span class="w08-bit-net">' + toBin8(o1) + '.' + toBin8(o2) + '.' + toBin8(o3) + '.</span>';
      var mask3Bin = '<span class="w08-bit-net">11111111.11111111.11111111.</span>';
      binCompareEl.innerHTML = [
        '<div class="w08-bin-head">',
        '  <span><strong>เทียบเลขฐานสองตามขอบเขต /' + prefix + '</strong> (ยืมบิต Subnet ' + borrowed + ' บิต • เหลือบิต Host ' + hostBits + ' บิต)</span>',
        '  <div class="w08-bin-legend">',
        '    <span><span class="w08-leg-dot" style="background:#94A3B8;"></span>Network (24 บิต)</span>',
        borrowed > 0 ? '    <span><span class="w08-leg-dot" style="background:#2DD4BF;"></span>Subnet (+' + borrowed + ' บิต)</span>' : '',
        '    <span><span class="w08-leg-dot" style="background:#FBBF24;"></span>Host (' + hostBits + ' บิต)</span>',
        '  </div>',
        '</div>',
        '<div class="w08-bin-rows">',
        '  <div class="w08-bin-row"><span class="w08-bin-lbl">IP Address</span><span class="w08-bin-bits">' + net3Bin + formatLastOctet(o4) + '</span><span class="w08-bin-dec">' + fullIP + '</span></div>',
        '  <div class="w08-bin-row"><span class="w08-bin-lbl">Subnet Mask</span><span class="w08-bin-bits">' + mask3Bin + formatLastOctet(maskLast) + '</span><span class="w08-bin-dec">255.255.255.' + maskLast + '</span></div>',
        '  <div class="w08-bin-row"><span class="w08-bin-lbl">Network ID</span><span class="w08-bin-bits">' + net3Bin + formatLastOctet(matchNet) + '</span><span class="w08-bin-dec">' + base3 + '.' + matchNet + '</span></div>',
        '</div>'
      ].join('');

      var segCount = Math.min(subnets, 16);
      var segHtml = [];
      for (var i = 0; i < segCount; i++) {
        var lbl = '';
        if (subnets <= 8) lbl = 'วง ' + (i + 1) + ' (.' + (i * block) + '–.' + ((i + 1) * block - 1) + ')';
        else if (subnets <= 16) lbl = String(i + 1);
        segHtml.push('<div class="w08-ruler-seg" style="background:' + ROOM_COLORS[i % ROOM_COLORS.length] + ';">' + lbl + '</div>');
      }
      rulerBarEl.innerHTML = segHtml.join('');

      var pct = ((o4 + 0.5) / 256) * 100;
      rulerPinEl.style.left = Math.min(88, Math.max(12, pct)) + '%';
      rulerPinEl.innerHTML = icon('pin', 'nl-ico-xs') + '<span>' + fullIP + ' (วง ' + (matchIdx + 1) + ')</span>';
      rulerSummaryEl.textContent = 'แบ่ง 256 เลข เป็น ' + subnets + ' วง วงละ ' + block + ' เลข (ใช้งานได้จริง ' + usable + ' เครื่อง/วง)';

      statsEl.innerHTML = [
        '<div class="w08-stat"><div class="w08-stat-k">Subnet Mask</div><div class="w08-stat-v">255.255.255.' + maskLast + '</div></div>',
        '<div class="w08-stat"><div class="w08-stat-k">จำนวนวงย่อย (2^n)</div><div class="w08-stat-v">' + subnets + ' วง</div></div>',
        '<div class="w08-stat"><div class="w08-stat-k">Block Size</div><div class="w08-stat-v">+' + block + '</div></div>',
        '<div class="w08-stat"><div class="w08-stat-k">เครื่องที่ใช้ได้/วง</div><div class="w08-stat-v">' + usable + ' เครื่อง</div></div>'
      ].join('');

      var indices = [];
      if (subnets <= 16) {
        for (var j = 0; j < subnets; j++) indices.push(j);
        gridNoteEl.style.display = 'none';
      } else {
        var setI = new Set([0, 1, 2, 3, Math.max(0, matchIdx - 1), matchIdx, Math.min(subnets - 1, matchIdx + 1), subnets - 1]);
        indices = Array.from(setI).sort(function (x, y) { return x - y; });
        gridNoteEl.style.display = 'block';
        gridNoteEl.textContent = 'วง /' + prefix + ' มีทั้งหมด ' + subnets + ' วงย่อย — แสดงวงแรกๆ วงที่ IP ตกอยู่ (วงที่ ' + (matchIdx + 1) + ') และวงสุดท้าย';
      }

      subnetGridEl.innerHTML = indices.map(function (idx) {
        var net = idx * block;
        var bc = net + block - 1;
        var isMatch = idx === matchIdx;
        var color = ROOM_COLORS[idx % ROOM_COLORS.length];
        return '<div class="w08-sub-room' + (isMatch ? ' match' : '') + '" data-testid="w08-subnet-room">' +
          '<div class="w08-sub-head">' +
            '<h4 class="w08-sub-title"><span class="w08-swatch" style="background:' + color + ';"></span><span>วงย่อยที่ ' + (idx + 1) + ' (/' + prefix + ')</span></h4>' +
            (isMatch ? '<span class="w08-pill teal">IP นี้อยู่วงนี้</span>' : '') +
          '</div>' +
          '<div class="w08-sub-mono">' +
            'Network   : ' + base3 + '.' + net + '<br>' +
            'Usable    : ' + base3 + '.' + (net + 1) + ' – .' + (bc - 1) + '<br>' +
            'Broadcast : ' + base3 + '.' + bc +
          '</div>' +
        '</div>';
      }).join('');
    }

    function spinStudent() {
      if (state.spinIv) { window.clearInterval(state.spinIv); state.spinIv = null; }
      var max = Math.max(1, Math.min(60, parseInt(maxStuEl.value, 10) || 35));
      var avail = [];
      for (var i = 1; i <= max; i++) {
        if (state.called.indexOf(i) === -1) avail.push(i);
      }
      if (!avail.length) {
        state.called = [];
        for (var k = 1; k <= max; k++) avail.push(k);
      }
      var ticks = 0;
      state.spinIv = window.setInterval(function () {
        pickedNumEl.textContent = String(Math.floor(Math.random() * max) + 1);
        ticks++;
        if (ticks > 12) {
          window.clearInterval(state.spinIv);
          state.spinIv = null;
          var pick = avail[Math.floor(Math.random() * avail.length)];
          state.called.push(pick);
          pickedNumEl.textContent = 'เลขที่ ' + pick;
          calledListEl.textContent = 'สุ่มไปแล้ว: ' + state.called.join(', ');
        }
      }, 45);
    }

    function startTimer(sec) {
      if (state.timerIv) { window.clearInterval(state.timerIv); state.timerIv = null; }
      var cur = sec;
      timerOutEl.classList.remove('danger');
      timerOutEl.textContent = String(cur);
      state.timerIv = window.setInterval(function () {
        cur--;
        timerOutEl.textContent = String(cur);
        if (cur <= 5) timerOutEl.classList.add('danger');
        if (cur <= 0) {
          window.clearInterval(state.timerIv);
          state.timerIv = null;
          timerOutEl.textContent = 'หมดเวลา!';
        }
      }, 1000);
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-w08-tab]');
      if (tabBtn) {
        var target = tabBtn.getAttribute('data-w08-tab');
        container.querySelectorAll('[data-w08-tab]').forEach(function (b) {
          var active = b.getAttribute('data-w08-tab') === target;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        container.querySelectorAll('[data-w08-panel]').forEach(function (p) {
          p.classList.toggle('active', p.getAttribute('data-w08-panel') === target);
        });
        return;
      }

      var bitBtn = e.target.closest('[data-w08-bit]');
      if (bitBtn) {
        var idx = parseInt(bitBtn.getAttribute('data-w08-bit'), 10);
        state.bits[idx] = state.bits[idx] ? 0 : 1;
        renderSwitches();
        return;
      }

      var presetBinBtn = e.target.closest('[data-w08-preset-bin]');
      if (presetBinBtn) {
        setPresetBin(presetBinBtn.getAttribute('data-w08-preset-bin'));
        return;
      }

      var cidrBtn = e.target.closest('[data-w08-cidr]');
      if (cidrBtn) {
        choosePrefix(parseInt(cidrBtn.getAttribute('data-w08-cidr'), 10));
        return;
      }

      var ipBtn = e.target.closest('[data-w08-ip]');
      if (ipBtn) {
        var parts = ipBtn.getAttribute('data-w08-ip').split(',').map(Number);
        setIP(parts[0], parts[1], parts[2], parts[3], parts[4]);
        return;
      }

      var timerBtn = e.target.closest('[data-w08-timer]');
      if (timerBtn) {
        startTimer(parseInt(timerBtn.getAttribute('data-w08-timer'), 10));
        return;
      }

      var actBtn = e.target.closest('[data-w08-act]');
      if (actBtn) {
        var act = actBtn.getAttribute('data-w08-act');
        if (act === 'start-challenge') {
          var pool = [10, 45, 64, 128, 168, 172, 192, 224, 240, 254, 130, 99, 200];
          state.challengeTarget = pool[Math.floor(Math.random() * pool.length)];
          state.bits = [0, 0, 0, 0, 0, 0, 0, 0];
          renderSwitches();
        } else if (act === 'apply-show') {
          var vShow = clampOctet(customBinEl.value);
          customBinEl.value = vShow;
          setPresetBin(vShow);
        } else if (act === 'apply-challenge') {
          var vChal = clampOctet(customBinEl.value);
          customBinEl.value = vChal;
          state.challengeTarget = vChal;
          state.bits = [0, 0, 0, 0, 0, 0, 0, 0];
          renderSwitches();
        } else if (act === 'random-ip') {
          var presets = [
            [192, 168, Math.floor(Math.random() * 50) + 1, Math.floor(Math.random() * 254) + 1],
            [172, 16 + Math.floor(Math.random() * 15), Math.floor(Math.random() * 50), Math.floor(Math.random() * 254) + 1],
            [10, Math.floor(Math.random() * 20), Math.floor(Math.random() * 50), Math.floor(Math.random() * 254) + 1],
            [203, 150, 25, Math.floor(Math.random() * 254) + 1]
          ];
          var pick = presets[Math.floor(Math.random() * presets.length)];
          setIP(pick[0], pick[1], pick[2], pick[3], state.currentPrefix);
        } else if (act === 'spin-student') {
          spinStudent();
        } else if (act === 'reset-called') {
          state.called = [];
          pickedNumEl.textContent = '?';
          calledListEl.textContent = 'ยังไม่ได้สุ่ม';
        } else if (act === 'stop-timer') {
          if (state.timerIv) { window.clearInterval(state.timerIv); state.timerIv = null; }
        }
      }
    }

    function onInput(e) {
      if (e.target.matches('[data-w08-oct]')) {
        updateSubnetLive();
      }
    }

    function onChange(e) {
      if (e.target === prefixSelectEl) {
        choosePrefix(parseInt(prefixSelectEl.value, 10));
      }
    }

    container.addEventListener('click', onClick);
    container.addEventListener('input', onInput);
    container.addEventListener('change', onChange);

    renderSwitches();
    choosePrefix(26);

    function unmount() {
      clearTimers();
      container.removeEventListener('click', onClick);
      container.removeEventListener('input', onInput);
      container.removeEventListener('change', onChange);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  window.NetLab.labs.w08 = { mount: mount };
})();
