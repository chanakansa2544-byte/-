/* ==========================================================================
   Week 10 Interactive Lab: Subnetting & Same-Subnet Calculator + Helpdesk L1-L7 Tickets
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
      calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="10" y2="10"/><line x1="14" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/>',
      terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>'
    };
    return '<svg class="nl-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (map[name] || '<circle cx="12" cy="12" r="9"/>') + '</svg>';
  }

  function injectStyles() {
    if (document.getElementById('w10-lab-style')) return;
    var style = document.createElement('style');
    style.id = 'w10-lab-style';
    style.textContent = [
      '.w10-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); min-width: 0; }',
      '.w10-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w10-tab { min-height: 44px; padding: 10px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-family: var(--font-sans); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }',
      '.w10-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w10-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w10-panel { display: none; min-width: 0; }',
      '.w10-panel.active { display: block; }',
      '.w10-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w10-card-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }',
      '.w10-card-title { margin: 0; font-size: 1.08rem; font-weight: 700; color: var(--ink); display: inline-flex; align-items: center; gap: 8px; }',
      '.w10-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; background: var(--primary-soft); color: var(--primary-ink); border: 1px solid var(--border); }',
      '.w10-badge.accent { background: var(--accent-soft); color: var(--accent-ink); }',
      '.w10-badge.amber { background: var(--amber-soft); color: var(--amber-ink); }',
      '.w10-badge.success { background: var(--success-soft); color: var(--success-ink); }',
      '.w10-badge.danger { background: var(--danger-soft); color: var(--danger-ink); }',
      '.w10-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }',
      '.w10-btn { min-height: 40px; padding: 8px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }',
      '.w10-btn:hover { border-color: var(--primary); }',
      '.w10-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w10-btn.accent { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w10-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w10-btn.solved { border-color: var(--success); background: var(--success-soft); color: var(--success-ink); }',
      '.w10-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 12px; }',
      '.w10-field-box { padding: 14px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); display: flex; flex-direction: column; gap: 8px; min-width: 0; }',
      '.w10-field-row { display: grid; grid-template-columns: 1fr 110px; gap: 8px; }',
      '.w10-label { font-size: 0.84rem; font-weight: 700; color: var(--ink-muted); display: block; }',
      '.w10-input, .w10-select { min-height: 40px; width: 100%; min-width: 0; padding: 7px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink); font-family: var(--font-mono); font-size: 0.9rem; font-weight: 600; }',
      '.w10-select { font-family: var(--font-sans); }',
      '.w10-input:focus, .w10-select:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',
      '.w10-stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 14px; }',
      '.w10-stat { padding: 12px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); min-width: 0; }',
      '.w10-stat-k { font-size: 0.78rem; color: var(--ink-muted); font-weight: 600; }',
      '.w10-stat-v { font-size: 0.96rem; font-family: var(--font-mono); font-weight: 700; color: var(--primary-ink); margin-top: 4px; word-break: break-word; }',
      '.w10-diag-banner { margin-top: 14px; padding: 14px 16px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); line-height: 1.6; font-size: 0.93rem; }',
      '.w10-diag-banner.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w10-diag-banner.warn { background: var(--amber-soft); border-color: var(--amber); color: var(--amber-ink); }',
      '.w10-diag-banner.err { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '.w10-block-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; margin-top: 12px; }',
      '.w10-block { padding: 10px; border-radius: var(--radius-md); border: 1px solid var(--border); background: var(--surface-muted); font-family: var(--font-mono); font-size: 0.78rem; line-height: 1.5; min-width: 0; }',
      '.w10-block.hit-a { border-color: var(--primary); background: var(--primary-soft); color: var(--primary-ink); }',
      '.w10-block.hit-b { border-color: var(--accent); background: var(--accent-soft); color: var(--accent-ink); }',
      '.w10-block.hit-both { border-color: var(--success); background: var(--success-soft); color: var(--success-ink); }',
      '.w10-terminal { background: var(--terminal-bg); color: var(--terminal-ink); border: 1px solid var(--terminal-border); border-radius: var(--radius-lg); padding: 14px; font-family: var(--font-mono); font-size: 0.84rem; line-height: 1.55; white-space: pre-wrap; word-break: break-word; overflow-x: auto; margin-top: 10px; }',
      '.w10-terminal .hl { color: var(--terminal-accent); font-weight: 700; }',
      '.w10-ticket-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; margin-top: 12px; align-items: start; }',
      '.w10-qgroup { display: flex; flex-direction: column; gap: 10px; min-width: 0; }',
      '.w10-qgroup > div { min-width: 0; }',
      '@media (max-width: 900px) { .w10-stat-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .w10-ticket-grid { grid-template-columns: minmax(0, 1fr); } }',
      '@media (max-width: 768px) { .w10-form-grid { grid-template-columns: minmax(0, 1fr); } .w10-field-row { grid-template-columns: minmax(0, 1fr); } .w10-stat-grid { grid-template-columns: minmax(0, 1fr); } .w10-card { padding: 14px; } .w10-tab { flex: 1 1 auto; justify-content: center; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function parseIpv4(str) {
    var parts = String(str || '').trim().split('.');
    if (parts.length !== 4) return null;
    var nums = [];
    for (var i = 0; i < 4; i++) {
      if (!/^\d+$/.test(parts[i])) return null;
      var v = parseInt(parts[i], 10);
      if (v < 0 || v > 255) return null;
      nums.push(v);
    }
    return (((nums[0] << 24) >>> 0) | (nums[1] << 16) | (nums[2] << 8) | nums[3]) >>> 0;
  }

  function intToIp(n) {
    return [
      (n >>> 24) & 255,
      (n >>> 16) & 255,
      (n >>> 8) & 255,
      n & 255
    ].join('.');
  }

  function computeSubnet(ipInt, cidr) {
    var mask = cidr === 0 ? 0 : ((0xFFFFFFFF << (32 - cidr)) >>> 0);
    var net = (ipInt & mask) >>> 0;
    var bcast = (net | (~mask >>> 0)) >>> 0;
    var hostBits = 32 - cidr;
    var totalIps = Math.pow(2, hostBits);
    var usable = hostBits >= 2 ? totalIps - 2 : 0;
    var firstHost = hostBits >= 2 ? (net + 1) >>> 0 : net;
    var lastHost = hostBits >= 2 ? (bcast - 1) >>> 0 : bcast;
    var borrowed = Math.max(0, cidr - 24);
    var subnetsFrom24 = cidr >= 24 ? Math.pow(2, borrowed) : 1;
    var mask4 = mask & 255;
    var blockSize = cidr >= 24 ? (256 - mask4) : totalIps;
    return {
      ipInt: ipInt,
      cidr: cidr,
      maskInt: mask,
      maskStr: intToIp(mask),
      netInt: net,
      netStr: intToIp(net),
      bcastInt: bcast,
      bcastStr: intToIp(bcast),
      firstStr: intToIp(firstHost),
      lastStr: intToIp(lastHost),
      hostBits: hostBits,
      borrowed: borrowed,
      subnetsFrom24: subnetsFrom24,
      usable: usable,
      blockSize: blockSize,
      isNetId: ipInt === net,
      isBcast: ipInt === bcast
    };
  }

  var PRESETS = [
    { label: 'ฝ่ายบัญชี (.70 vs .110 /26)', ipA: '192.168.50.70', cA: 26, ipB: '192.168.50.110', cB: 26 },
    { label: 'คนละแผนก (.70 vs .140 /26)', ipA: '192.168.50.70', cA: 26, ipB: '192.168.50.140', cB: 26 },
    { label: 'ห้องแล็บ 25 เครื่อง (/27)', ipA: '192.168.10.25', cA: 27, ipB: '192.168.10.35', cB: 27 },
    { label: 'กับดัก Mask ต่าง (/24 vs /25)', ipA: '192.168.1.10', cA: 24, ipB: '192.168.1.150', cB: 25 }
  ];

  var TICKETS = [
    {
      id: 't1',
      code: 'TICKET #01',
      short: 'สายแลนดับ (L1)',
      title: 'เครื่องบัญชี PC-09 ขึ้นกากบาทแดง ไฟ Link LED พอร์ตแลนดับสนิท',
      reporter: 'ฝ่ายบัญชี — อาคาร 2 ชั้น 1',
      symptom: 'ผู้ใช้แจ้งว่าเปิดคอมแล้วขึ้นไอคอนสายแลนกากบาทแดง เข้าอินเทอร์เน็ตและแชร์ไฟล์ไม่ได้ เมื่อเดินไปดูด้านหลังเครื่องและพอร์ต Switch พบว่าไฟ Link LED ดับทั้งสองฝั่ง',
      log: 'C:\\> ipconfig\nEthernet adapter Ethernet0:\n   Media State . . . . . . . . . . . : Media disconnected\n   Connection-specific DNS Suffix  . :',
      layers: ['Layer 1 (Physical)', 'Layer 2 (Data Link)', 'Layer 4 (Transport)', 'Layer 7 (Application)'],
      commands: ['ใช้ Cable Tester ตรวจสาย UTP / ตรวจหัว RJ-45', 'nslookup www.google.com', 'ipconfig /flushdns', 'netstat -an'],
      fixes: [
        'เสียบสายใหม่ / เข้าหัว RJ-45 หรือเปลี่ยนสาย UTP Cat6 เส้นใหม่ที่ผ่านการทดสอบ',
        'เปลี่ยนค่า DNS Server เป็น 8.8.8.8',
        'ปิด Windows Firewall ชั่วคราว',
        'ล้างตาราง ARP ด้วย arp -d'
      ],
      ansLayer: 'Layer 1 (Physical)',
      ansCmd: 'ใช้ Cable Tester ตรวจสาย UTP / ตรวจหัว RJ-45',
      ansFix: 'เสียบสายใหม่ / เข้าหัว RJ-45 หรือเปลี่ยนสาย UTP Cat6 เส้นใหม่ที่ผ่านการทดสอบ',
      explain: 'ข้อความ "Media disconnected" ร่วมกับไฟ Link LED ดับเป็นอาการคลาสสิกของ Layer 1 (Physical) เช่น สาย UTP หลวม ขาดใน หรือหัว RJ-45 เสีย ต้องตรวจด้วย Cable Tester และเปลี่ยน/เข้าหัวสายใหม่'
    },
    {
      id: 't2',
      code: 'TICKET #02',
      short: 'APIPA 169.254 (L3/DHCP)',
      title: 'เครื่อง #26 ออกเน็ตไม่ได้ ได้ IP 169.254.44.19 (เครื่อง #16 ปกติ)',
      reporter: 'ห้องปฏิบัติการคอมพิวเตอร์ 304',
      symptom: 'เครื่อง #26 ต่อ Switch ตัวเดียวกับเครื่อง #16 ไฟ Link LED ติดปกติ แต่ขึ้นไอคอนลูกโลกออกอินเทอร์เน็ตและปิง Gateway 192.168.50.1 ไม่ได้',
      log: 'C:\\> ipconfig /all\n   DHCP Enabled. . . . . . . . . . . : Yes\n   Autoconfiguration IPv4 Address. . : 169.254.44.19(Preferred)\n   Subnet Mask . . . . . . . . . . . : 255.255.0.0\n   Default Gateway . . . . . . . . . : (ว่างเปล่า)',
      layers: ['Layer 1 (Physical)', 'Layer 3 (Network / DHCP)', 'Layer 4 (Transport)', 'Layer 7 (Application / HTTP)'],
      commands: ['ipconfig /all และ ipconfig /release → /renew', 'tracert -d 8.8.8.8', 'nslookup lannapoly.ac.th', 'arp -d'],
      fixes: [
        'ตรวจพอร์ต Switch/VLAN และบริการ DHCP Pool แล้วสั่ง ipconfig /release ตามด้วย ipconfig /renew',
        'เปลี่ยนเบราว์เซอร์จาก Chrome เป็น Edge',
        'เปลี่ยนค่า DNS เป็น 1.1.1.1 เพียงอย่างเดียว',
        'เพิ่มกฎ Firewall อนุญาตพอร์ต 443'
      ],
      ansLayer: 'Layer 3 (Network / DHCP)',
      ansCmd: 'ipconfig /all และ ipconfig /release → /renew',
      ansFix: 'ตรวจพอร์ต Switch/VLAN และบริการ DHCP Pool แล้วสั่ง ipconfig /release ตามด้วย ipconfig /renew',
      explain: 'หมายเลข 169.254.x.x คือ APIPA ที่ Windows สร้างขึ้นเองเมื่อติดต่อขอ IP จาก DHCP Server ไม่สำเร็จ (อาจพอร์ต Switch ผิด VLAN หรือ DHCP Pool เต็ม) จึงไม่มี IP วงจริงและไม่มี Default Gateway'
    },
    {
      id: 't3',
      code: 'TICKET #03',
      short: 'Port 443 บล็อก (L4)',
      title: 'ping เว็บเซิร์ฟเวอร์ภายในผ่าน 100% แต่เปิดหน้า HTTPS (:443) ไม่ได้',
      reporter: 'ฝ่ายระบบสารสนเทศ — Server Room',
      symptom: 'เครื่องลูกข่ายสามารถ ping 192.168.50.200 ตอบกลับ 1ms แต่เมื่อเปิด https://192.168.50.200 หรือรีโมต SSH พอร์ต 22 ระบบขึ้น Connection Refused / Timed out',
      log: 'C:\\> ping 192.168.50.200\nReply from 192.168.50.200: bytes=32 time<1ms TTL=64\n\nC:\\> Test-NetConnection 192.168.50.200 -Port 443\nWARNING: TCP connect to (192.168.50.200 : 443) failed',
      layers: ['Layer 1 (Physical)', 'Layer 2 (Data Link)', 'Layer 4 (Transport / Firewall)', 'Layer 7 (Application / DNS)'],
      commands: ['netstat -an / Test-NetConnection -Port 443', 'ipconfig /flushdns', 'arp -a', 'ใช้ Cable Tester ตรวจสาย UTP'],
      fixes: [
        'ตรวจสอบ Inbound/Outbound Firewall Rule และตรวจว่าบริการ Web Server เปิดรับพอร์ต TCP 443 (LISTENING) อยู่หรือไม่',
        'เปลี่ยนสาย UTP เป็นสาย Fiber Optic',
        'เปลี่ยน Default Gateway ของเครื่องลูกข่าย',
        'สั่ง ipconfig /release และ /renew'
      ],
      ansLayer: 'Layer 4 (Transport / Firewall)',
      ansCmd: 'netstat -an / Test-NetConnection -Port 443',
      ansFix: 'ตรวจสอบ Inbound/Outbound Firewall Rule และตรวจว่าบริการ Web Server เปิดรับพอร์ต TCP 443 (LISTENING) อยู่หรือไม่',
      explain: 'เมื่อ ping IP ปลายทางผ่านแสดงว่า Layer 1–3 เชื่อมต่อถึงกันเรียบร้อย แต่เข้าใช้บริการพอร์ต TCP 443/22 ไม่ได้ จึงเป็นปัญหา Layer 4 (Transport) ที่ Firewall บล็อกพอร์ตหรือ Service ยังไม่เปิด LISTENING'
    },
    {
      id: 't4',
      code: 'TICKET #04',
      short: 'DNS ล่ม (L7)',
      title: 'ping 8.8.8.8 ผ่าน 100% แต่เปิดเว็บ www.lannapoly.ac.th ไม่ได้',
      reporter: 'ห้องอาจารย์เทคโนโลยีสารสนเทศ',
      symptom: 'เครื่องอาจารย์สามารถ ping 8.8.8.8 ออกสู่อินเทอร์เน็ตได้ปกติ แต่พอพิมพ์ชื่อเว็บไซต์ในเบราว์เซอร์ขึ้นข้อความ DNS_PROBE_FINISHED_BAD_CONFIG',
      log: 'C:\\> ping 8.8.8.8\nReply from 8.8.8.8: bytes=32 time=14ms TTL=118\n\nC:\\> nslookup www.lannapoly.ac.th\nDNS request timed out.\n    timeout was 2 seconds.',
      layers: ['Layer 1 (Physical)', 'Layer 2 (Data Link)', 'Layer 3 (Network)', 'Layer 7 (Application / DNS)'],
      commands: ['nslookup www.lannapoly.ac.th', 'arp -a', 'tracert -d 192.168.50.1', 'เข้าหัวสาย RJ-45 ใหม่'],
      fixes: [
        'ตั้งค่า DNS Server ใหม่เป็น 8.8.8.8 / 1.1.1.1 แล้วล้างแคชด้วย ipconfig /flushdns',
        'เปลี่ยนการ์ดแลน NIC บนเมนบอร์ด',
        'ตั้งค่า Subnet Mask เป็น 255.255.255.240',
        'รีเซ็ต Switch ทั้งอาคาร'
      ],
      ansLayer: 'Layer 7 (Application / DNS)',
      ansCmd: 'nslookup www.lannapoly.ac.th',
      ansFix: 'ตั้งค่า DNS Server ใหม่เป็น 8.8.8.8 / 1.1.1.1 แล้วล้างแคชด้วย ipconfig /flushdns',
      explain: 'การที่ ping 8.8.8.8 ผ่านยืนยันว่า L1–L3 และเส้นทาง WAN/ISP ปกติสมบูรณ์ แต่ nslookup timed out ชี้ชัดว่าเป็นปัญหา Layer 7 (Application / DNS) ที่ไม่สามารถแปลงชื่อโดเมนเป็น IP ได้'
    }
  ];

  function mount(host, ctx) {
    injectStyles();

    var state = {
      activeTab: 'subnet',
      ipA: '192.168.50.70',
      cidrA: 26,
      ipB: '192.168.50.110',
      cidrB: 26,
      ticketIdx: 0,
      solved: {},
      picks: {} // { t1: { layer, cmd, fix } }
    };

    host.innerHTML = [
      '<div class="w10-lab" data-testid="w10-lab">',
      '  <div class="w10-tabs" role="tablist">',
      '    <button type="button" class="w10-tab active" data-tab="subnet" role="tab" aria-selected="true">' + icon('calc') + ' <span>1. คำนวณ Subnet & ตรวจ Same-Subnet</span></button>',
      '    <button type="button" class="w10-tab" data-tab="tickets" role="tab" aria-selected="false">' + icon('terminal') + ' <span>2. ใบงาน Helpdesk แก้ปัญหา L1–L7 (4 เคส)</span></button>',
      '  </div>',
      '  <section class="w10-panel active" data-panel="subnet">',
      '    <div class="w10-card">',
      '      <div class="w10-card-head">',
      '        <h3 class="w10-card-title">' + icon('calc') + ' <span>Subnetting & Same-Subnet Diagnostic Calculator</span></h3>',
      '        <span class="w10-badge">สูตร: 2^n วง • 2^h - 2 โฮสต์ • Block = 256 - Mask</span>',
      '      </div>',
      '      <div class="w10-row" data-role="preset-bar"></div>',
      '      <div class="w10-form-grid">',
      '        <div class="w10-field-box">',
      '          <span class="w10-label">เครื่องต้นทาง (Host A)</span>',
      '          <div class="w10-field-row">',
      '            <input type="text" class="w10-input" data-role="ip-a" value="192.168.50.70" aria-label="IP เครื่องต้นทาง">',
      '            <select class="w10-select" data-role="cidr-a" aria-label="CIDR เครื่องต้นทาง"></select>',
      '          </div>',
      '        </div>',
      '        <div class="w10-field-box">',
      '          <span class="w10-label">เครื่องปลายทาง (Host B) — ทดสอบคุยตรงไม่ผ่าน Router</span>',
      '          <div class="w10-field-row">',
      '            <input type="text" class="w10-input" data-role="ip-b" value="192.168.50.110" aria-label="IP เครื่องปลายทาง">',
      '            <select class="w10-select" data-role="cidr-b" aria-label="CIDR เครื่องปลายทาง"></select>',
      '          </div>',
      '        </div>',
      '      </div>',
      '      <div class="w10-stat-grid" data-role="stat-grid"></div>',
      '      <div class="w10-diag-banner" data-role="diag-banner"></div>',
      '      <div style="margin-top:14px;">',
      '        <div class="w10-card-head" style="margin-bottom:6px;">',
      '          <strong style="font-size:0.94rem;">แผนผังบล็อกซับเน็ตทั้งหมดในวงหลัก (/24)</strong>',
      '          <span class="w10-badge accent" data-role="block-meta"></span>',
      '        </div>',
      '        <div class="w10-block-grid" data-role="block-grid"></div>',
      '      </div>',
      '    </div>',
      '  </section>',
      '  <section class="w10-panel" data-panel="tickets">',
      '    <div class="w10-card">',
      '      <div class="w10-card-head">',
      '        <h3 class="w10-card-title">' + icon('terminal') + ' <span>Helpdesk Troubleshooting Simulator (OSI L1–L7)</span></h3>',
      '        <span class="w10-badge" data-role="ticket-progress">ปิดงานแล้ว: 0 / ' + TICKETS.length + '</span>',
      '      </div>',
      '      <div class="w10-row" data-role="ticket-bar"></div>',
      '      <div class="w10-ticket-grid" data-role="ticket-body"></div>',
      '    </div>',
      '  </section>',
      '</div>'
    ].join('\n');

    var container = host.querySelector('.w10-lab');
    var presetBar = container.querySelector('[data-role="preset-bar"]');
    var ipAInput = container.querySelector('[data-role="ip-a"]');
    var cidrASel = container.querySelector('[data-role="cidr-a"]');
    var ipBInput = container.querySelector('[data-role="ip-b"]');
    var cidrBSel = container.querySelector('[data-role="cidr-b"]');
    var statGrid = container.querySelector('[data-role="stat-grid"]');
    var diagBanner = container.querySelector('[data-role="diag-banner"]');
    var blockMeta = container.querySelector('[data-role="block-meta"]');
    var blockGrid = container.querySelector('[data-role="block-grid"]');
    var ticketBar = container.querySelector('[data-role="ticket-bar"]');
    var ticketBody = container.querySelector('[data-role="ticket-body"]');
    var ticketProgress = container.querySelector('[data-role="ticket-progress"]');

    function populateCidrSelect(sel, selected) {
      var opts = [];
      for (var c = 24; c <= 30; c++) {
        var mask = ((0xFFFFFFFF << (32 - c)) >>> 0) & 255;
        opts.push('<option value="' + c + '"' + (c === selected ? ' selected' : '') + '>/' + c + ' (.' + mask + ')</option>');
      }
      sel.innerHTML = opts.join('');
    }

    function renderPresets() {
      presetBar.innerHTML = PRESETS.map(function (p, i) {
        return '<button type="button" class="w10-btn" data-preset="' + i + '">' + escapeHtml(p.label) + '</button>';
      }).join('');
    }

    function renderSubnet() {
      var intA = parseIpv4(state.ipA);
      var intB = parseIpv4(state.ipB);
      if (intA === null) {
        statGrid.innerHTML = '';
        blockGrid.innerHTML = '';
        diagBanner.className = 'w10-diag-banner err';
        diagBanner.textContent = 'รูปแบบ IP เครื่องต้นทาง (Host A) ไม่ถูกต้อง กรุณากรอก IPv4 เช่น 192.168.50.70';
        return;
      }

      var subA = computeSubnet(intA, state.cidrA);
      var stats = [
        { k: 'Subnet Mask (/' + subA.cidr + ')', v: subA.maskStr },
        { k: 'Network ID (ห้ามตั้งให้ PC)', v: subA.netStr },
        { k: 'Broadcast ID (ห้ามตั้งให้ PC)', v: subA.bcastStr },
        { k: 'ช่วง Host ใช้งานจริง (' + subA.usable + ' เครื่อง)', v: subA.firstStr + ' – ' + subA.lastStr },
        { k: 'Block Size (256 - Mask₄)', v: String(subA.blockSize) + ' หมายเลข/วง' },
        { k: 'จำนวนวงย่อยจาก /24 (2^' + subA.borrowed + ')', v: String(subA.subnetsFrom24) + ' วงย่อย' },
        { k: 'Gateway แนะนำ (First Host)', v: subA.firstStr },
        { k: 'สถานะ IP Host A', v: subA.isNetId ? '⚠ Network ID!' : subA.isBcast ? '⚠ Broadcast ID!' : '✔ Usable Host' }
      ];
      statGrid.innerHTML = stats.map(function (s) {
        return '<div class="w10-stat"><div class="w10-stat-k">' + escapeHtml(s.k) + '</div><div class="w10-stat-v">' + escapeHtml(s.v) + '</div></div>';
      }).join('');

      // Same-Subnet Diagnostic
      if (intB === null) {
        diagBanner.className = 'w10-diag-banner warn';
        diagBanner.textContent = 'กรอก IP เครื่องปลายทาง (Host B) ให้ถูกต้อง เช่น 192.168.50.110 เพื่อตรวจว่าคุยตรงโดยไม่ผ่าน Router ได้หรือไม่';
      } else {
        var subB = computeSubnet(intB, state.cidrB);
        var aSeesBSame = ((intB & subA.maskInt) >>> 0) === subA.netInt;
        var bSeesASame = ((intA & subB.maskInt) >>> 0) === subB.netInt;
        var warnings = [];
        if (subA.isNetId || subA.isBcast) warnings.push('Host A เป็นเลขสงวน (' + (subA.isNetId ? 'Network ID' : 'Broadcast ID') + ') ห้ามตั้งให้เครื่องลูกข่าย!');
        if (subB.isNetId || subB.isBcast) warnings.push('Host B เป็นเลขสงวน (' + (subB.isNetId ? 'Network ID' : 'Broadcast ID') + ') ห้ามตั้งให้เครื่องลูกข่าย!');

        if (warnings.length) {
          diagBanner.className = 'w10-diag-banner err';
          diagBanner.innerHTML = '<strong>⚠ พบกับดักซับเน็ต (Invalid Host IP):</strong> ' + escapeHtml(warnings.join(' | '));
        } else if (aSeesBSame && bSeesASame && state.cidrA === state.cidrB) {
          diagBanner.className = 'w10-diag-banner ok';
          diagBanner.innerHTML = '<strong>✔ อยู่ซับเน็ตเดียวกัน (Same Subnet: ' + escapeHtml(subA.netStr + '/' + subA.cidr) + ')</strong><br>Host A และ Host B สามารถสื่อสารกันโดยตรงผ่าน Switch (ส่ง ARP หา MAC กันเอง) <strong>โดยไม่ต้องผ่าน Router</strong>';
        } else if (aSeesBSame !== bSeesASame) {
          diagBanner.className = 'w10-diag-banner err';
          diagBanner.innerHTML = '<strong>⚠ กับดัก Mask ไม่ตรงกัน (/' + escapeHtml(String(state.cidrA)) + ' vs /' + escapeHtml(String(state.cidrB)) + ')!</strong><br>' +
            (aSeesBSame ? 'Host A มองว่า B อยู่ซับเน็ตเดียวกันจึงส่ง ARP ตรง แต่ Host B มองว่า A อยู่คนละวงจึงส่งคำตอบออก Default Gateway ทำให้สื่อสารล้มเหลว!'
              : 'Host B มองว่า A อยู่ซับเน็ตเดียวกันจึงส่ง ARP ตรง แต่ Host A มองว่า B อยู่คนละวงจึงส่งแพ็กเก็ตออก Default Gateway ทำให้สื่อสารล้มเหลว!');
        } else {
          diagBanner.className = 'w10-diag-banner warn';
          diagBanner.innerHTML = '<strong>⇄ อยู่คนละซับเน็ต (Different Subnets: ' + escapeHtml(subA.netStr + '/' + subA.cidr) + ' ≠ ' + escapeHtml(subB.netStr + '/' + subB.cidr) + ')</strong><br>ไม่สามารถคุยตรงผ่าน Switch ได้ <strong>ต้องส่งแพ็กเก็ตผ่าน Default Gateway (Router)</strong> เพื่อหาเส้นทางข้ามวง';
        }
      }

      // Render parent /24 block map
      var prefix3 = ((intA >>> 24) & 255) + '.' + ((intA >>> 16) & 255) + '.' + ((intA >>> 8) & 255) + '.';
      var bSize = subA.blockSize;
      var count = Math.min(16, Math.floor(256 / bSize));
      blockMeta.textContent = 'วงแม่ ' + prefix3 + '0/24 → แบ่งได้ ' + (256 / bSize) + ' บล็อก (ก้าวทีละ ' + bSize + ')';

      var subBForMap = intB !== null ? computeSubnet(intB, state.cidrB) : null;
      var samePrefixB = intB !== null && (((intA >>> 8) === (intB >>> 8)));
      var blocksHtml = [];
      for (var i = 0; i < count; i++) {
        var start = i * bSize;
        var end = start + bSize - 1;
        var hasA = (intA & 255) >= start && (intA & 255) <= end;
        var hasB = samePrefixB && ((intB & 255) >= start && (intB & 255) <= end);
        var cls = 'w10-block' + (hasA && hasB ? ' hit-both' : hasA ? ' hit-a' : hasB ? ' hit-b' : '');
        var tag = hasA && hasB ? ' [A & B]' : hasA ? ' [Host A]' : hasB ? ' [Host B]' : '';
        blocksHtml.push(
          '<div class="' + cls + '">' +
          '<div><strong>วงที่ ' + (i + 1) + escapeHtml(tag) + '</strong></div>' +
          '<div>Net: .' + start + ' | Bcast: .' + end + '</div>' +
          '<div>Host: .' + (start + 1) + '–.' + (end - 1) + '</div>' +
          '</div>'
        );
      }
      if ((256 / bSize) > 16) {
        blocksHtml.push('<div class="w10-block"><strong>... และอีก ' + ((256 / bSize) - 16) + ' บล็อก</strong><div>(แสดง 16 บล็อกแรก)</div></div>');
      }
      blockGrid.innerHTML = blocksHtml.join('');
    }

    function renderTickets() {
      var solvedCount = Object.keys(state.solved).length;
      ticketProgress.textContent = 'ปิดงานแล้ว: ' + solvedCount + ' / ' + TICKETS.length;
      ticketProgress.className = 'w10-badge ' + (solvedCount === TICKETS.length ? 'success' : '');

      ticketBar.innerHTML = TICKETS.map(function (t, i) {
        var isSolved = !!state.solved[t.id];
        var cls = 'w10-btn' + (i === state.ticketIdx ? ' active' : '') + (isSolved && i !== state.ticketIdx ? ' solved' : '');
        return '<button type="button" class="' + cls + '" data-ticket-idx="' + i + '">' + (isSolved ? '✔ ' : '') + escapeHtml(t.code + ': ' + t.short) + '</button>';
      }).join('');

      var tk = TICKETS[state.ticketIdx];
      var pk = state.picks[tk.id] || { layer: '', cmd: '', fix: '', feedback: '', ok: false };

      function optsHtml(list, cur) {
        return '<option value="">-- เลือกคำตอบ --</option>' + list.map(function (item) {
          return '<option value="' + escapeHtml(item) + '"' + (cur === item ? ' selected' : '') + '>' + escapeHtml(item) + '</option>';
        }).join('');
      }

      ticketBody.innerHTML = [
        '<div class="w10-field-box">',
        '  <div class="w10-row" style="justify-content:space-between;">',
        '    <span class="w10-badge danger">' + escapeHtml(tk.code) + '</span>',
        '    <span style="font-size:0.82rem;color:var(--ink-muted);">' + escapeHtml(tk.reporter) + '</span>',
        '  </div>',
        '  <h4 style="margin:6px 0 4px;font-size:1rem;color:var(--ink);">' + escapeHtml(tk.title) + '</h4>',
        '  <p style="margin:0;font-size:0.9rem;color:var(--ink-muted);line-height:1.55;">' + escapeHtml(tk.symptom) + '</p>',
        '  <div class="w10-terminal">' + escapeHtml(tk.log) + '</div>',
        '</div>',
        '<div class="w10-qgroup">',
        '  <div>',
        '    <label class="w10-label" for="w10-sel-layer">1. ต้นเหตุอยู่ที่ระดับชั้น OSI ใด?</label>',
        '    <select id="w10-sel-layer" class="w10-select" data-tk-field="layer">' + optsHtml(tk.layers, pk.layer) + '</select>',
        '  </div>',
        '  <div>',
        '    <label class="w10-label" for="w10-sel-cmd">2. คำสั่ง / เครื่องมือตรวจสอบที่ตรงจุดที่สุด?</label>',
        '    <select id="w10-sel-cmd" class="w10-select" data-tk-field="cmd">' + optsHtml(tk.commands, pk.cmd) + '</select>',
        '  </div>',
        '  <div>',
        '    <label class="w10-label" for="w10-sel-fix">3. แนวทางแก้ไขปัญหาที่ถูกต้อง?</label>',
        '    <select id="w10-sel-fix" class="w10-select" data-tk-field="fix">' + optsHtml(tk.fixes, pk.fix) + '</select>',
        '  </div>',
        '  <div class="w10-row">',
        '    <button type="button" class="w10-btn primary" data-action="check-ticket">' + icon('check') + ' <span>ตรวจและปิด Ticket</span></button>',
        '    <button type="button" class="w10-btn" data-action="hint-ticket">เฉลยเคสนี้</button>',
        '  </div>',
        pk.feedback ? '<div class="w10-diag-banner ' + (pk.ok ? 'ok' : 'err') + '" style="margin-top:4px;">' + escapeHtml(pk.feedback) + '</div>' : '',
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

      var presetBtn = e.target.closest('[data-preset]');
      if (presetBtn) {
        var p = PRESETS[parseInt(presetBtn.getAttribute('data-preset'), 10)];
        state.ipA = p.ipA;
        state.cidrA = p.cA;
        state.ipB = p.ipB;
        state.cidrB = p.cB;
        ipAInput.value = p.ipA;
        cidrASel.value = String(p.cA);
        ipBInput.value = p.ipB;
        cidrBSel.value = String(p.cB);
        renderSubnet();
        return;
      }

      var tkBtn = e.target.closest('[data-ticket-idx]');
      if (tkBtn) {
        state.ticketIdx = parseInt(tkBtn.getAttribute('data-ticket-idx'), 10);
        renderTickets();
        return;
      }

      var actBtn = e.target.closest('[data-action]');
      if (!actBtn) return;
      var act = actBtn.getAttribute('data-action');
      var tk = TICKETS[state.ticketIdx];
      var pk = state.picks[tk.id] || { layer: '', cmd: '', fix: '', feedback: '', ok: false };

      if (act === 'check-ticket') {
        if (!pk.layer || !pk.cmd || !pk.fix) {
          pk.ok = false;
          pk.feedback = 'กรุณาเลือกคำตอบให้ครบทั้ง 3 ข้อ (ระดับชั้น OSI, คำสั่งตรวจสอบ และแนวทางแก้ไข) ก่อนตรวจ';
        } else if (pk.layer === tk.ansLayer && pk.cmd === tk.ansCmd && pk.fix === tk.ansFix) {
          pk.ok = true;
          pk.feedback = '✔ ปิดใบงาน ' + tk.code + ' สำเร็จ! ' + tk.explain;
          state.solved[tk.id] = true;
        } else {
          pk.ok = false;
          var wrong = [];
          if (pk.layer !== tk.ansLayer) wrong.push('ระดับชั้น OSI');
          if (pk.cmd !== tk.ansCmd) wrong.push('คำสั่งตรวจสอบ');
          if (pk.fix !== tk.ansFix) wrong.push('แนวทางแก้ไข');
          pk.feedback = 'ยังไม่ถูกต้องในส่วน: ' + wrong.join(', ') + ' — ลองอ่าน Log ในหน้าจอสีดำอีกครั้ง';
        }
        state.picks[tk.id] = pk;
        renderTickets();
      } else if (act === 'hint-ticket') {
        state.picks[tk.id] = {
          layer: tk.ansLayer,
          cmd: tk.ansCmd,
          fix: tk.ansFix,
          ok: true,
          feedback: 'เฉลย ' + tk.code + ': ' + tk.explain
        };
        state.solved[tk.id] = true;
        renderTickets();
      }
    }

    function onChange(e) {
      if (e.target === cidrASel) {
        state.cidrA = parseInt(cidrASel.value, 10);
        renderSubnet();
        return;
      }
      if (e.target === cidrBSel) {
        state.cidrB = parseInt(cidrBSel.value, 10);
        renderSubnet();
        return;
      }
      var fSel = e.target.closest('[data-tk-field]');
      if (fSel) {
        var tk = TICKETS[state.ticketIdx];
        var pk = state.picks[tk.id] || { layer: '', cmd: '', fix: '', feedback: '', ok: false };
        pk[fSel.getAttribute('data-tk-field')] = fSel.value;
        state.picks[tk.id] = pk;
      }
    }

    function onInput(e) {
      if (e.target === ipAInput) {
        state.ipA = ipAInput.value;
        renderSubnet();
      } else if (e.target === ipBInput) {
        state.ipB = ipBInput.value;
        renderSubnet();
      }
    }

    populateCidrSelect(cidrASel, state.cidrA);
    populateCidrSelect(cidrBSel, state.cidrB);
    renderPresets();
    renderSubnet();
    renderTickets();

    container.addEventListener('click', onClick);
    container.addEventListener('change', onChange);
    container.addEventListener('input', onInput);

    function unmount() {
      container.removeEventListener('click', onClick);
      container.removeEventListener('change', onChange);
      container.removeEventListener('input', onInput);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  global.NetLab.labs.w10 = { mount: mount };
})(window);
