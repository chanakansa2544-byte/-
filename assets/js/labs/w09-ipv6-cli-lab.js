/* ==========================================================================
   Week 9-10 Interactive Lab: IPv6 2-Rule Studio, Windows ncpa.cpl, CLI & Break-Fix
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
      globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
      sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
      terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
      wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'
    };
    var body = map[name] || '<circle cx="12" cy="12" r="9"/>';
    return '<svg class="' + escapeHtml(cls || 'nl-ico') + '" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  function injectStyles() {
    if (document.getElementById('netlab-style-w09')) return;
    var style = document.createElement('style');
    style.id = 'netlab-style-w09';
    style.textContent = [
      '.w09-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); }',
      '.w09-status-bar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }',
      '.w09-net-pill { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: var(--radius-pill); background: var(--surface); border: 1px solid var(--border); font-size: 0.88rem; font-weight: 700; color: var(--ink); }',
      '.w09-net-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--success); flex-shrink: 0; }',
      '.w09-net-pill.warn .w09-net-dot { background: var(--amber); }',
      '.w09-net-pill.bad .w09-net-dot { background: var(--danger); }',

      '.w09-tabs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }',
      '.w09-tab { text-align: left; padding: 12px 14px; border-radius: var(--radius-lg); background: var(--surface); border: 1px solid var(--border); color: var(--ink); cursor: pointer; display: flex; flex-direction: column; gap: 3px; min-height: 44px; min-width: 0; transition: border-color 200ms, background 200ms; }',
      '.w09-tab:hover { border-color: var(--primary); }',
      '.w09-tab.active { background: var(--primary-soft); border-color: var(--primary); box-shadow: 0 0 0 1px var(--primary) inset; }',
      '.w09-tab-code { font-size: 0.72rem; font-weight: 700; color: var(--primary-ink); display: inline-flex; align-items: center; gap: 5px; }',
      '.w09-tab-title { font-size: 0.94rem; font-weight: 700; }',
      '.w09-tab-sub { font-size: 0.78rem; color: var(--ink-muted); }',
      '.w09-panel { display: none; }',
      '.w09-panel.active { display: block; }',

      '.w09-grid-2 { display: grid; grid-template-columns: 1.05fr 1fr; gap: 16px; align-items: start; }',
      '.w09-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w09-card-head { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }',
      '.w09-card-title { margin: 0; font-size: 1.05rem; font-weight: 700; color: var(--ink); }',
      '.w09-badge { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: var(--radius-pill); font-size: 0.78rem; font-weight: 700; background: var(--accent-soft); color: var(--accent-ink); border: 1px solid var(--border); }',
      '.w09-badge.green { background: var(--success-soft); color: var(--success-ink); border-color: var(--success); }',
      '.w09-badge.red { background: var(--danger-soft); color: var(--danger-ink); border-color: var(--danger); }',
      '.w09-badge.amber { background: var(--amber-soft); color: var(--amber-ink); border-color: var(--amber); }',

      '.w09-btn { min-height: 44px; padding: 8px 14px; border-radius: var(--radius-md); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: transform 200ms var(--ease-out-expo), border-color 200ms; }',
      '.w09-btn:hover { border-color: var(--primary); transform: translateY(-1px); }',
      '.w09-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w09-btn.accent { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w09-btn.emerald { background: var(--success-soft); color: var(--success-ink); border-color: var(--success); }',
      '.w09-btn.rose { background: var(--danger-soft); color: var(--danger-ink); border-color: var(--danger); }',
      '.w09-btn.sm { min-height: 36px; padding: 5px 11px; font-size: 0.82rem; }',
      '.w09-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }',
      '.w09-mono-input { flex: 1; width: 100%; min-width: 0; min-height: 42px; font-family: var(--font-mono); font-size: 0.94rem; font-weight: 600; padding: 8px 12px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface-muted); color: var(--ink); }',
      '.w09-mono-input:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',

      /* IPv6 */
      '.w09-hextet-strip { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 6px; margin: 12px 0; }',
      '.w09-hextet { text-align: center; padding: 8px 4px; border-radius: var(--radius-md); background: var(--surface-muted); border: 1px solid var(--border); font-family: var(--font-mono); font-size: 0.88rem; font-weight: 700; min-width: 0; overflow-wrap: anywhere; }',
      '.w09-hextet .idx { display: block; font-family: var(--font-sans); font-size: 0.68rem; color: var(--ink-muted); margin-bottom: 2px; }',
      '.w09-hextet.zero-run { background: var(--accent-soft); border-color: var(--accent); color: var(--accent-ink); }',
      '.w09-hextet .lead-zero { color: var(--danger); text-decoration: line-through; opacity: 0.78; }',
      '.w09-step-box { padding: 12px 14px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); margin-top: 10px; }',
      '.w09-step-box.final { background: var(--success-soft); border-color: var(--success); }',
      '.w09-step-lbl { font-size: 0.82rem; font-weight: 700; color: var(--ink-muted); margin-bottom: 4px; }',
      '.w09-step-val { font-family: var(--font-mono); font-size: 1.05rem; font-weight: 700; word-break: break-all; color: var(--ink); }',

      /* Windows TCP/IPv4 Dialog (High-contrast crisp dialog in both themes) */
      '.w09-win-dlg { background: var(--surface); color: var(--ink); border-radius: var(--radius-lg); overflow: hidden; border: 1px solid var(--border-strong); }',
      '.w09-win-bar { background: var(--terminal-bg); color: var(--terminal-ink); padding: 10px 14px; font-size: 0.85rem; font-weight: 600; display: flex; justify-content: space-between; align-items: center; }',
      '.w09-win-body { padding: 14px; }',
      '.w09-win-group { border: 1px solid var(--border); border-radius: var(--radius-md); padding: 12px; background: var(--surface-muted); margin-bottom: 12px; }',
      '.w09-radio-row { display: flex; align-items: center; gap: 8px; font-size: 0.88rem; font-weight: 600; margin-bottom: 8px; cursor: pointer; }',
      '.w09-ip-field { display: grid; grid-template-columns: 155px 1fr; align-items: center; gap: 8px; margin: 7px 0; font-size: 0.88rem; }',
      '.w09-ip-field input { font-family: var(--font-mono); font-size: 0.92rem; font-weight: 700; padding: 7px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink); width: 100%; min-width: 0; min-height: 38px; }',
      '.w09-ip-field input:disabled { opacity: 0.55; cursor: not-allowed; }',
      '.w09-ip-field input.err { border-color: var(--danger); background: var(--danger-soft); }',
      '.w09-ip-field input.ok { border-color: var(--success); background: var(--success-soft); }',

      /* Terminal (always dark high-contrast terminal tokens) */
      '.w09-steps-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-bottom: 14px; }',
      '.w09-s4-item { padding: 10px 12px; border-radius: var(--radius-md); background: var(--surface); border: 1px solid var(--border); font-size: 0.82rem; min-width: 0; }',
      '.w09-s4-item.pass { border-color: var(--success); background: var(--success-soft); }',
      '.w09-s4-item.fail { border-color: var(--danger); background: var(--danger-soft); }',
      '.w09-terminal { background: var(--terminal-bg); color: var(--terminal-ink); border-radius: var(--radius-lg); border: 1px solid var(--terminal-border); overflow: hidden; display: flex; flex-direction: column; min-height: 400px; max-height: 500px; }',
      '.w09-term-bar { background: var(--terminal-surface); padding: 9px 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px; border-bottom: 1px solid var(--terminal-border); font-size: 0.82rem; color: var(--terminal-muted); flex-wrap: wrap; }',
      '.w09-term-out { flex: 1; padding: 14px; overflow-y: auto; font-family: var(--font-mono); font-size: 0.88rem; line-height: 1.55; white-space: pre-wrap; word-break: break-word; }',
      '.w09-term-in-row { display: flex; align-items: center; gap: 8px; padding: 10px 14px; background: var(--terminal-surface); border-top: 1px solid var(--terminal-border); font-family: var(--font-mono); font-size: 0.88rem; }',
      '.w09-term-prompt { color: var(--terminal-accent); font-weight: 700; white-space: nowrap; }',
      '.w09-term-input { flex: 1; min-width: 0; background: transparent; border: none; color: var(--terminal-ink); font-family: var(--font-mono); font-size: 0.9rem; outline: none; min-height: 34px; }',
      '.w09-c-ok { color: #34D399; }',
      '.w09-c-err { color: #FB7185; }',
      '.w09-c-warn { color: #FBBF24; }',
      '.w09-c-info { color: #38BDF8; }',
      '.w09-c-dim { color: #94A3B8; }',
      '.w09-txt-ok { color: var(--success-ink); font-weight: 700; }',
      '.w09-txt-err { color: var(--danger-ink); font-weight: 700; }',
      '.w09-txt-warn { color: var(--amber-ink); font-weight: 700; }',

      /* Missions */
      '.w09-mission-list { display: grid; gap: 10px; }',
      '.w09-mission-card { width: 100%; text-align: left; padding: 12px 14px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); color: var(--ink); cursor: pointer; font-family: var(--font-sans); }',
      '.w09-mission-card:hover { border-color: var(--primary); }',
      '.w09-mission-card.active { border-color: var(--amber); background: var(--amber-soft); }',
      '.w09-mission-card.solved { border-color: var(--success); background: var(--success-soft); }',

      '@media (max-width: 960px) { .w09-grid-2 { grid-template-columns: 1fr; } .w09-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); } }',
      '@media (max-width: 640px) { .w09-tabs { grid-template-columns: 1fr; } .w09-hextet-strip { grid-template-columns: repeat(4, minmax(0, 1fr)); } .w09-ip-field { grid-template-columns: 1fr; gap: 4px; } .w09-steps-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); } .w09-card { padding: 14px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function isValidIPv4(ip) {
    var parts = (ip || '').trim().split('.');
    if (parts.length !== 4) return false;
    return parts.every(function (p) { return /^\d+$/.test(p) && Number(p) >= 0 && Number(p) <= 255; });
  }

  function ipToInt(ip) {
    return ip.split('.').reduce(function (acc, oct) { return (acc << 8) + Number(oct); }, 0) >>> 0;
  }

  function sameSubnet(ip1, ip2, mask) {
    if (!isValidIPv4(ip1) || !isValidIPv4(ip2) || !isValidIPv4(mask)) return false;
    var m = ipToInt(mask);
    return (ipToInt(ip1) & m) === (ipToInt(ip2) & m);
  }

  function compressIPv6Detailed(raw) {
    var clean = String(raw || '').trim().toLowerCase();
    var parts = clean.split(':');
    if (parts.length !== 8 || parts.some(function (p) { return !/^[0-9a-f]{1,4}$/.test(p); })) {
      return { error: 'กรุณากรอก IPv6 แบบเต็มครบ 8 กลุ่ม คั่นด้วย : (กลุ่มละ 1–4 หลักฐานสิบหก 0-9, a-f)' };
    }
    var padded = parts.map(function (p) { return p.padStart(4, '0'); });
    var r1 = padded.map(function (p) { return p.replace(/^0+/, '') || '0'; });
    var bestStart = -1, bestLen = 0, curStart = -1, curLen = 0;
    for (var i = 0; i < 8; i++) {
      if (r1[i] === '0') {
        if (curStart === -1) curStart = i;
        curLen++;
        if (curLen > bestLen) { bestLen = curLen; bestStart = curStart; }
      } else {
        curStart = -1;
        curLen = 0;
      }
    }
    var r2 = r1.join(':');
    if (bestLen >= 2) {
      var left = r1.slice(0, bestStart).join(':');
      var right = r1.slice(bestStart + bestLen).join(':');
      r2 = left + '::' + right;
    }
    return {
      padded: padded,
      r1: r1,
      r1Str: r1.join(':'),
      r2: r2,
      bestStart: bestLen >= 2 ? bestStart : -1,
      bestLen: bestLen >= 2 ? bestLen : 0
    };
  }

  var IPV6_QUIZZES = [
    { full: '2001:0db8:0000:0000:0000:0000:0000:0001', ans: '2001:db8::1' },
    { full: 'fe80:0000:0000:0000:0000:0000:0000:0010', ans: 'fe80::10' },
    { full: '2001:0db8:00a0:0000:0000:0000:0001:0100', ans: '2001:db8:a0::1:100' },
    { full: '2001:0000:0000:0005:0000:0000:0000:000a', ans: '2001:0:0:5::a' }
  ];

  var MISSIONS = [
    {
      id: 0, host: 'PC-LAB-04',
      title: 'ภารกิจที่ 1: PC-LAB-04 (เคสจากสไลด์ 11–12)',
      desc: 'เครื่อง PC-LAB-04 อยู่ในวง 192.168.10.0/24 (Gateway จริงคือ 192.168.10.1) แต่เปิดเว็บและออกอินเทอร์เน็ตไม่ได้ พบจุดผิด 2 จุดใน TCP/IPv4 — ใช้ CLI ตรวจสอบแล้วแก้ให้กลับมาออนไลน์',
      preset: { dhcp: false, dnsAuto: false, ip: '192.168.10.45', mask: '255.255.0.0', gw: '192.168.100.1', dns1: '8.8.8.8', dns2: '1.1.1.1', dhcpServerUp: true }
    },
    {
      id: 1, host: 'PC-LAB-09',
      title: 'ภารกิจที่ 2: ปิง 8.8.8.8 ผ่าน แต่เปิดเว็บ google.com ไม่ได้',
      desc: 'นักศึกษาเครื่อง PC-LAB-09 แจ้งว่าปิง 8.8.8.8 ได้ปกติ แต่เข้าเว็บไซต์ทุกเว็บขึ้น Could not find host จงตรวจและแก้ไขค่าที่ผิดให้ถูกต้อง',
      preset: { dhcp: false, dnsAuto: false, ip: '192.168.10.39', mask: '255.255.255.0', gw: '192.168.10.1', dns1: '8.8.4.99', dns2: '', dhcpServerUp: true }
    },
    {
      id: 2, host: 'PC-LAB-12',
      title: 'ภารกิจที่ 3: เครื่องได้ไอพี 169.254.x.x (APIPA)',
      desc: 'เครื่อง PC-LAB-12 เปิดรับ DHCP อัตโนมัติ แต่บริการ DHCP Server กำลังปิดซ่อม ทำให้เครื่องจ่าย APIPA เอง จงเปลี่ยนเป็น Static IP ในวง 192.168.10.0/24',
      preset: { dhcp: true, dnsAuto: true, ip: '169.254.48.112', mask: '255.255.0.0', gw: '', dns1: '', dns2: '', dhcpServerUp: false }
    },
    {
      id: 3, host: 'PC-LAB-18',
      title: 'ภารกิจที่ 4: ลืมกรอก Default Gateway',
      desc: 'เครื่อง PC-LAB-18 ส่งไฟล์หาเพื่อนในวง 192.168.10.x ได้ปกติ แต่ออกอินเทอร์เน็ตแล้วขึ้น Destination host unreachable จงตรวจสอบและแก้ไข',
      preset: { dhcp: false, dnsAuto: false, ip: '192.168.10.58', mask: '255.255.255.0', gw: '', dns1: '1.1.1.1', dns2: '8.8.8.8', dhcpServerUp: true }
    }
  ];

  function mount(container, ctx) {
    injectStyles();

    var lab = {
      host: 'PC-LAB-01',
      trueGw: '192.168.10.1',
      trueMask: '255.255.255.0',
      dhcp: false,
      dnsAuto: false,
      ip: '192.168.10.25',
      mask: '255.255.255.0',
      gw: '192.168.10.1',
      dns1: '8.8.8.8',
      dns2: '1.1.1.1',
      dhcpServerUp: true,
      activeMission: 0,
      solvedMissions: {},
      quizPassed: [false, false, false, false]
    };

    container.innerHTML = [
      '<div class="w09-lab" data-testid="w09-lab-root">',
      '  <div class="w09-status-bar">',
      '    <span style="font-size:0.9rem;color:var(--ink-muted);">หัวข้อ 3.2.5–3.2.6 • ห้องแล็บจำลอง IPv6, Windows ncpa.cpl และ CLI</span>',
      '    <span class="w09-net-pill" data-testid="w09-net-pill"><span class="w09-net-dot"></span><span data-w09-net-text></span></span>',
      '  </div>',
      '  <div class="w09-tabs" role="tablist" aria-label="กิจกรรมสัปดาห์ที่ 9-10">',
      '    <button type="button" class="w09-tab active" role="tab" aria-selected="true" data-w09-tab="ipv6" data-testid="w09-tab-ipv6">',
      '      <span class="w09-tab-code">' + icon('globe') + '<span>3.2.5 • โมดูล 1</span></span>',
      '      <span class="w09-tab-title">IPv6 2-Rule Studio</span>',
      '      <span class="w09-tab-sub">ฝึกย่อรูป 128 บิต + โจทย์ทดสอบ</span>',
      '    </button>',
      '    <button type="button" class="w09-tab" role="tab" aria-selected="false" data-w09-tab="tcpip" data-testid="w09-tab-tcpip">',
      '      <span class="w09-tab-code">' + icon('sliders') + '<span>3.2.5 • โมดูล 2</span></span>',
      '      <span class="w09-tab-title">ตั้งค่า TCP/IPv4 (ncpa.cpl)</span>',
      '      <span class="w09-tab-sub">Static vs DHCP + ตรวจค่า 4 พารามิเตอร์</span>',
      '    </button>',
      '    <button type="button" class="w09-tab" role="tab" aria-selected="false" data-w09-tab="cli" data-testid="w09-tab-cli">',
      '      <span class="w09-tab-code">' + icon('terminal') + '<span>3.2.6 • โมดูล 3</span></span>',
      '      <span class="w09-tab-title">CLI Terminal + แนวทาง 4 ขั้น</span>',
      '      <span class="w09-tab-sub">ipconfig, ping, tracert ตามค่าเครื่องจริง</span>',
      '    </button>',
      '    <button type="button" class="w09-tab" role="tab" aria-selected="false" data-w09-tab="breakfix" data-testid="w09-tab-breakfix">',
      '      <span class="w09-tab-code">' + icon('wrench') + '<span>3.2.6 • โมดูล 4</span></span>',
      '      <span class="w09-tab-title">ภารกิจกู้เน็ต Break-Fix</span>',
      '      <span class="w09-tab-sub">เคส PC-LAB-04 + 3 เคสหน้างาน</span>',
      '    </button>',
      '  </div>',

      '  <section class="w09-panel active" role="tabpanel" data-w09-panel="ipv6">',
      '    <div class="w09-grid-2">',
      '      <div class="w09-card">',
      '        <div class="w09-card-head"><h3 class="w09-card-title">เครื่องย่อรูป IPv6 128 บิต (2 กฎมาตรฐาน)</h3><span class="w09-badge">3.2.5</span></div>',
      '        <p style="font-size:0.88rem;color:var(--ink-muted);margin:0 0 10px;">พิมพ์หมายเลข IPv6 แบบเต็ม 8 กลุ่ม หรือเลือกตัวอย่างด้านล่าง เพื่อดูการตัดเลข 0 นำหน้าและการยุบ <code>::</code> ทีละขั้น</p>',
      '        <div class="w09-row" style="margin-bottom:10px;">',
      '          <input type="text" class="w09-mono-input" aria-label="IPv6 แบบเต็ม" data-testid="w09-ipv6-input" value="2001:0db8:0000:0000:0000:0000:0000:0001">',
      '          <button type="button" class="w09-btn primary" data-testid="w09-ipv6-compress-btn">ย่อรูปทันที</button>',
      '        </div>',
      '        <div class="w09-row">',
      '          <button type="button" class="w09-btn sm" data-w09-v6preset="2001:0db8:0000:0000:0000:0000:0000:0001">ตัวอย่างสไลด์ (2001:0db8...)</button>',
      '          <button type="button" class="w09-btn sm" data-w09-v6preset="fe80:0000:0000:0000:020c:29ff:fe1a:0005">Link-Local (fe80::)</button>',
      '          <button type="button" class="w09-btn sm" data-w09-v6preset="2001:0000:0000:00a0:0000:0000:0000:0010">มีศูนย์ 2 ช่วง</button>',
      '          <button type="button" class="w09-btn sm" data-w09-v6preset="0000:0000:0000:0000:0000:0000:0000:0001">Loopback (::1)</button>',
      '        </div>',
      '        <div data-w09-v6err style="color:var(--danger-ink);font-size:0.86rem;margin-top:8px;display:none;"></div>',
      '        <div class="w09-hextet-strip" data-w09-hextets></div>',
      '        <div class="w09-step-box"><div class="w09-step-lbl">กฎข้อที่ 1 — ตัดเลข 0 นำหน้าทุกกลุ่ม (ถ้า 0000 เหลือ 0 ตัวเดียว)</div><div class="w09-step-val" data-w09-r1></div></div>',
      '        <div class="w09-step-box"><div class="w09-step-lbl">กฎข้อที่ 2 — ยุบกลุ่ม 0 ติดกันยาวที่สุดเป็น :: ได้เพียง 1 ครั้ง</div><div class="w09-step-val" data-w09-r2></div></div>',
      '        <div class="w09-step-box final"><div class="w09-step-lbl" data-w09-v6stats></div><div class="w09-step-val" data-testid="w09-ipv6-final"></div></div>',
      '      </div>',
      '      <div class="w09-card">',
      '        <div class="w09-card-head"><h3 class="w09-card-title">สนามทดสอบย่อรูป IPv6</h3><span class="w09-badge green" data-w09-v6score>คะแนน 0 / 4</span></div>',
      '        <p style="font-size:0.88rem;color:var(--ink-muted);margin:0 0 12px;">พิมพ์รูปย่อที่สั้นที่สุดตามกฎทั้ง 2 ข้อ แล้วกดตรวจคำตอบ</p>',
      '        <div data-w09-v6quiz></div>',
      '      </div>',
      '    </div>',
      '  </section>',

      '  <section class="w09-panel" role="tabpanel" data-w09-panel="tcpip">',
      '    <div class="w09-grid-2">',
      '      <div class="w09-card">',
      '        <div class="w09-card-head"><h3 class="w09-card-title">หน้าต่าง Windows TCP/IPv4 Properties</h3><span class="w09-badge">ncpa.cpl</span></div>',
      '        <div class="w09-row" style="margin-bottom:12px;">',
      '          <button type="button" class="w09-btn sm emerald" data-w09-nicpreset="ok">ค่าห้องแล็บปกติ (.10.25)</button>',
      '          <button type="button" class="w09-btn sm rose" data-w09-nicpreset="pclab04">โหลดเคสพัง PC-LAB-04</button>',
      '          <button type="button" class="w09-btn sm" data-w09-nicpreset="nodns">เคส DNS พัง</button>',
      '          <button type="button" class="w09-btn sm" data-w09-nicpreset="apipa">เคส DHCP ล่ม (APIPA)</button>',
      '        </div>',
      '        <div class="w09-win-dlg">',
      '          <div class="w09-win-bar"><span>Internet Protocol Version 4 (TCP/IPv4) — <strong data-w09-pcname>PC-LAB-01</strong></span><span>ncpa.cpl</span></div>',
      '          <div class="w09-win-body">',
      '            <div class="w09-win-group">',
      '              <label class="w09-radio-row"><input type="radio" name="w09IpMode" value="dhcp"> Obtain an IP address automatically (Dynamic DHCP)</label>',
      '              <label class="w09-radio-row"><input type="radio" name="w09IpMode" value="static" checked> Use the following IP address (Static IP):</label>',
      '              <div class="w09-ip-field"><label for="w09InIp">IP address:</label><input id="w09InIp" data-testid="w09-in-ip" value="192.168.10.25"></div>',
      '              <div class="w09-ip-field"><label for="w09InMask">Subnet mask:</label><input id="w09InMask" data-testid="w09-in-mask" value="255.255.255.0"></div>',
      '              <div class="w09-ip-field"><label for="w09InGw">Default gateway:</label><input id="w09InGw" data-testid="w09-in-gw" value="192.168.10.1"></div>',
      '            </div>',
      '            <div class="w09-win-group">',
      '              <label class="w09-radio-row"><input type="radio" name="w09DnsMode" value="auto"> Obtain DNS server address automatically</label>',
      '              <label class="w09-radio-row"><input type="radio" name="w09DnsMode" value="manual" checked> Use the following DNS server addresses:</label>',
      '              <div class="w09-ip-field"><label for="w09InDns1">Preferred DNS server:</label><input id="w09InDns1" data-testid="w09-in-dns1" value="8.8.8.8"></div>',
      '              <div class="w09-ip-field"><label for="w09InDns2">Alternate DNS server:</label><input id="w09InDns2" data-testid="w09-in-dns2" value="1.1.1.1"></div>',
      '            </div>',
      '            <div style="display:flex;justify-content:flex-end;">',
      '              <button type="button" class="w09-btn primary" data-testid="w09-save-nic">บันทึกค่าลงการ์ดแลน (OK)</button>',
      '            </div>',
      '          </div>',
      '        </div>',
      '      </div>',
      '      <div class="w09-card">',
      '        <div class="w09-card-head"><h3 class="w09-card-title">ผลการวิเคราะห์พารามิเตอร์ 4 ประการ</h3><span class="w09-badge">วงแล็บ: 192.168.10.0/24</span></div>',
      '        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">',
      '          <div><label for="w09TrueGw" style="font-size:0.78rem;color:var(--ink-muted);display:block;margin-bottom:3px;">Gateway จริงของห้อง</label><input id="w09TrueGw" class="w09-mono-input" value="192.168.10.1"></div>',
      '          <div><label for="w09TrueMask" style="font-size:0.78rem;color:var(--ink-muted);display:block;margin-bottom:3px;">Mask จริงของห้อง</label><input id="w09TrueMask" class="w09-mono-input" value="255.255.255.0"></div>',
      '        </div>',
      '        <div data-w09-nicdiag style="display:grid;gap:8px;"></div>',
      '        <div style="margin-top:12px;"><button type="button" class="w09-btn primary" data-w09-goto="cli">ไปทดสอบใน CLI Terminal</button></div>',
      '      </div>',
      '    </div>',
      '  </section>',

      '  <section class="w09-panel" role="tabpanel" data-w09-panel="cli">',
      '    <div class="w09-steps-4">',
      '      <div class="w09-s4-item" data-w09-s4="1"><div style="font-weight:700;color:var(--primary-ink);">ขั้นที่ 1 • เช็ก IP ตัวเอง</div><div style="font-family:var(--font-mono);font-weight:700;">ipconfig /all</div><div data-w09-s4-st="1" style="color:var(--ink-muted);">ยังไม่ทดสอบ</div></div>',
      '      <div class="w09-s4-item" data-w09-s4="2"><div style="font-weight:700;color:var(--primary-ink);">ขั้นที่ 2 • ทดสอบการ์ดแลน</div><div style="font-family:var(--font-mono);font-weight:700;">ping 127.0.0.1</div><div data-w09-s4-st="2" style="color:var(--ink-muted);">ยังไม่ทดสอบ</div></div>',
      '      <div class="w09-s4-item" data-w09-s4="3"><div style="font-weight:700;color:var(--primary-ink);">ขั้นที่ 3 • ทดสอบถึงเราเตอร์</div><div style="font-family:var(--font-mono);font-weight:700;" data-w09-s4-3cmd>ping 192.168.10.1</div><div data-w09-s4-st="3" style="color:var(--ink-muted);">ยังไม่ทดสอบ</div></div>',
      '      <div class="w09-s4-item" data-w09-s4="4"><div style="font-weight:700;color:var(--primary-ink);">ขั้นที่ 4 • ทดสอบเน็ต/DNS</div><div style="font-family:var(--font-mono);font-weight:700;">ping 8.8.8.8 / google.com</div><div data-w09-s4-st="4" style="color:var(--ink-muted);">ยังไม่ทดสอบ</div></div>',
      '    </div>',
      '    <div class="w09-card">',
      '      <div class="w09-row" style="margin-bottom:10px;">',
      '        <span style="font-size:0.84rem;color:var(--ink-muted);font-weight:700;">ปุ่มลัดคำสั่ง:</span>',
      '        <button type="button" class="w09-btn sm" data-w09-cmd="ipconfig">ipconfig</button>',
      '        <button type="button" class="w09-btn sm" data-w09-cmd="ipconfig /all">ipconfig /all</button>',
      '        <button type="button" class="w09-btn sm" data-w09-cmd="ping 127.0.0.1">ping 127.0.0.1</button>',
      '        <button type="button" class="w09-btn sm" data-w09-cmd="__GW__">ping Gateway</button>',
      '        <button type="button" class="w09-btn sm" data-w09-cmd="ping 8.8.8.8">ping 8.8.8.8</button>',
      '        <button type="button" class="w09-btn sm" data-w09-cmd="ping google.com">ping google.com</button>',
      '        <button type="button" class="w09-btn sm" data-w09-cmd="tracert -d 8.8.8.8">tracert -d 8.8.8.8</button>',
      '        <button type="button" class="w09-btn sm" data-w09-cmd="ipconfig /release">/release</button>',
      '        <button type="button" class="w09-btn sm" data-w09-cmd="ipconfig /renew">/renew</button>',
      '        <button type="button" class="w09-btn sm" data-w09-cmd="cls">cls</button>',
      '      </div>',
      '      <div class="w09-terminal">',
      '        <div class="w09-term-bar"><span>Command Prompt — Windows Network Diagnostics</span><span data-w09-term-host>PC-LAB-01</span></div>',
      '        <div class="w09-term-out" data-testid="w09-term-out"></div>',
      '        <div class="w09-term-in-row">',
      '          <span class="w09-term-prompt">C:\\Users\\Student&gt;</span>',
      '          <input type="text" class="w09-term-input" data-testid="w09-term-input" aria-label="CLI Command Input" placeholder="พิมพ์คำสั่ง เช่น ipconfig /all, ping 8.8.8.8 แล้วกด Enter">',
      '          <button type="button" class="w09-btn primary sm" data-testid="w09-term-run">Run</button>',
      '        </div>',
      '      </div>',
      '    </div>',
      '  </section>',

      '  <section class="w09-panel" role="tabpanel" data-w09-panel="breakfix">',
      '    <div class="w09-grid-2">',
      '      <div class="w09-card">',
      '        <div class="w09-card-head"><h3 class="w09-card-title">เลือกภารกิจกู้เน็ต (Break-Fix Lab Check)</h3><span class="w09-badge amber">4 ภารกิจ</span></div>',
      '        <div class="w09-mission-list" data-w09-mission-list></div>',
      '      </div>',
      '      <div class="w09-card">',
      '        <div class="w09-card-head"><h3 class="w09-card-title" data-w09-mtitle></h3><span class="w09-badge red" data-w09-mbadge>กำลังรอการแก้ไข</span></div>',
      '        <p data-w09-mdesc style="font-size:0.92rem;margin:0 0 12px;"></p>',
      '        <div class="w09-step-box" style="margin-bottom:12px;">',
      '          <div class="w09-step-lbl">ขั้นตอนการทำงานของช่างเครือข่าย</div>',
      '          <div style="font-size:0.88rem;line-height:1.6;">',
      '            1) กด <strong>โหลดเคสนี้เข้าเครื่อง</strong><br>',
      '            2) ไปแท็บ <strong>CLI Terminal</strong> รัน <code>ipconfig /all</code> และ <code>ping</code> 4 ขั้นตอน เพื่อหาหลักฐาน<br>',
      '            3) ไปแท็บ <strong>ตั้งค่า TCP/IPv4</strong> แก้พารามิเตอร์ที่ผิดให้ตรงวง <code>192.168.10.0/24</code> แล้วบันทึก<br>',
      '            4) กลับมาตรวจผลการกู้เน็ต',
      '          </div>',
      '        </div>',
      '        <div class="w09-row">',
      '          <button type="button" class="w09-btn primary" data-testid="w09-load-mission">โหลดเคสนี้เข้าเครื่อง</button>',
      '          <button type="button" class="w09-btn" data-w09-goto="cli">เปิด CLI Terminal</button>',
      '          <button type="button" class="w09-btn" data-w09-goto="tcpip">เปิดหน้าต่าง TCP/IPv4</button>',
      '          <button type="button" class="w09-btn emerald" data-testid="w09-verify-mission">ตรวจผลการกู้เน็ต</button>',
      '        </div>',
      '        <div data-w09-mresult style="margin-top:12px;font-size:0.92rem;"></div>',
      '      </div>',
      '    </div>',
      '  </section>',
      '</div>'
    ].join('\n');

    var netPillEl = container.querySelector('[data-testid="w09-net-pill"]');
    var netTextEl = container.querySelector('[data-w09-net-text]');
    var ipv6InputEl = container.querySelector('[data-testid="w09-ipv6-input"]');
    var v6ErrEl = container.querySelector('[data-w09-v6err]');
    var hextetsEl = container.querySelector('[data-w09-hextets]');
    var r1El = container.querySelector('[data-w09-r1]');
    var r2El = container.querySelector('[data-w09-r2]');
    var v6StatsEl = container.querySelector('[data-w09-v6stats]');
    var v6FinalEl = container.querySelector('[data-testid="w09-ipv6-final"]');
    var v6ScoreEl = container.querySelector('[data-w09-v6score]');
    var v6QuizEl = container.querySelector('[data-w09-v6quiz]');

    var pcNameEl = container.querySelector('[data-w09-pcname]');
    var termHostEl = container.querySelector('[data-w09-term-host]');
    var inIpEl = container.querySelector('#w09InIp');
    var inMaskEl = container.querySelector('#w09InMask');
    var inGwEl = container.querySelector('#w09InGw');
    var inDns1El = container.querySelector('#w09InDns1');
    var inDns2El = container.querySelector('#w09InDns2');
    var trueGwEl = container.querySelector('#w09TrueGw');
    var trueMaskEl = container.querySelector('#w09TrueMask');
    var nicDiagEl = container.querySelector('[data-w09-nicdiag]');

    var s4_3CmdEl = container.querySelector('[data-w09-s4-3cmd]');
    var termOutEl = container.querySelector('[data-testid="w09-term-out"]');
    var termInputEl = container.querySelector('[data-testid="w09-term-input"]');

    var missionListEl = container.querySelector('[data-w09-mission-list]');
    var mTitleEl = container.querySelector('[data-w09-mtitle]');
    var mDescEl = container.querySelector('[data-w09-mdesc]');
    var mBadgeEl = container.querySelector('[data-w09-mbadge]');
    var mResultEl = container.querySelector('[data-w09-mresult]');

    function switchTab(name) {
      container.querySelectorAll('[data-w09-tab]').forEach(function (b) {
        var active = b.getAttribute('data-w09-tab') === name;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      container.querySelectorAll('[data-w09-panel]').forEach(function (p) {
        p.classList.toggle('active', p.getAttribute('data-w09-panel') === name);
      });
    }

    function analyzeIPv6() {
      var res = compressIPv6Detailed(ipv6InputEl.value);
      if (res.error) {
        v6ErrEl.style.display = 'block';
        v6ErrEl.textContent = res.error;
        return;
      }
      v6ErrEl.style.display = 'none';
      hextetsEl.innerHTML = res.padded.map(function (h, i) {
        var inRun = res.bestLen >= 2 && i >= res.bestStart && i < res.bestStart + res.bestLen;
        var stripped = res.r1[i];
        var leadCount = h.length - stripped.length;
        var leadPart = h.slice(0, leadCount);
        var keepPart = h.slice(leadCount);
        return '<div class="w09-hextet' + (inRun ? ' zero-run' : '') + '"><span class="idx">กลุ่ม ' + (i + 1) + '</span><span class="lead-zero">' + escapeHtml(leadPart) + '</span>' + escapeHtml(keepPart) + '</div>';
      }).join('');
      r1El.textContent = res.r1Str;
      r2El.textContent = res.r2;
      v6FinalEl.textContent = res.r2;
      var fullLen = res.padded.join(':').length;
      v6StatsEl.textContent = 'ผลลัพธ์สุดท้าย (ประหยัดจาก ' + fullLen + ' ตัวอักษร เหลือ ' + res.r2.length + ' ตัวอักษร)';
    }

    function renderIPv6Quizzes() {
      v6QuizEl.innerHTML = IPV6_QUIZZES.map(function (q, i) {
        return '<div class="w09-step-box" style="margin-top:0;margin-bottom:10px;">' +
          '<div class="w09-step-lbl">ข้อที่ ' + (i + 1) + ': จงย่อรูปหมายเลขต่อไปนี้ให้สั้นที่สุด</div>' +
          '<div style="font-family:var(--font-mono);font-size:0.86rem;margin-bottom:8px;word-break:break-all;">' + escapeHtml(q.full) + '</div>' +
          '<div class="w09-row">' +
            '<input type="text" class="w09-mono-input" data-w09-q6-input="' + i + '" placeholder="พิมพ์รูปย่อ เช่น 2001:db8::1">' +
            '<button type="button" class="w09-btn primary sm" data-w09-q6-btn="' + i + '">ตรวจ</button>' +
          '</div>' +
          '<div data-w09-q6-fb="' + i + '" style="font-size:0.84rem;margin-top:6px;"></div>' +
        '</div>';
      }).join('');
    }

    function checkIPv6Quiz(idx) {
      var inp = container.querySelector('[data-w09-q6-input="' + idx + '"]');
      var fb = container.querySelector('[data-w09-q6-fb="' + idx + '"]');
      var val = (inp.value || '').trim().toLowerCase();
      if (val === IPV6_QUIZZES[idx].ans) {
        lab.quizPassed[idx] = true;
        fb.innerHTML = '<span class="w09-txt-ok">ถูกต้องสมบูรณ์ (' + escapeHtml(IPV6_QUIZZES[idx].ans) + ')</span>';
      } else if (val.split('::').length > 2) {
        fb.innerHTML = '<span class="w09-txt-err">ผิดกฎข้อที่ 2: ห้ามใช้ :: เกิน 1 ครั้งในหมายเลขเดียวกัน</span>';
      } else {
        fb.innerHTML = '<span class="w09-txt-warn">ยังไม่สั้นที่สุดหรือตัดเลข 0 ผิดตำแหน่ง ลองตรวจกฎข้อ 1 และข้อ 2</span>';
      }
      var score = lab.quizPassed.filter(Boolean).length;
      v6ScoreEl.textContent = 'คะแนน ' + score + ' / ' + IPV6_QUIZZES.length;
    }

    function toggleIpMode() {
      var ipRadio = container.querySelector('input[name="w09IpMode"]:checked');
      var dnsRadio = container.querySelector('input[name="w09DnsMode"]:checked');
      var isDhcp = ipRadio && ipRadio.value === 'dhcp';
      var isDnsAuto = dnsRadio && dnsRadio.value === 'auto';
      [inIpEl, inMaskEl, inGwEl].forEach(function (el) { el.disabled = isDhcp; });
      [inDns1El, inDns2El].forEach(function (el) { el.disabled = isDnsAuto; });
    }

    function diagnoseNic() {
      var isIpValidFmt = isValidIPv4(lab.ip);
      var isMaskValidFmt = isValidIPv4(lab.trueMask);
      var isNetworkId = false;
      var isBroadcast = false;
      if (isIpValidFmt && isMaskValidFmt) {
        var ipInt = ipToInt(lab.ip);
        var maskInt = ipToInt(lab.trueMask);
        var netIdInt = (ipInt & maskInt) >>> 0;
        var bcastInt = (netIdInt | (~maskInt >>> 0)) >>> 0;
        if (bcastInt - netIdInt >= 2) {
          isNetworkId = (ipInt === netIdInt);
          isBroadcast = (ipInt === bcastInt);
        }
      }
      var validIp = isIpValidFmt && !lab.ip.startsWith('169.254.') && lab.ip !== lab.trueGw && !isNetworkId && !isBroadcast;
      var ipInLab = validIp && sameSubnet(lab.ip, lab.trueGw, lab.trueMask);
      var maskExact = lab.mask === lab.trueMask;
      var gwOk = isValidIPv4(lab.gw) && lab.gw === lab.trueGw && sameSubnet(lab.ip, lab.gw, lab.mask);
      var validPublicDns = ['8.8.8.8', '8.8.4.4', '1.1.1.1', '1.0.0.1', '9.9.9.9', lab.trueGw];
      var dnsOk = validPublicDns.indexOf(lab.dns1) !== -1 || validPublicDns.indexOf(lab.dns2) !== -1;
      var canPingGw = ipInLab && maskExact && sameSubnet(lab.ip, lab.trueGw, lab.mask);
      var canPingInet = canPingGw && gwOk;
      var canResolveDns = canPingInet && dnsOk;
      return {
        validIp: validIp,
        isNetworkId: isNetworkId,
        isBroadcast: isBroadcast,
        ipInLab: ipInLab,
        maskExact: maskExact,
        gwOk: gwOk,
        dnsOk: dnsOk,
        canPingGw: canPingGw,
        canPingInet: canPingInet,
        canResolveDns: canResolveDns
      };
    }

    function evaluateNetwork() {
      var d = diagnoseNic();
      netPillEl.className = 'w09-net-pill ' + (d.canResolveDns ? '' : d.canPingInet ? 'warn' : 'bad');
      if (d.canResolveDns) netTextEl.textContent = 'ออนไลน์สมบูรณ์ (' + lab.ip + ')';
      else if (d.canPingInet) netTextEl.textContent = 'ปิงเน็ตได้ แต่ DNS มีปัญหา (' + lab.ip + ')';
      else netTextEl.textContent = 'ออกอินเทอร์เน็ตไม่ได้ (' + (lab.ip || 'ไม่มี IP') + ')';

      function setCls(el, ok) {
        el.classList.remove('ok', 'err');
        el.classList.add(ok ? 'ok' : 'err');
      }
      setCls(inIpEl, d.ipInLab);
      setCls(inMaskEl, d.maskExact);
      setCls(inGwEl, d.gwOk);
      setCls(inDns1El, d.dnsOk);

      var ipDiagMsg = 'อยู่นอกวงแล็บหรือรูปแบบ IP ไม่ถูกต้อง';
      if (lab.ip.startsWith('169.254.')) {
        ipDiagMsg = 'ได้ค่า APIPA (DHCP แจกไม่สำเร็จ)';
      } else if (d.isNetworkId) {
        ipDiagMsg = 'เป็น Network ID (ชื่อวงเครือข่าย) — ตามหลัก Subnetting สัปดาห์ที่ 8 ห้ามตั้งให้เครื่องลูกข่าย (ใช้ได้เฉพาะ Usable Host ช่วง .1–.254)';
      } else if (d.isBroadcast) {
        ipDiagMsg = 'เป็น Broadcast Address (ท้ายวงเครือข่าย) — ตามหลัก Subnetting สัปดาห์ที่ 8 ห้ามตั้งให้เครื่องลูกข่าย (ใช้ได้เฉพาะ Usable Host ช่วง .1–.254)';
      } else if (lab.ip === lab.trueGw) {
        ipDiagMsg = 'IP ชนกับ Default Gateway (' + lab.trueGw + ') — ต้องเลือกเลข Usable Host อื่นในวง';
      } else if (d.ipInLab) {
        ipDiagMsg = 'อยู่ในวงแล็บถูกต้องและไม่ชน Gateway / Network ID / Broadcast';
      }

      var items = [
        { name: '1. IP Address', val: lab.ip || '(ว่าง)', ok: d.ipInLab, msg: ipDiagMsg },
        { name: '2. Subnet Mask', val: lab.mask || '(ว่าง)', ok: d.maskExact,
          msg: d.maskExact ? ('ตรงกับขอบเขตวงแล็บ (' + lab.trueMask + ')') : ('ไม่ตรงกับวงแล็บจริง (ควรเป็น ' + lab.trueMask + ')') },
        { name: '3. Default Gateway', val: lab.gw || '(ว่าง)', ok: d.gwOk,
          msg: d.gwOk ? 'ชี้ไปยัง Router ประจำวงถูกต้อง' : ('ไม่ตรงกับ Gateway จริง (' + lab.trueGw + ') หรืออยู่คนละวง') },
        { name: '4. DNS Server', val: [lab.dns1, lab.dns2].filter(Boolean).join(' / ') || '(ว่าง)', ok: d.dnsOk,
          msg: d.dnsOk ? 'แปลงชื่อโดเมนเป็น IP ได้ (เช่น 8.8.8.8 / 1.1.1.1)' : 'DNS ไม่ถูกต้อง — ปิง IP ได้แต่เปิดเว็บชื่อโดเมนไม่ได้' }
      ];

      nicDiagEl.innerHTML = items.map(function (it) {
        return '<div class="w09-step-box" style="margin-top:0;border-color:' + (it.ok ? 'var(--success)' : 'var(--danger)') + ';">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<strong>' + escapeHtml(it.name) + ': <code>' + escapeHtml(it.val) + '</code></strong>' +
            '<span class="w09-badge ' + (it.ok ? 'green' : 'red') + '">' + (it.ok ? 'ผ่าน' : 'ผิดพลาด') + '</span>' +
          '</div>' +
          '<div style="font-size:0.84rem;color:var(--ink-muted);margin-top:3px;">' + escapeHtml(it.msg) + '</div>' +
        '</div>';
      }).join('');
    }

    function syncUiFromLab() {
      pcNameEl.textContent = lab.host;
      termHostEl.textContent = lab.host;
      var ipRadio = container.querySelector('input[name="w09IpMode"][value="' + (lab.dhcp ? 'dhcp' : 'static') + '"]');
      var dnsRadio = container.querySelector('input[name="w09DnsMode"][value="' + (lab.dnsAuto ? 'auto' : 'manual') + '"]');
      if (ipRadio) ipRadio.checked = true;
      if (dnsRadio) dnsRadio.checked = true;
      inIpEl.value = lab.ip;
      inMaskEl.value = lab.mask;
      inGwEl.value = lab.gw;
      inDns1El.value = lab.dns1;
      inDns2El.value = lab.dns2;
      toggleIpMode();
      evaluateNetwork();
    }

    function applyNicPreset(name) {
      if (name === 'ok') {
        Object.assign(lab, { host: 'PC-LAB-01', dhcp: false, dnsAuto: false, ip: '192.168.10.25', mask: '255.255.255.0', gw: lab.trueGw, dns1: '8.8.8.8', dns2: '1.1.1.1', dhcpServerUp: true });
      } else if (name === 'pclab04') {
        Object.assign(lab, { host: 'PC-LAB-04', dhcp: false, dnsAuto: false, ip: '192.168.10.45', mask: '255.255.0.0', gw: '192.168.100.1', dns1: '8.8.8.8', dns2: '1.1.1.1', dhcpServerUp: true });
      } else if (name === 'nodns') {
        Object.assign(lab, { host: 'PC-LAB-09', dhcp: false, dnsAuto: false, ip: '192.168.10.39', mask: '255.255.255.0', gw: lab.trueGw, dns1: '8.8.4.99', dns2: '', dhcpServerUp: true });
      } else if (name === 'apipa') {
        Object.assign(lab, { host: 'PC-LAB-12', dhcp: true, dnsAuto: true, ip: '169.254.48.112', mask: '255.255.0.0', gw: '', dns1: '', dns2: '', dhcpServerUp: false });
      }
      syncUiFromLab();
    }

    function saveNicConfig() {
      lab.trueGw = trueGwEl.value.trim() || '192.168.10.1';
      lab.trueMask = trueMaskEl.value.trim() || '255.255.255.0';
      s4_3CmdEl.textContent = 'ping ' + lab.trueGw;
      var ipRadio = container.querySelector('input[name="w09IpMode"]:checked');
      var dnsRadio = container.querySelector('input[name="w09DnsMode"]:checked');
      lab.dhcp = ipRadio ? ipRadio.value === 'dhcp' : false;
      lab.dnsAuto = dnsRadio ? dnsRadio.value === 'auto' : false;
      if (lab.dhcp) {
        if (lab.dhcpServerUp) {
          var prefix = lab.trueGw.split('.').slice(0, 3).join('.');
          lab.ip = prefix + '.105';
          lab.mask = lab.trueMask;
          lab.gw = lab.trueGw;
        } else {
          lab.ip = '169.254.48.112';
          lab.mask = '255.255.0.0';
          lab.gw = '';
        }
      } else {
        lab.ip = inIpEl.value.trim();
        lab.mask = inMaskEl.value.trim();
        lab.gw = inGwEl.value.trim();
      }
      if (lab.dnsAuto) {
        lab.dns1 = lab.dhcpServerUp ? '8.8.8.8' : '';
        lab.dns2 = lab.dhcpServerUp ? '1.1.1.1' : '';
      } else {
        lab.dns1 = inDns1El.value.trim();
        lab.dns2 = inDns2El.value.trim();
      }
      syncUiFromLab();
    }

    function tPrint(html) {
      termOutEl.innerHTML += html + '\n';
      termOutEl.scrollTop = termOutEl.scrollHeight;
    }

    function markStep(num, state, msg) {
      var el = container.querySelector('[data-w09-s4="' + num + '"]');
      var st = container.querySelector('[data-w09-s4-st="' + num + '"]');
      if (!el || !st) return;
      el.classList.remove('pass', 'fail');
      el.classList.add(state);
      st.textContent = msg;
      st.style.color = state === 'pass' ? 'var(--success-ink)' : 'var(--danger-ink)';
    }

    function runCmd(raw) {
      var cmd = (raw || '').trim();
      if (!cmd) return;
      tPrint('<span class="w09-c-info">C:\\Users\\Student&gt;</span> ' + escapeHtml(cmd));
      var low = cmd.toLowerCase().replace(/\s+/g, ' ');
      var d = diagnoseNic();

      if (low === 'cls' || low === 'clear') {
        termOutEl.innerHTML = '';
        return;
      }
      if (low === 'help') {
        tPrint('<span class="w09-c-dim">คำสั่งที่รองรับในห้องแล็บสัปดาห์ที่ 9–10:\n  ipconfig / ipconfig /all / ipconfig /release / ipconfig /renew / ipconfig /flushdns\n  ping 127.0.0.1 | ping ' + escapeHtml(lab.trueGw) + ' | ping 8.8.8.8 | ping google.com\n  tracert -d 8.8.8.8 | tracert google.com | cls</span>');
        return;
      }
      if (low === 'ipconfig' || low === 'ipconfig /all') {
        var all = low.indexOf('/all') !== -1;
        var dnsText = [lab.dns1, lab.dns2].filter(Boolean).join(', ') || '(none)';
        tPrint(
          'Windows IP Configuration\n' +
          (all ? ('   Host Name . . . . . . . . . . . . : ' + escapeHtml(lab.host) + '\n') : '') +
          'Ethernet adapter Ethernet0:\n' +
          '   Connection-specific DNS Suffix  . : lannapoly.local' +
          (all ? ('\n   Description . . . . . . . . . . . : Intel(R) Gigabit Network Connection\n   Physical Address. . . . . . . . . : 00-1A-2B-3C-4D-5E\n   DHCP Enabled. . . . . . . . . . . : ' + (lab.dhcp ? 'Yes' : 'No')) : '') +
          '\n   Link-local IPv6 Address . . . . . : fe80::20c:29ff:fe1a:45%12\n' +
          '   IPv4 Address. . . . . . . . . . . : <span class="' + (d.ipInLab ? 'w09-c-ok' : 'w09-c-err') + '">' + escapeHtml(lab.ip || '(none)') + '</span>\n' +
          '   Subnet Mask . . . . . . . . . . . : <span class="' + (d.maskExact ? 'w09-c-ok' : 'w09-c-err') + '">' + escapeHtml(lab.mask || '(none)') + '</span>\n' +
          '   Default Gateway . . . . . . . . . : <span class="' + (d.gwOk ? 'w09-c-ok' : 'w09-c-err') + '">' + escapeHtml(lab.gw || '(none)') + '</span>' +
          (all ? ('\n   DNS Servers . . . . . . . . . . . : <span class="' + (d.dnsOk ? 'w09-c-ok' : 'w09-c-err') + '">' + escapeHtml(dnsText) + '</span>') : '')
        );
        markStep(1, (d.ipInLab && d.maskExact && d.gwOk) ? 'pass' : 'fail', (d.ipInLab && d.maskExact && d.gwOk) ? 'ค่า IP/Mask/GW ปกติ' : 'พบค่าผิดปกติ!');
        return;
      }
      if (low === 'ipconfig /release') {
        if (!lab.dhcp) {
          tPrint('<span class="w09-c-warn">การ์ดแลนไม่ได้ตั้งเป็น DHCP (Static IP ไม่ต้อง release)</span>');
          return;
        }
        lab.ip = '0.0.0.0'; lab.mask = '0.0.0.0'; lab.gw = '';
        syncUiFromLab();
        tPrint('<span class="w09-c-dim">ปล่อยหมายเลข IP เดิมคืน DHCP Server เรียบร้อยแล้ว</span>');
        return;
      }
      if (low === 'ipconfig /renew') {
        if (!lab.dhcp) {
          tPrint('<span class="w09-c-warn">การ์ดแลนตั้งเป็น Static IP อยู่ หากต้องการรับ DHCP ให้สลับในแท็บ TCP/IPv4</span>');
          return;
        }
        if (lab.dhcpServerUp) {
          var prefix = lab.trueGw.split('.').slice(0, 3).join('.');
          lab.ip = prefix + '.105'; lab.mask = lab.trueMask; lab.gw = lab.trueGw; lab.dns1 = '8.8.8.8'; lab.dns2 = '1.1.1.1';
          syncUiFromLab();
          tPrint('<span class="w09-c-ok">ได้รับหมายเลข IP ใหม่จาก DHCP Server: ' + escapeHtml(lab.ip) + '</span>');
        } else {
          lab.ip = '169.254.48.112'; lab.mask = '255.255.0.0'; lab.gw = '';
          syncUiFromLab();
          tPrint('<span class="w09-c-err">unable to contact your DHCP server. (ได้ APIPA 169.254.48.112)</span>');
        }
        return;
      }
      if (low === 'ipconfig /flushdns') {
        tPrint('<span class="w09-c-ok">Successfully flushed the DNS Resolver Cache.</span>');
        return;
      }
      if (low.indexOf('ping ') === 0) {
        var target = low.split(' ')[1] || '';
        var safeTarget = escapeHtml(target);
        if (target === '127.0.0.1' || target === '::1' || target === 'localhost') {
          tPrint('Pinging ' + safeTarget + ' with 32 bytes of data:\n<span class="w09-c-ok">Reply from ' + safeTarget + ': bytes=32 time&lt;1ms TTL=128\nReply from ' + safeTarget + ': bytes=32 time&lt;1ms TTL=128\nReply from ' + safeTarget + ': bytes=32 time&lt;1ms TTL=128\nReply from ' + safeTarget + ': bytes=32 time&lt;1ms TTL=128</span>\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)');
          markStep(2, 'pass', 'การ์ดแลน & TCP/IP ปกติ');
          return;
        }
        if (target === lab.trueGw || target === lab.gw) {
          if (d.canPingGw && target === lab.trueGw) {
            tPrint('Pinging ' + safeTarget + ' with 32 bytes of data:\n<span class="w09-c-ok">Reply from ' + safeTarget + ': bytes=32 time=1ms TTL=64\nReply from ' + safeTarget + ': bytes=32 time=1ms TTL=64\nReply from ' + safeTarget + ': bytes=32 time&lt;1ms TTL=64\nReply from ' + safeTarget + ': bytes=32 time=1ms TTL=64</span>\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)');
            markStep(3, 'pass', 'ถึงเราเตอร์ประจำวงปกติ');
          } else {
            tPrint('Pinging ' + safeTarget + ' with 32 bytes of data:\n<span class="w09-c-err">Request timed out.\nRequest timed out.\nDestination host unreachable.</span>\nPackets: Sent = 4, Received = 0, Lost = 4 (100% loss)');
            markStep(3, 'fail', 'ติดต่อเราเตอร์ไม่ได้!');
          }
          return;
        }
        if (isValidIPv4(target)) {
          if (d.canPingInet) {
            tPrint('Pinging ' + safeTarget + ' with 32 bytes of data:\n<span class="w09-c-ok">Reply from ' + safeTarget + ': bytes=32 time=14ms TTL=118\nReply from ' + safeTarget + ': bytes=32 time=15ms TTL=118\nReply from ' + safeTarget + ': bytes=32 time=14ms TTL=118\nReply from ' + safeTarget + ': bytes=32 time=13ms TTL=118</span>\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)');
            markStep(4, d.dnsOk ? 'pass' : 'fail', d.dnsOk ? 'ออกเน็ต + DNS ปกติ' : 'ปิง IP ได้ แต่เช็ก DNS');
          } else {
            tPrint('Pinging ' + safeTarget + ' with 32 bytes of data:\n<span class="w09-c-err">' + (!lab.gw ? 'PING: transmit failed. General failure. (ไม่ได้ตั้ง Gateway)' : 'Request timed out.\nRequest timed out.') + '</span>\nPackets: Sent = 4, Received = 0, Lost = 4 (100% loss)');
            markStep(4, 'fail', 'ออกอินเทอร์เน็ตไม่ได้!');
          }
          return;
        }
        if (!d.canResolveDns) {
          tPrint('<span class="w09-c-err">Ping request could not find host ' + safeTarget + '. Please check the name and try again.</span>\n<span class="w09-c-warn">(คำแนะนำ: หาก ping 8.8.8.8 ผ่านแต่ชื่อเว็บไม่ผ่าน แสดงว่าปัญหาอยู่ที่ DNS Server)</span>');
          markStep(4, 'fail', 'แปลงชื่อโดเมนไม่ผ่าน (DNS)');
        } else {
          tPrint('Pinging ' + safeTarget + ' [142.250.199.14] with 32 bytes of data:\n<span class="w09-c-ok">Reply from 142.250.199.14: bytes=32 time=16ms TTL=118\nReply from 142.250.199.14: bytes=32 time=15ms TTL=118\nReply from 142.250.199.14: bytes=32 time=16ms TTL=118\nReply from 142.250.199.14: bytes=32 time=15ms TTL=118</span>\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)');
          markStep(4, 'pass', 'ออกเน็ตและ DNS สมบูรณ์');
        }
        return;
      }
      if (low.indexOf('tracert ') === 0) {
        var tParts = low.split(' ');
        var tTarget = tParts[tParts.length - 1] || '8.8.8.8';
        var isDom = !isValidIPv4(tTarget);
        var safeT = escapeHtml(tTarget);
        if (isDom && !d.canResolveDns) {
          tPrint('<span class="w09-c-err">Unable to resolve target system name ' + safeT + '.</span>');
          return;
        }
        if (!d.canPingInet) {
          tPrint('Tracing route to ' + safeT + ' over a maximum of 30 hops:\n  1     *        *        *     <span class="w09-c-err">Request timed out. (ไปไม่ถึง Default Gateway)</span>');
          return;
        }
        tPrint('Tracing route to ' + safeT + ' over a maximum of 30 hops:\n  1     1 ms     1 ms    &lt;1 ms  ' + escapeHtml(lab.trueGw) + '  [Router ห้องปฏิบัติการ]\n  2     6 ms     5 ms     6 ms  10.240.0.1      [ISP Gateway เชียงใหม่]\n  3    12 ms    13 ms    12 ms  172.16.88.25    [Core Backbone]\n  4    15 ms    14 ms    15 ms  <span class="w09-c-ok">' + (isDom ? '142.250.199.14' : safeT) + '</span>  [ปลายทางสำเร็จ]\nTrace complete.');
        return;
      }
      tPrint('<span class="w09-c-warn">\'' + escapeHtml(cmd) + '\' ไม่พบคำสั่งนี้ในโหมดจำลอง — พิมพ์ help เพื่อดูรายการคำสั่งสัปดาห์ที่ 9–10</span>');
    }

    function renderMissions() {
      missionListEl.innerHTML = MISSIONS.map(function (m, idx) {
        var isSolved = !!lab.solvedMissions[idx];
        var cls = 'w09-mission-card' + (lab.activeMission === idx ? ' active' : '') + (isSolved ? ' solved' : '');
        return '<button type="button" class="' + cls + '" data-w09-mission="' + idx + '" data-testid="w09-mission-' + escapeHtml(m.host) + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
            '<strong>' + escapeHtml(m.title) + '</strong>' +
            '<span class="w09-badge ' + (isSolved ? 'green' : 'amber') + '">' + (isSolved ? 'กู้เน็ตสำเร็จ' : 'รอแก้') + '</span>' +
          '</div>' +
          '<div style="font-size:0.82rem;color:var(--ink-muted);margin-top:4px;">เครื่อง: ' + escapeHtml(m.host) + '</div>' +
        '</button>';
      }).join('');

      var cur = MISSIONS[lab.activeMission];
      mTitleEl.textContent = cur.title;
      mDescEl.textContent = cur.desc;
      var solved = !!lab.solvedMissions[lab.activeMission];
      mBadgeEl.className = 'w09-badge ' + (solved ? 'green' : 'red');
      mBadgeEl.textContent = solved ? 'กู้เน็ตสำเร็จแล้ว' : 'กำลังรอการแก้ไข';
    }

    function loadCurrentMission() {
      var cur = MISSIONS[lab.activeMission];
      Object.assign(lab, { host: cur.host }, cur.preset);
      syncUiFromLab();
      [1, 2, 3, 4].forEach(function (n) {
        var el = container.querySelector('[data-w09-s4="' + n + '"]');
        var st = container.querySelector('[data-w09-s4-st="' + n + '"]');
        if (el) el.classList.remove('pass', 'fail');
        if (st) { st.textContent = 'ยังไม่ทดสอบ'; st.style.color = 'var(--ink-muted)'; }
      });
      termOutEl.innerHTML = '';
      tPrint('<span class="w09-c-warn">=== โหลดภารกิจ: ' + escapeHtml(cur.title) + ' (' + escapeHtml(cur.host) + ') ===</span>\n<span class="w09-c-dim">เริ่มตรวจสอบด้วยคำสั่ง ipconfig /all และ ping 4 ขั้นตอนได้เลย</span>\n');
      mResultEl.innerHTML = '<span class="w09-txt-ok">โหลดค่าพังของเครื่อง ' + escapeHtml(cur.host) + ' เข้าสู่ระบบแล้ว — ไปตรวจด้วย CLI Terminal และแก้ในแท็บ TCP/IPv4</span>';
    }

    function verifyMission() {
      var d = diagnoseNic();
      if (d.canResolveDns) {
        lab.solvedMissions[lab.activeMission] = true;
        renderMissions();
        mResultEl.innerHTML = '<div class="w09-step-box final"><strong>กู้เน็ตสำเร็จ 100%!</strong><br>เครื่อง ' + escapeHtml(lab.host) + ' ติดต่อ Gateway (' + escapeHtml(lab.trueGw) + '), ออกอินเทอร์เน็ต (8.8.8.8) และแปลงชื่อโดเมนผ่าน DNS ได้ครบทั้ง 4 ขั้นตอน</div>';
      } else {
        var errs = [];
        if (!d.ipInLab) {
          if (d.isNetworkId) errs.push('IP Address เป็น Network ID (ห้ามตั้งให้เครื่องตามหลัก Subnetting สัปดาห์ที่ 8)');
          else if (d.isBroadcast) errs.push('IP Address เป็น Broadcast Address (ห้ามตั้งให้เครื่องตามหลัก Subnetting สัปดาห์ที่ 8)');
          else errs.push('IP Address ยังไม่อยู่ในวงแล็บหรือชน Gateway');
        }
        if (!d.maskExact) errs.push('Subnet Mask ยังไม่ตรง (' + escapeHtml(lab.trueMask) + ')');
        if (!d.gwOk) errs.push('Default Gateway ยังไม่ชี้ไป ' + escapeHtml(lab.trueGw));
        if (!d.dnsOk) errs.push('DNS Server ยังไม่ถูกต้อง (แนะนำ 8.8.8.8 / 1.1.1.1)');
        mResultEl.innerHTML = '<div class="w09-step-box" style="border-color:var(--danger);background:var(--danger-soft);"><strong>ยังไม่ผ่าน — พบจุดที่ต้องแก้อีก ' + errs.length + ' จุด:</strong><br>• ' + errs.join('<br>• ') + '</div>';
      }
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-w09-tab]');
      if (tabBtn) {
        switchTab(tabBtn.getAttribute('data-w09-tab'));
        return;
      }

      var gotoBtn = e.target.closest('[data-w09-goto]');
      if (gotoBtn) {
        switchTab(gotoBtn.getAttribute('data-w09-goto'));
        return;
      }

      var v6Preset = e.target.closest('[data-w09-v6preset]');
      if (v6Preset) {
        ipv6InputEl.value = v6Preset.getAttribute('data-w09-v6preset');
        analyzeIPv6();
        return;
      }

      if (e.target.closest('[data-testid="w09-ipv6-compress-btn"]')) {
        analyzeIPv6();
        return;
      }

      var q6Btn = e.target.closest('[data-w09-q6-btn]');
      if (q6Btn) {
        checkIPv6Quiz(parseInt(q6Btn.getAttribute('data-w09-q6-btn'), 10));
        return;
      }

      var nicPreset = e.target.closest('[data-w09-nicpreset]');
      if (nicPreset) {
        applyNicPreset(nicPreset.getAttribute('data-w09-nicpreset'));
        return;
      }

      if (e.target.closest('[data-testid="w09-save-nic"]')) {
        saveNicConfig();
        return;
      }

      var cmdBtn = e.target.closest('[data-w09-cmd]');
      if (cmdBtn) {
        var rawCmd = cmdBtn.getAttribute('data-w09-cmd');
        if (rawCmd === '__GW__') rawCmd = 'ping ' + lab.trueGw;
        runCmd(rawCmd);
        return;
      }

      if (e.target.closest('[data-testid="w09-term-run"]')) {
        runCmd(termInputEl.value);
        termInputEl.value = '';
        return;
      }

      var mCard = e.target.closest('[data-w09-mission]');
      if (mCard) {
        lab.activeMission = parseInt(mCard.getAttribute('data-w09-mission'), 10);
        mResultEl.innerHTML = '';
        renderMissions();
        return;
      }

      if (e.target.closest('[data-testid="w09-load-mission"]')) {
        loadCurrentMission();
        return;
      }

      if (e.target.closest('[data-testid="w09-verify-mission"]')) {
        verifyMission();
      }
    }

    function onInput(e) {
      if (e.target === ipv6InputEl) {
        analyzeIPv6();
      }
    }

    function onChange(e) {
      if (e.target.name === 'w09IpMode' || e.target.name === 'w09DnsMode') {
        toggleIpMode();
      } else if (e.target === trueGwEl || e.target === trueMaskEl) {
        saveNicConfig();
      }
    }

    function onKeyDown(e) {
      if (e.target === termInputEl && e.key === 'Enter') {
        e.preventDefault();
        runCmd(termInputEl.value);
        termInputEl.value = '';
      }
    }

    container.addEventListener('click', onClick);
    container.addEventListener('input', onInput);
    container.addEventListener('change', onChange);
    container.addEventListener('keydown', onKeyDown);

    analyzeIPv6();
    renderIPv6Quizzes();
    syncUiFromLab();
    renderMissions();
    tPrint('<span class="w09-c-info">ยินดีต้อนรับสู่ห้องแล็บจำลอง CLI สัปดาห์ที่ 9–10 (21900-1005 เครือข่ายคอมพิวเตอร์)</span>\n<span class="w09-c-dim">คลิกปุ่มลัดด้านบน หรือพิมพ์คำสั่ง เช่น ipconfig /all, ping 8.8.8.8, tracert -d 8.8.8.8 แล้วกด Enter</span>\n');

    function unmount() {
      container.removeEventListener('click', onClick);
      container.removeEventListener('input', onInput);
      container.removeEventListener('change', onChange);
      container.removeEventListener('keydown', onKeyDown);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  window.NetLab.labs.w09 = { mount: mount };
})();
