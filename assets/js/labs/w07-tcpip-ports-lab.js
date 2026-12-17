/* ==========================================================================
   Week 7 Interactive Lab: TCP/IP 4-Layer Encapsulation Animator & Port Matcher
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
      layers: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
      play: '<polygon points="6 3 20 12 6 21 6 3"/>',
      refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'
    };
    return '<svg class="nl-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (map[name] || '<circle cx="12" cy="12" r="9"/>') + '</svg>';
  }

  function injectStyles() {
    if (document.getElementById('w07-lab-style')) return;
    var style = document.createElement('style');
    style.id = 'w07-lab-style';
    style.textContent = [
      '.w07-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); min-width: 0; }',
      '.w07-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w07-tab { min-height: 44px; padding: 10px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-family: var(--font-sans); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: background 180ms, color 180ms, border-color 180ms; }',
      '.w07-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w07-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w07-panel { display: none; min-width: 0; }',
      '.w07-panel.active { display: block; }',
      '.w07-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 16px; align-items: start; }',
      '.w07-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w07-card-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }',
      '.w07-card-title { margin: 0; font-size: 1.08rem; font-weight: 700; color: var(--ink); display: inline-flex; align-items: center; gap: 8px; }',
      '.w07-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; background: var(--primary-soft); color: var(--primary-ink); border: 1px solid var(--border); }',
      '.w07-badge.accent { background: var(--accent-soft); color: var(--accent-ink); }',
      '.w07-badge.amber { background: var(--amber-soft); color: var(--amber-ink); }',
      '.w07-badge.success { background: var(--success-soft); color: var(--success-ink); }',
      '.w07-badge.danger { background: var(--danger-soft); color: var(--danger-ink); }',
      '.w07-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }',
      '.w07-btn { min-height: 42px; padding: 8px 15px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: transform 180ms var(--ease-out-expo), background 180ms, border-color 180ms; }',
      '.w07-btn:hover { border-color: var(--primary); transform: translateY(-1px); }',
      '.w07-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w07-btn.accent { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w07-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w07-btn:disabled { opacity: 0.55; cursor: not-allowed; transform: none; }',
      '.w07-stack { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }',
      '.w07-layer { border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 12px 14px; background: var(--surface-muted); cursor: pointer; transition: border-color 180ms, background 180ms, transform 180ms; }',
      '.w07-layer.active { border-color: var(--primary); background: var(--primary-soft); box-shadow: var(--shadow-sm); }',
      '.w07-layer.done { border-color: var(--success); }',
      '.w07-layer-top { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; }',
      '.w07-layer-name { font-weight: 700; font-size: 0.96rem; color: var(--ink); }',
      '.w07-layer-osi { font-size: 0.8rem; color: var(--ink-muted); font-family: var(--font-mono); }',
      '.w07-pdu-visual { margin-top: 10px; display: flex; flex-wrap: wrap; gap: 6px; align-items: stretch; }',
      '.w07-hdr { padding: 7px 10px; border-radius: var(--radius-md); font-family: var(--font-mono); font-size: 0.78rem; font-weight: 700; border: 1px solid var(--border); display: inline-flex; flex-direction: column; gap: 2px; min-width: 0; word-break: break-word; }',
      '.w07-hdr.mac { background: var(--amber-soft); color: var(--amber-ink); border-color: var(--amber); }',
      '.w07-hdr.ip { background: var(--accent-soft); color: var(--accent-ink); border-color: var(--accent); }',
      '.w07-hdr.tcp { background: var(--primary-soft); color: var(--primary-ink); border-color: var(--primary); }',
      '.w07-hdr.data { background: var(--surface); color: var(--ink); border-color: var(--border-strong); }',
      '.w07-hdr.fcs { background: var(--danger-soft); color: var(--danger-ink); border-color: var(--danger); }',
      '.w07-bits { margin-top: 10px; padding: 10px 12px; border-radius: var(--radius-md); background: var(--terminal-bg); color: var(--terminal-accent); font-family: var(--font-mono); font-size: 0.78rem; line-height: 1.5; word-break: break-all; border: 1px solid var(--terminal-border); }',
      '.w07-inspector { padding: 14px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); display: flex; flex-direction: column; gap: 10px; }',
      '.w07-kv { display: grid; grid-template-columns: 120px 1fr; gap: 6px 10px; font-size: 0.88rem; }',
      '.w07-kv dt { color: var(--ink-muted); font-weight: 600; margin: 0; }',
      '.w07-kv dd { color: var(--ink); font-family: var(--font-mono); font-weight: 600; margin: 0; word-break: break-word; }',
      '.w07-table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; margin-top: 10px; border: 1px solid var(--border); border-radius: var(--radius-lg); }',
      '.w07-table { width: 100%; border-collapse: collapse; font-size: 0.9rem; min-width: 560px; }',
      '.w07-table th, .w07-table td { padding: 10px 12px; border-bottom: 1px solid var(--border); text-align: left; vertical-align: middle; }',
      '.w07-table th { background: var(--surface-muted); color: var(--ink); font-weight: 700; font-size: 0.84rem; }',
      '.w07-table tr:last-child td { border-bottom: none; }',
      '.w07-table tr.ok td { background: var(--success-soft); }',
      '.w07-table tr.err td { background: var(--danger-soft); }',
      '.w07-select, .w07-input { min-height: 40px; width: 100%; min-width: 0; padding: 7px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink); font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600; }',
      '.w07-select:focus, .w07-input:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',
      '.w07-feedback { margin-top: 12px; padding: 12px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); font-size: 0.92rem; line-height: 1.55; color: var(--ink); }',
      '.w07-feedback.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w07-feedback.err { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '.w07-lookup-row { display: grid; grid-template-columns: 160px 1fr; gap: 10px; align-items: center; margin-top: 10px; }',
      '@media (max-width: 900px) { .w07-grid { grid-template-columns: 1fr; } }',
      '@media (max-width: 768px) { .w07-card { padding: 14px; } .w07-kv { grid-template-columns: 1fr; gap: 2px; } .w07-lookup-row { grid-template-columns: 1fr; } .w07-tab { flex: 1 1 auto; justify-content: center; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var SCENARIOS = [
    {
      id: 'https',
      label: 'เปิดเว็บ HTTPS (:443)',
      proto: 'TCP',
      protoMode: 'Connection-oriented (SYN → SYN-ACK → ACK)',
      appData: 'TLS Encrypted: GET /index.html HTTP/1.1 (lannapoly.ac.th)',
      srcPort: '51420',
      dstPort: '443',
      srcIp: '192.168.1.45',
      dstIp: '142.250.190.46',
      srcMac: 'B4:2E:99:4A:8C:12',
      dstMac: 'DC:9F:DB:10:2A:01',
      fcs: '0x9A4F2C18',
      bits: '01001000 01010100 01010100 01010000 01010011 00111010 00110100 00110100 00110011'
    },
    {
      id: 'dns',
      label: 'ถามชื่อโดเมน DNS (:53)',
      proto: 'UDP',
      protoMode: 'Connectionless (ส่งทันที หน่วงต่ำ ไม่จับมือ)',
      appData: 'DNS Query: A Record -> www.google.com ?',
      srcPort: '53214',
      dstPort: '53',
      srcIp: '192.168.1.45',
      dstIp: '8.8.8.8',
      srcMac: 'B4:2E:99:4A:8C:12',
      dstMac: 'DC:9F:DB:10:2A:01',
      fcs: '0x4B71E03A',
      bits: '01000100 01001110 01010011 00100000 01010001 01010101 01000101 01010010 01011001'
    },
    {
      id: 'ftp',
      label: 'ส่งไฟล์ FTP (:21)',
      proto: 'TCP',
      protoMode: 'Connection-oriented (ตรวจครบ-ส่งซ้ำเมื่อตกหล่น)',
      appData: 'FTP Control: STOR report_w07.pdf (Data Port :20)',
      srcPort: '50188',
      dstPort: '21',
      srcIp: '192.168.1.45',
      dstIp: '192.168.1.10',
      srcMac: 'B4:2E:99:4A:8C:12',
      dstMac: '00:1A:2B:3C:4D:5E',
      fcs: '0xC21D88F0',
      bits: '01000110 01010100 01010000 00100000 01010011 01010100 01001111 01010010 00110010'
    },
    {
      id: 'ssh',
      label: 'รีโมตเซิร์ฟเวอร์ SSH (:22)',
      proto: 'TCP',
      protoMode: 'Connection-oriented + เข้ารหัสช่องทาง CLI',
      appData: 'SSH-2.0 Encrypted Shell: sudo systemctl status nginx',
      srcPort: '54902',
      dstPort: '22',
      srcIp: '192.168.1.45',
      dstIp: '192.168.1.200',
      srcMac: 'B4:2E:99:4A:8C:12',
      dstMac: 'A8:60:B6:11:22:33',
      fcs: '0x7E04B9A2',
      bits: '01010011 01010011 01001000 00101101 00110010 00101110 00110000 00111010 00110010'
    }
  ];

  var LAYERS = [
    {
      idx: 0,
      num: '4',
      name: 'Application Layer',
      osi: 'OSI L7 + L6 + L5',
      pdu: 'Data',
      descSend: 'โปรแกรมผู้ใช้สร้างข้อมูลต้นฉบับ จัดรูปแบบ และเข้ารหัส TLS (หากเป็น HTTPS/SSH)',
      descRecv: 'รับข้อมูลที่ถอดส่วนหัวออกหมดแล้ว ส่งขึ้นแสดงผลบนโปรแกรมปลายทางอย่างครบถ้วน'
    },
    {
      idx: 1,
      num: '3',
      name: 'Transport Layer',
      osi: 'OSI L4',
      pdu: 'Segment / Datagram',
      descSend: 'แบ่งข้อมูลและแนบ TCP/UDP Header ระบุ Source Port และ Destination Port',
      descRecv: 'ตรวจสอบความถูกต้องและอ่านหมายเลข Port ปลายทางเพื่อส่งต่อให้แอปที่ถูกต้อง'
    },
    {
      idx: 2,
      num: '2',
      name: 'Internet Layer',
      osi: 'OSI L3',
      pdu: 'Packet',
      descSend: 'แนบ IP Header ระบุ Source IP และ Destination IP เพื่อใช้หาเส้นทางข้าม Router',
      descRecv: 'ตรวจสอบว่า Destination IP ตรงกับเครื่องเราหรือไม่ แล้วถอด IP Header ออก'
    },
    {
      idx: 3,
      num: '1',
      name: 'Network Access Layer',
      osi: 'OSI L2 + L1',
      pdu: 'Frame → Bits (0/1)',
      descSend: 'แนบ MAC Header (ต้นทาง/ปลายทาง) + FCS ท้ายเฟรม แล้วแปลงเป็นสัญญาณบิต 0/1 ออกสื่อกลาง',
      descRecv: 'รับสัญญาณบิต 0/1 จากสาย/Wi-Fi ประกอบกลับเป็น Frame ตรวจ MAC & FCS แล้วถอดหัวเฟรม'
    }
  ];

  var PORT_TASKS = [
    { id: 'ftp', service: 'FTP (File Transfer)', desc: 'โอนย้ายไฟล์ระหว่าง Client กับ Server (ช่องข้อมูล/คำสั่ง)', port: '20/21', transport: 'TCP' },
    { id: 'ssh', service: 'SSH (Secure Shell)', desc: 'รีโมตควบคุมเซิร์ฟเวอร์ CLI แบบเข้ารหัสปลอดภัย', port: '22', transport: 'TCP' },
    { id: 'telnet', service: 'Telnet', desc: 'รีโมตควบคุม CLI แบบไม่เข้ารหัส (ไม่ปลอดภัย)', port: '23', transport: 'TCP' },
    { id: 'smtp', service: 'SMTP (Mail Send)', desc: 'ส่งออกจดหมายอิเล็กทรอนิกส์ระหว่างเซิร์ฟเวอร์', port: '25', transport: 'TCP' },
    { id: 'dns', service: 'DNS (Domain Name)', desc: 'แปลงชื่อโดเมนเว็บไซต์ให้เป็นหมายเลข IP Address', port: '53', transport: 'UDP / TCP' },
    { id: 'dhcp', service: 'DHCP (Auto IP)', desc: 'แจก IP, Mask, Gateway, DNS อัตโนมัติ (Server/Client)', port: '67/68', transport: 'UDP' },
    { id: 'http', service: 'HTTP (Web)', desc: 'รับ-ส่งหน้าเว็บไซต์มาตรฐานแบบไม่เข้ารหัส', port: '80', transport: 'TCP' },
    { id: 'https', service: 'HTTPS (Secure Web)', desc: 'รับ-ส่งหน้าเว็บไซต์แบบเข้ารหัสปลอดภัยด้วย TLS/SSL', port: '443', transport: 'TCP' },
    { id: 'rdp', service: 'RDP (Remote Desktop)', desc: 'ควบคุมหน้าจอกราฟิกของเครื่อง Windows ระยะไกล', port: '3389', transport: 'TCP / UDP' }
  ];

  var PORT_OPTIONS = ['20/21', '22', '23', '25', '53', '67/68', '80', '443', '3389'];
  var TRANSPORT_OPTIONS = ['TCP', 'UDP', 'UDP / TCP', 'TCP / UDP'];

  var KNOWN_PORT_LOOKUP = {
    20: 'FTP Data (TCP) — ช่องส่งข้อมูลไฟล์',
    21: 'FTP Control (TCP) — ช่องส่งคำสั่งควบคุม FTP',
    22: 'SSH (TCP) — รีโมต CLI แบบเข้ารหัสปลอดภัย',
    23: 'Telnet (TCP) — รีโมต CLI แบบไม่เข้ารหัส',
    25: 'SMTP (TCP) — ส่งออกอีเมล',
    53: 'DNS (UDP/TCP) — แปลงชื่อโดเมนเป็น IP Address',
    67: 'DHCP Server (UDP) — ฝั่งเซิร์ฟเวอร์แจก IP อัตโนมัติ',
    68: 'DHCP Client (UDP) — ฝั่งไคลเอนต์ขอรับ IP อัตโนมัติ',
    80: 'HTTP (TCP) — เว็บไซต์มาตรฐานไม่เข้ารหัส',
    110: 'POP3 (TCP) — ดาวน์โหลดอีเมล',
    143: 'IMAP (TCP) — ซิงค์อีเมลกับเซิร์ฟเวอร์',
    443: 'HTTPS (TCP) — เว็บไซต์เข้ารหัส TLS/SSL',
    445: 'SMB (TCP) — แชร์ไฟล์และโฟลเดอร์บน Windows',
    1433: 'Microsoft SQL Server (TCP)',
    3306: 'MySQL / MariaDB Database (TCP)',
    3389: 'RDP (TCP/UDP) — Remote Desktop ของ Windows'
  };

  function mount(host, ctx) {
    injectStyles();

    var state = {
      activeTab: 'encap',
      scenIdx: 0,
      direction: 'send', // 'send' (0->3) or 'recv' (3->0)
      stepIdx: 0,        // 0..3 index in LAYERS
      playing: false,
      answersPort: {},
      answersTrans: {},
      checkedPorts: false
    };
    var timers = [];

    host.innerHTML = [
      '<div class="w07-lab" data-testid="w07-lab">',
      '  <div class="w07-tabs" role="tablist">',
      '    <button type="button" class="w07-tab active" data-tab="encap" role="tab" aria-selected="true">' + icon('layers') + ' <span>1. จำลองการห่อหุ้ม TCP/IP 4 ชั้น</span></button>',
      '    <button type="button" class="w07-tab" data-tab="ports" role="tab" aria-selected="false">' + icon('shield') + ' <span>2. จับคู่พอร์ต & TCP vs UDP</span></button>',
      '  </div>',
      '  <section class="w07-panel active" data-panel="encap">',
      '    <div class="w07-grid">',
      '      <div class="w07-card">',
      '        <div class="w07-card-head">',
      '          <h3 class="w07-card-title">' + icon('layers') + ' <span>TCP/IP 4-Layer Encapsulation Animator</span></h3>',
      '          <span class="w07-badge" data-role="dir-badge">ฝั่งส่ง: บน → ล่าง</span>',
      '        </div>',
      '        <div class="w07-row" style="margin-bottom:10px;" data-role="scen-bar"></div>',
      '        <div class="w07-row">',
      '          <button type="button" class="w07-btn primary" data-action="play">' + icon('play') + ' <span>เล่นอัตโนมัติ</span></button>',
      '          <button type="button" class="w07-btn" data-action="next">' + icon('arrowRight') + ' <span>ขั้นถัดไป</span></button>',
      '          <button type="button" class="w07-btn" data-action="toggle-dir">สลับ Encap / De-encap</button>',
      '          <button type="button" class="w07-btn" data-action="reset">' + icon('refresh') + ' <span>เริ่มใหม่</span></button>',
      '        </div>',
      '        <div class="w07-stack" data-role="layer-stack"></div>',
      '      </div>',
      '      <div class="w07-card">',
      '        <div class="w07-card-head">',
      '          <h3 class="w07-card-title">ตัวตรวจโครงสร้าง Header & PDU สด</h3>',
      '          <span class="w07-badge accent" data-role="pdu-badge">PDU: Data</span>',
      '        </div>',
      '        <div class="w07-inspector" data-role="inspector"></div>',
      '      </div>',
      '    </div>',
      '  </section>',
      '  <section class="w07-panel" data-panel="ports">',
      '    <div class="w07-card">',
      '      <div class="w07-card-head">',
      '        <h3 class="w07-card-title">' + icon('shield') + ' <span>จับคู่หมายเลขพอร์ตยอดนิยม & โพรโทคอลขนส่ง (TCP vs UDP)</span></h3>',
      '        <span class="w07-badge" data-role="port-score">คะแนน: 0 / ' + PORT_TASKS.length + '</span>',
      '      </div>',
      '      <p style="margin:0 0 8px;color:var(--ink-muted);font-size:0.9rem;">เลือกหมายเลขพอร์ตมาตรฐานและโพรโทคอลชั้น Transport (TCP / UDP) ให้ตรงกับบริการเครือข่ายทั้ง 9 รายการ</p>',
      '      <div class="w07-table-wrap">',
      '        <table class="w07-table">',
      '          <thead><tr><th>บริการ / โพรโทคอล</th><th>หน้าที่การทำงาน</th><th>หมายเลขพอร์ต</th><th>Transport</th></tr></thead>',
      '          <tbody data-role="port-tbody"></tbody>',
      '        </table>',
      '      </div>',
      '      <div class="w07-row" style="margin-top:14px;">',
      '        <button type="button" class="w07-btn primary" data-action="check-ports">' + icon('check') + ' <span>ตรวจคำตอบ</span></button>',
      '        <button type="button" class="w07-btn accent" data-action="solve-ports">เฉลยทั้งหมด</button>',
      '        <button type="button" class="w07-btn" data-action="reset-ports">' + icon('refresh') + ' <span>ล้างคำตอบ</span></button>',
      '      </div>',
      '      <div class="w07-feedback" data-role="port-feedback">เลือกพอร์ตและโพรโทคอลขนส่งให้ครบแล้วกด "ตรวจคำตอบ"</div>',
      '    </div>',
      '    <div class="w07-card" style="margin-top:16px;">',
      '      <div class="w07-card-head">',
      '        <h3 class="w07-card-title">เครื่องมือจำแนกช่วงพอร์ต IANA (0 – 65535)</h3>',
      '        <span class="w07-badge amber">Well-Known • Registered • Dynamic</span>',
      '      </div>',
      '      <div class="w07-lookup-row">',
      '        <input type="number" class="w07-input" min="0" max="65535" value="443" data-role="port-lookup-input" aria-label="หมายเลขพอร์ต 0 ถึง 65535" placeholder="ใส่เลขพอร์ต 0-65535">',
      '        <div class="w07-feedback" style="margin-top:0;" data-role="port-lookup-out"></div>',
      '      </div>',
      '    </div>',
      '  </section>',
      '</div>'
    ].join('\n');

    var container = host.querySelector('.w07-lab');
    var scenBar = container.querySelector('[data-role="scen-bar"]');
    var layerStack = container.querySelector('[data-role="layer-stack"]');
    var inspectorEl = container.querySelector('[data-role="inspector"]');
    var dirBadge = container.querySelector('[data-role="dir-badge"]');
    var pduBadge = container.querySelector('[data-role="pdu-badge"]');
    var portTbody = container.querySelector('[data-role="port-tbody"]');
    var portScoreEl = container.querySelector('[data-role="port-score"]');
    var portFeedbackEl = container.querySelector('[data-role="port-feedback"]');
    var lookupInput = container.querySelector('[data-role="port-lookup-input"]');
    var lookupOut = container.querySelector('[data-role="port-lookup-out"]');

    function stopPlay() {
      timers.forEach(function (id) { global.clearTimeout(id); });
      timers = [];
      state.playing = false;
    }

    function getActiveDepth() {
      // Depth of headers currently attached: 0=Data, 1=+L4, 2=+L3, 3=+L2/L1
      return state.stepIdx;
    }

    function renderPduBoxes(depth, sc) {
      var html = [];
      if (depth >= 3) {
        html.push('<span class="w07-hdr mac"><span>MAC Header (L2)</span><span>' + escapeHtml(sc.srcMac) + ' → ' + escapeHtml(sc.dstMac) + '</span></span>');
      }
      if (depth >= 2) {
        html.push('<span class="w07-hdr ip"><span>IP Header (L3)</span><span>' + escapeHtml(sc.srcIp) + ' → ' + escapeHtml(sc.dstIp) + '</span></span>');
      }
      if (depth >= 1) {
        html.push('<span class="w07-hdr tcp"><span>' + escapeHtml(sc.proto) + ' Header (L4)</span><span>Port ' + escapeHtml(sc.srcPort) + ' → :' + escapeHtml(sc.dstPort) + '</span></span>');
      }
      html.push('<span class="w07-hdr data"><span>Payload (Data)</span><span>' + escapeHtml(sc.appData) + '</span></span>');
      if (depth >= 3) {
        html.push('<span class="w07-hdr fcs"><span>Trailer</span><span>FCS ' + escapeHtml(sc.fcs) + '</span></span>');
      }
      return '<div class="w07-pdu-visual">' + html.join('') + '</div>';
    }

    function renderEncap() {
      var sc = SCENARIOS[state.scenIdx];
      var layer = LAYERS[state.stepIdx];

      dirBadge.textContent = state.direction === 'send'
        ? 'Encapsulation (ฝั่งส่ง: ชั้น 4 → 1)'
        : 'De-encapsulation (ฝั่งรับ: ชั้น 1 → 4)';
      dirBadge.className = 'w07-badge ' + (state.direction === 'send' ? '' : 'amber');
      pduBadge.textContent = 'PDU: ' + layer.pdu;

      scenBar.innerHTML = SCENARIOS.map(function (s, i) {
        return '<button type="button" class="w07-btn' + (i === state.scenIdx ? ' active' : '') + '" data-scen="' + i + '">' + escapeHtml(s.label) + '</button>';
      }).join('');

      layerStack.innerHTML = LAYERS.map(function (l, i) {
        var isActive = i === state.stepIdx;
        var isDone = state.direction === 'send' ? i < state.stepIdx : i > state.stepIdx;
        var cls = 'w07-layer' + (isActive ? ' active' : '') + (isDone ? ' done' : '');
        var note = state.direction === 'send' ? l.descSend : l.descRecv;
        return [
          '<div class="' + cls + '" data-layer-idx="' + i + '" role="button" tabindex="0">',
          '  <div class="w07-layer-top">',
          '    <span class="w07-layer-name">ชั้น ' + escapeHtml(l.num) + ': ' + escapeHtml(l.name) + '</span>',
          '    <span class="w07-layer-osi">' + escapeHtml(l.osi) + ' • ' + escapeHtml(l.pdu) + '</span>',
          '  </div>',
          '  <div style="margin-top:4px;font-size:0.86rem;color:var(--ink-muted);">' + escapeHtml(note) + '</div>',
          isActive ? renderPduBoxes(i, sc) : '',
          (isActive && i === 3) ? '<div class="w07-bits">L1 Physical Signal (Bits): ' + escapeHtml(sc.bits) + ' ...</div>' : '',
          '</div>'
        ].join('');
      }).join('');

      var depth = getActiveDepth();
      var actionLabel = state.direction === 'send'
        ? (depth === 0 ? 'สร้างข้อมูล Application Payload' : depth === 1 ? 'ห่อหุ้มด้วย ' + sc.proto + ' Header (ระบุ Port)' : depth === 2 ? 'ห่อหุ้มด้วย IP Header (ระบุ IP ต้นทาง-ปลายทาง)' : 'ห่อหุ้มด้วย MAC Header + FCS และส่งเป็นสัญญาณบิต 0/1')
        : (depth === 3 ? 'รับบิตจากสาย/Wi-Fi ตรวจ MAC ปลายทาง & FCS' : depth === 2 ? 'แกะ MAC ออกแล้วตรวจ Destination IP' : depth === 1 ? 'แกะ IP ออกแล้วดู Port :' + sc.dstPort + ' เพื่อส่งเข้าแอป' : 'แกะทุก Header ครบแล้ว แสดงผลข้อมูลให้ผู้ใช้');

      inspectorEl.innerHTML = [
        '<div><span class="w07-badge success">' + escapeHtml(actionLabel) + '</span></div>',
        '<dl class="w07-kv">',
        '  <dt>ชั้นปัจจุบัน</dt><dd>TCP/IP ชั้น ' + escapeHtml(layer.num) + ' (' + escapeHtml(layer.name) + ')</dd>',
        '  <dt>เทียบเท่า OSI</dt><dd>' + escapeHtml(layer.osi) + '</dd>',
        '  <dt>หน่วยข้อมูล PDU</dt><dd>' + escapeHtml(layer.pdu) + '</dd>',
        '  <dt>Transport Mode</dt><dd>' + escapeHtml(sc.proto + ' — ' + sc.protoMode) + '</dd>',
        '  <dt>Port (L4)</dt><dd>' + (depth >= 1 ? escapeHtml(sc.srcPort + ' → :' + sc.dstPort) : 'ยังไม่ติดหัว Transport') + '</dd>',
        '  <dt>IP Address (L3)</dt><dd>' + (depth >= 2 ? escapeHtml(sc.srcIp + ' → ' + sc.dstIp) : 'ยังไม่ติดหัว IP') + '</dd>',
        '  <dt>MAC & FCS (L2)</dt><dd>' + (depth >= 3 ? escapeHtml(sc.srcMac + ' → ' + sc.dstMac + ' | FCS ' + sc.fcs) : 'ยังไม่ติดหัว Ethernet Frame') + '</dd>',
        '</dl>',
        '<div style="font-size:0.86rem;color:var(--ink-muted);border-top:1px solid var(--border);padding-top:10px;">',
        '  <strong style="color:var(--primary-ink);">มุมมองช่างเครือข่าย:</strong> อุปกรณ์ Switch อ่านถึงแค่ชั้น 1 (MAC Frame), Router อ่านถึงชั้น 2 (IP Packet), ส่วน Firewall/Server ตรวจสอบถึงชั้น 3–4 (Port และ Application)',
        '</div>'
      ].join('');
    }

    function runAutoPlay() {
      stopPlay();
      state.playing = true;
      var seq = state.direction === 'send' ? [0, 1, 2, 3] : [3, 2, 1, 0];
      seq.forEach(function (idx, step) {
        var t = global.setTimeout(function () {
          state.stepIdx = idx;
          renderEncap();
          if (step === seq.length - 1) state.playing = false;
        }, step * 950);
        timers.push(t);
      });
    }

    function renderPortsTable() {
      var correctCount = 0;
      portTbody.innerHTML = PORT_TASKS.map(function (item) {
        var uPort = state.answersPort[item.id] || '';
        var uTrans = state.answersTrans[item.id] || '';
        var isOk = state.checkedPorts && uPort === item.port && uTrans === item.transport;
        var isErr = state.checkedPorts && !isOk;
        if (isOk) correctCount += 1;

        var portOpts = '<option value="">-- เลือกพอร์ต --</option>' + PORT_OPTIONS.map(function (p) {
          return '<option value="' + escapeHtml(p) + '"' + (uPort === p ? ' selected' : '') + '>' + escapeHtml(p) + '</option>';
        }).join('');
        var transOpts = '<option value="">-- TCP/UDP --</option>' + TRANSPORT_OPTIONS.map(function (t) {
          return '<option value="' + escapeHtml(t) + '"' + (uTrans === t ? ' selected' : '') + '>' + escapeHtml(t) + '</option>';
        }).join('');

        return [
          '<tr class="' + (isOk ? 'ok' : isErr ? 'err' : '') + '">',
          '  <td><strong>' + escapeHtml(item.service) + '</strong></td>',
          '  <td style="color:var(--ink-muted);font-size:0.85rem;">' + escapeHtml(item.desc) + '</td>',
          '  <td><select class="w07-select" data-port-id="' + escapeHtml(item.id) + '" aria-label="พอร์ตของ ' + escapeHtml(item.service) + '">' + portOpts + '</select></td>',
          '  <td><select class="w07-select" data-trans-id="' + escapeHtml(item.id) + '" aria-label="โพรโทคอลของ ' + escapeHtml(item.service) + '">' + transOpts + '</select></td>',
          '</tr>'
        ].join('');
      }).join('');

      portScoreEl.textContent = 'คะแนน: ' + correctCount + ' / ' + PORT_TASKS.length;
      portScoreEl.className = 'w07-badge ' + (correctCount === PORT_TASKS.length ? 'success' : '');
    }

    function updatePortLookup() {
      var raw = lookupInput.value.trim();
      var num = parseInt(raw, 10);
      if (isNaN(num) || num < 0 || num > 65535) {
        lookupOut.className = 'w07-feedback err';
        lookupOut.textContent = 'กรุณากรอกหมายเลขพอร์ตระหว่าง 0 ถึง 65535';
        return;
      }
      var rangeName = num <= 1023
        ? 'Well-Known Ports (0 – 1023)'
        : num <= 49151
          ? 'Registered Ports (1024 – 49151)'
          : 'Dynamic / Private Ports (49152 – 65535)';
      var known = KNOWN_PORT_LOOKUP[num] || (num >= 49152
        ? 'พอร์ตชั่วคราวที่ OS สุ่มเปิดให้ฝั่ง Client เมื่อเชื่อมต่อเซิร์ฟเวอร์'
        : 'พอร์ตลงทะเบียน/ใช้งานเฉพาะแอปพลิเคชัน');
      lookupOut.className = 'w07-feedback ok';
      lookupOut.innerHTML = '<strong>Port ' + escapeHtml(String(num)) + '</strong> → กลุ่ม <strong>' + escapeHtml(rangeName) + '</strong><br>บริการ: ' + escapeHtml(known);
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

      var scenBtn = e.target.closest('[data-scen]');
      if (scenBtn) {
        stopPlay();
        state.scenIdx = parseInt(scenBtn.getAttribute('data-scen'), 10);
        renderEncap();
        return;
      }

      var layerEl = e.target.closest('[data-layer-idx]');
      if (layerEl) {
        stopPlay();
        state.stepIdx = parseInt(layerEl.getAttribute('data-layer-idx'), 10);
        renderEncap();
        return;
      }

      var actBtn = e.target.closest('[data-action]');
      if (!actBtn) return;
      var act = actBtn.getAttribute('data-action');
      if (act === 'play') {
        runAutoPlay();
      } else if (act === 'next') {
        stopPlay();
        if (state.direction === 'send') {
          state.stepIdx = (state.stepIdx + 1) % LAYERS.length;
        } else {
          state.stepIdx = (state.stepIdx - 1 + LAYERS.length) % LAYERS.length;
        }
        renderEncap();
      } else if (act === 'toggle-dir') {
        stopPlay();
        state.direction = state.direction === 'send' ? 'recv' : 'send';
        state.stepIdx = state.direction === 'send' ? 0 : 3;
        renderEncap();
      } else if (act === 'reset') {
        stopPlay();
        state.stepIdx = state.direction === 'send' ? 0 : 3;
        renderEncap();
      } else if (act === 'check-ports') {
        state.checkedPorts = true;
        renderPortsTable();
        var ok = PORT_TASKS.filter(function (it) {
          return state.answersPort[it.id] === it.port && state.answersTrans[it.id] === it.transport;
        }).length;
        if (ok === PORT_TASKS.length) {
          portFeedbackEl.className = 'w07-feedback ok';
          portFeedbackEl.textContent = 'ยอดเยี่ยม! จับคู่หมายเลขพอร์ตและโพรโทคอล TCP/UDP ถูกต้องครบทั้ง ' + PORT_TASKS.length + ' บริการ พร้อมลุยงานตรวจสอบ netstat -an หน้างานจริง!';
        } else {
          portFeedbackEl.className = 'w07-feedback err';
          portFeedbackEl.textContent = 'ถูกต้อง ' + ok + ' จาก ' + PORT_TASKS.length + ' ข้อ — ตรวจสอบแถวสีแดง (ทริค: DHCP ใช้ UDP 67/68, DNS ใช้ UDP/TCP 53, FTP ใช้ TCP 20/21, RDP ใช้ 3389)';
        }
      } else if (act === 'solve-ports') {
        PORT_TASKS.forEach(function (it) {
          state.answersPort[it.id] = it.port;
          state.answersTrans[it.id] = it.transport;
        });
        state.checkedPorts = true;
        renderPortsTable();
        portFeedbackEl.className = 'w07-feedback ok';
        portFeedbackEl.textContent = 'แสดงเฉลยครบทั้ง 9 พอร์ตมาตรฐานเรียบร้อยแล้ว ลองสังเกตความแตกต่างระหว่างบริการที่เน้นความครบถ้วน (TCP) กับความเร็ว/คำขอสั้น (UDP)';
      } else if (act === 'reset-ports') {
        state.answersPort = {};
        state.answersTrans = {};
        state.checkedPorts = false;
        renderPortsTable();
        portFeedbackEl.className = 'w07-feedback';
        portFeedbackEl.textContent = 'ล้างคำตอบแล้ว ลองจับคู่หมายเลขพอร์ตและโพรโทคอลขนส่งอีกครั้ง';
      }
    }

    function onChange(e) {
      var pSel = e.target.closest('[data-port-id]');
      if (pSel) {
        state.answersPort[pSel.getAttribute('data-port-id')] = pSel.value;
        state.checkedPorts = false;
        return;
      }
      var tSel = e.target.closest('[data-trans-id]');
      if (tSel) {
        state.answersTrans[tSel.getAttribute('data-trans-id')] = tSel.value;
        state.checkedPorts = false;
      }
    }

    function onKeydown(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        var layerEl = e.target.closest('[data-layer-idx]');
        if (layerEl) {
          e.preventDefault();
          stopPlay();
          state.stepIdx = parseInt(layerEl.getAttribute('data-layer-idx'), 10);
          renderEncap();
        }
      }
    }

    container.addEventListener('click', onClick);
    container.addEventListener('change', onChange);
    container.addEventListener('keydown', onKeydown);
    lookupInput.addEventListener('input', updatePortLookup);

    renderEncap();
    renderPortsTable();
    updatePortLookup();

    function unmount() {
      stopPlay();
      container.removeEventListener('click', onClick);
      container.removeEventListener('change', onChange);
      container.removeEventListener('keydown', onKeydown);
      lookupInput.removeEventListener('input', updatePortLookup);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  global.NetLab.labs.w07 = { mount: mount };
})(window);
