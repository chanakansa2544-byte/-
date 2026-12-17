/* ==========================================================================
   Week 4 Interactive Lab: OSI 7-Layer Stack & PDU Builder + Media/Topology Advisor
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
      layers: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>',
      cable: '<path d="M4 9h16"/><path d="M7 9V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/><path d="M9 13v5a3 3 0 0 0 6 0v-5"/><rect x="6" y="9" width="12" height="4" rx="1"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
      play: '<polygon points="6 3 20 12 6 21 6 3"/>',
      arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>'
    };
    var body = map[name] || '<circle cx="12" cy="12" r="9"/>';
    return '<svg class="' + escapeHtml(cls || 'nl-ico') + '" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  function injectStyles() {
    if (document.getElementById('netlab-style-w04')) return;
    var style = document.createElement('style');
    style.id = 'netlab-style-w04';
    style.textContent = [
      '.w04-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); }',
      '.w04-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w04-tab { min-height: 44px; padding: 10px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-weight: 600; font-size: 0.95rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: transform 200ms var(--ease-out-expo), background 200ms, color 200ms, border-color 200ms; }',
      '.w04-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w04-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w04-panel { display: none; }',
      '.w04-panel.active { display: block; }',
      '.w04-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 16px; align-items: start; }',
      '.w04-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w04-card-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }',
      '.w04-card-title { margin: 0; font-size: 1.1rem; font-weight: 700; color: var(--ink); display: inline-flex; align-items: center; gap: 8px; }',
      '.w04-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; background: var(--primary-soft); color: var(--primary-ink); border: 1px solid var(--border); }',
      '.w04-badge.amber { background: var(--amber-soft); color: var(--amber-ink); }',
      '.w04-badge.success { background: var(--success-soft); color: var(--success-ink); }',
      '.w04-badge.danger { background: var(--danger-soft); color: var(--danger-ink); }',
      '.w04-btn { min-height: 44px; padding: 9px 16px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.92rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 7px; transition: transform 200ms var(--ease-out-expo), background 200ms, border-color 200ms; }',
      '.w04-btn:hover { border-color: var(--primary); transform: translateY(-1px); }',
      '.w04-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w04-btn.accent { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w04-btn.sm { min-height: 38px; padding: 6px 12px; font-size: 0.85rem; }',
      '.w04-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }',
      '.w04-layer-list { display: flex; flex-direction: column; gap: 8px; }',
      '.w04-layer-row { display: grid; grid-template-columns: 64px 1fr 1fr auto; gap: 10px; align-items: center; padding: 10px 12px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); transition: border-color 200ms, background 200ms; }',
      '.w04-layer-row.selected { border-color: var(--primary); background: var(--primary-soft); }',
      '.w04-layer-row.ok { border-color: var(--success); background: var(--success-soft); }',
      '.w04-layer-row.err { border-color: var(--danger); background: var(--danger-soft); }',
      '.w04-lnum { font-family: var(--font-mono); font-weight: 700; font-size: 0.95rem; color: var(--primary-ink); background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 6px 8px; text-align: center; cursor: pointer; }',
      '.w04-select, .w04-input { min-height: 40px; width: 100%; min-width: 0; padding: 7px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; }',
      '.w04-select:focus, .w04-input:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',
      '.w04-detail-box { padding: 14px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); }',
      '.w04-encap-track { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }',
      '.w04-encap-chip { padding: 6px 10px; border-radius: var(--radius-md); font-family: var(--font-mono); font-size: 0.8rem; font-weight: 700; border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); }',
      '.w04-encap-chip.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w04-feedback { margin-top: 12px; padding: 12px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); font-size: 0.92rem; line-height: 1.55; }',
      '.w04-feedback.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w04-feedback.err { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '.w04-scen-list { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }',
      '.w04-scen-btn { min-height: 40px; padding: 8px 13px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-size: 0.88rem; font-weight: 600; cursor: pointer; }',
      '.w04-scen-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w04-scen-btn.solved { border-color: var(--success); }',
      '.w04-choice-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 8px; margin-top: 8px; }',
      '.w04-choice-btn { min-height: 44px; padding: 8px 10px; border-radius: var(--radius-md); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-size: 0.88rem; font-weight: 600; cursor: pointer; text-align: center; }',
      '.w04-choice-btn.selected { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w04-calc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 10px; }',
      '@media (max-width: 900px) { .w04-grid { grid-template-columns: 1fr; } }',
      '@media (max-width: 640px) { .w04-layer-row { grid-template-columns: 1fr; gap: 6px; } .w04-calc-grid { grid-template-columns: 1fr; } .w04-card { padding: 14px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var OSI_LAYERS = [
    {
      num: 7, name: 'Application', pdu: 'Data', group: 'Software / Upper Layers',
      role: 'ติดต่อกับผู้ใช้และซอฟต์แวร์โดยตรง (เว็บ อีเมล โอนไฟล์)',
      protocols: 'HTTP, HTTPS, DNS, DHCP, FTP, SMTP',
      device: 'Web Browser / Mail Client / Server App'
    },
    {
      num: 6, name: 'Presentation', pdu: 'Data', group: 'Software / Upper Layers',
      role: 'แปลงรูปแบบข้อมูล เข้ารหัส (Encryption) และบีบอัดข้อมูล',
      protocols: 'SSL/TLS, JPEG, UTF-8, MP4',
      device: 'OS Codec / TLS Engine'
    },
    {
      num: 5, name: 'Session', pdu: 'Data', group: 'Software / Upper Layers',
      role: 'เปิด ควบคุม ตรวจสอบจุดค้าง และปิดเซสชันการสื่อสาร',
      protocols: 'NetBIOS, RPC, Session Token',
      device: 'Session Manager'
    },
    {
      num: 4, name: 'Transport', pdu: 'Segment', group: 'End-to-End Transport',
      role: 'แบ่งข้อมูลเป็นท่อน กำหนดหมายเลข Port และควบคุมความถูกต้อง',
      protocols: 'TCP (เชื่อถือได้), UDP (รวดเร็ว)',
      device: 'Host OS TCP/UDP Stack / Firewall'
    },
    {
      num: 3, name: 'Network', pdu: 'Packet', group: 'Hardware / Lower Layers',
      role: 'กำหนด Logical Address (IP) และเลือกเส้นทางข้ามเครือข่าย',
      protocols: 'IPv4, IPv6, ICMP, OSPF',
      device: 'Router (เราเตอร์) / Layer 3 Switch'
    },
    {
      num: 2, name: 'Data Link', pdu: 'Frame', group: 'Hardware / Lower Layers',
      role: 'กำหนด Physical Address (MAC) ตรวจจับ Error ภายใน LAN เดียวกัน',
      protocols: 'Ethernet (IEEE 802.3), Wi-Fi MAC (802.11), ARP',
      device: 'Switch (สวิตช์), Bridge, NIC'
    },
    {
      num: 1, name: 'Physical', pdu: 'Bits', group: 'Hardware / Lower Layers',
      role: 'แปลงบิต 0/1 เป็นสัญญาณไฟฟ้า แสง หรือคลื่นวิทยุส่งผ่านตัวกลาง',
      protocols: 'RJ-45, Cat6, Single/Multi-Mode Fiber, Radio Waves',
      device: 'Cable, Hub, Repeater, Transceiver'
    }
  ];

  var NAME_OPTIONS = ['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data Link', 'Physical'];
  var PDU_OPTIONS = ['Data', 'Segment', 'Packet', 'Frame', 'Bits'];

  var SCENARIOS = [
    {
      id: 's1',
      label: 'เคส 1: ห้องแล็บ 30 เครื่อง',
      title: 'เดินสาย LAN ห้องคอมพิวเตอร์ 30 เครื่อง (ระยะไม่เกิน 45 เมตร)',
      desc: 'โรงเรียนต้องการวางระบบเครือข่ายในห้องปฏิบัติการคอมพิวเตอร์ 30 เครื่อง ระยะสายจากโต๊ะถึงตู้ Switch กลางห้องไม่เกิน 45 เมตร ต้องการดูแลรักษาง่าย หากสายเครื่องใดขาดเครื่องอื่นต้องยังใช้งานได้ปกติ และประหยัดงบ',
      distance: '≤ 45 เมตร',
      emi: 'ต่ำ (ภายในอาคารปกติ)',
      mobility: 'ตั้งโต๊ะ (Fixed)',
      ansTopo: 'Star',
      ansMedia: 'UTP Cat6',
      explain: 'Star Topology ร่วมกับสาย UTP Cat6 เหมาะสมที่สุด เพราะระยะไม่เกิน 100 เมตร รองรับความเร็ว 1 Gbps ขึ้นไป ดูแลง่ายและหากสายเครื่องใดขาดจะไม่กระทบเครื่องอื่น'
    },
    {
      id: 's2',
      label: 'เคส 2: เชื่อมข้ามตึก 350 ม.',
      title: 'เชื่อมเครือข่ายตึกอำนวยการกับตึกช่าง (ระยะ 350 ม. มีสายไฟแรงสูง)',
      desc: 'ต้องการลากสายเชื่อมตู้ Rack ระหว่าง 2 อาคาร ห่างกัน 350 เมตร โดยแนวเดินสายต้องพาดผ่านใกล้แนวสายไฟแรงสูง (EMI สูง) และต้องการความเร็วสูงเสถียร',
      distance: '350 เมตร (> 100 ม.)',
      emi: 'สูงมาก (สายไฟแรงสูง)',
      mobility: 'เดินสายถาวรระหว่างอาคาร',
      ansTopo: 'Star',
      ansMedia: 'Fiber Optic',
      explain: 'ต้องใช้ Fiber Optic (Multi-Mode/Single-Mode) เพราะระยะ 350 ม. เกินขีดจำกัด 100 ม. ของสายทองแดง UTP และใยแก้วนำแสงส่งด้วยแสงจึงทนสัญญาณรบกวนแม่เหล็กไฟฟ้า (EMI) ได้ 100%'
    },
    {
      id: 's3',
      label: 'เคส 3: Wi-Fi ห้องสมุด',
      title: 'ให้บริการอินเทอร์เน็ตนักศึกษาถือโน้ตบุ๊ก/มือถือในห้องสมุด (รัศมี 40 ม.)',
      desc: 'นักศึกษานั่งอ่านหนังสือและเปลี่ยนที่นั่งบ่อย ไม่ต้องการเสียบสาย LAN อุปกรณ์หลักเป็นสมาร์ตโฟน แท็บเล็ต และโน้ตบุ๊กภายในชั้นเดียวกัน',
      distance: '30 – 40 เมตร',
      emi: 'ปานกลาง (ภายในอาคาร)',
      mobility: 'เคลื่อนที่ได้ (Mobile)',
      ansTopo: 'Star',
      ansMedia: 'Wi-Fi (802.11)',
      explain: 'สื่อกลางไร้สาย Wi-Fi (IEEE 802.11) เชื่อมผ่าน Access Point แบบ Star เข้ากับ Switch ตอบโจทย์ความคล่องตัวของอุปกรณ์พกพาในระยะ 30–100 เมตร'
    },
    {
      id: 's4',
      label: 'เคส 4: โรงงานมี EMI สูง',
      title: 'เดินสาย LAN ภายในโรงงานเครื่องจักร (ระยะ 60 ม. มีคลื่นรบกวนสูง)',
      desc: 'ต้องเดินสายจากตู้ Switch ไปยังเครื่องควบคุม CNC ภายในโรงงาน ระยะทาง 60 เมตร งบประมาณจำกัดกว่าไฟเบอร์ แต่รอบข้างมีมอเตอร์ไฟฟ้าและคลื่นแม่เหล็กไฟฟ้ารบกวนสูง',
      distance: '60 เมตร (< 100 ม.)',
      emi: 'สูง (มอเตอร์ไฟฟ้า)',
      mobility: 'ตั้งประจำจุด',
      ansTopo: 'Star',
      ansMedia: 'STP',
      explain: 'สาย STP (Shielded Twisted Pair) มีแผ่นฟอยล์โลหะหุ้มป้องกันคลื่น EMI ได้ดีกว่า UTP และยังใช้หัว RJ-45 ในระยะไม่เกิน 100 เมตรได้ประหยัดกว่า Fiber Optic'
    },
    {
      id: 's5',
      label: 'เคส 5: สำรองเส้นทางศูนย์ข้อมูล',
      title: 'เชื่อม Core Server สำคัญ 4 ตู้ให้มีเส้นทางสำรองทุกคู่เมื่อสายขาด',
      desc: 'ระบบ Data Center สำคัญระดับองค์กร ต้องการความทนทานสูงสุด หากสายเชื่อมต่อเส้นใดเส้นหนึ่งขาดต้องยังมีเส้นทางอื่นวิ่งแทนได้ทันทีโดยเชื่อมตรงทุกคู่ (ใช้ใยแก้วนำแสง)',
      distance: 'ภายใน Data Center',
      emi: 'ควบคุมสภาพแวดล้อม',
      mobility: 'ตู้ Rack ถาวร',
      ansTopo: 'Mesh',
      ansMedia: 'Fiber Optic',
      explain: 'Mesh Topology เชื่อมต่อสลับไขว้ระหว่างโหนดหลักทำให้มีเส้นทางสำรองสูงสุด ร่วมกับ Fiber Optic ที่ให้ความเร็วและความเสถียรสูงสุดสำหรับแกนหลัก'
    }
  ];

  var TOPO_OPTIONS = ['Star', 'Bus', 'Ring', 'Mesh'];
  var MEDIA_OPTIONS = ['UTP Cat6', 'STP', 'Coaxial', 'Fiber Optic', 'Wi-Fi (802.11)', 'Microwave', 'Infrared'];

  function mount(container, ctx) {
    injectStyles();

    var timers = [];
    function safeTimeout(fn, ms) {
      var id = window.setTimeout(function () {
        timers = timers.filter(function (t) { return t !== id; });
        fn();
      }, ms);
      timers.push(id);
      return id;
    }

    var state = {
      tab: 'osi',
      selectedLayer: 7,
      encapStep: 0, // 0..6 index in OSI_LAYERS
      userNames: { 7: '', 6: '', 5: '', 4: '', 3: '', 2: '', 1: '' },
      userPdus: { 7: '', 6: '', 5: '', 4: '', 3: '', 2: '', 1: '' },
      osiChecked: false,
      scenIdx: 0,
      pickedTopo: 'Star',
      pickedMedia: 'UTP Cat6',
      scenSolved: {},
      scenChecked: false
    };

    // Pre-fill 2 hints (L7 & L1) so students see format immediately while practicing the rest
    state.userNames[7] = 'Application';
    state.userPdus[7] = 'Data';
    state.userNames[1] = 'Physical';
    state.userPdus[1] = 'Bits';

    container.innerHTML = [
      '<div class="w04-lab" data-testid="w04-lab-root">',
      '  <div class="w04-tabs" role="tablist" aria-label="กิจกรรมสัปดาห์ที่ 4">',
      '    <button type="button" class="w04-tab active" role="tab" aria-selected="true" data-w04-tab="osi">' + icon('layers') + '<span>1. OSI 7-Layer Stack &amp; PDU Builder</span></button>',
      '    <button type="button" class="w04-tab" role="tab" aria-selected="false" data-w04-tab="media">' + icon('cable') + '<span>2. Media &amp; Topology Advisor</span></button>',
      '  </div>',
      '  <section class="w04-panel active" role="tabpanel" data-w04-panel="osi">',
      '    <div class="w04-grid">',
      '      <div class="w04-card">',
      '        <div class="w04-card-head">',
      '          <h3 class="w04-card-title">' + icon('layers') + '<span>เรียงชั้น OSI 7 Layers และจับคู่ PDU</span></h3>',
      '          <span class="w04-badge" data-testid="w04-osi-score">คะแนน 0 / 7 ชั้น</span>',
      '        </div>',
      '        <p style="margin:0 0 12px;font-size:0.9rem;color:var(--ink-muted);">เลือกชื่อชั้น (Layer 7 ลงมา 1) และหน่วยข้อมูล (PDU) ให้ถูกต้องครบทุกชั้น แล้วกดตรวจคำตอบ หรือคลิกปุ่ม <strong>L7–L1</strong> เพื่อดูหน้าที่และอุปกรณ์</p>',
      '        <div class="w04-layer-list" data-w04-osi-rows></div>',
      '        <div class="w04-row" style="margin-top:14px;">',
      '          <button type="button" class="w04-btn primary" data-testid="w04-check-osi">' + icon('check') + '<span>ตรวจคำตอบ OSI Stack &amp; PDU</span></button>',
      '          <button type="button" class="w04-btn" data-w04-action="solve-osi">เฉลยทั้งหมด</button>',
      '          <button type="button" class="w04-btn" data-w04-action="reset-osi">' + icon('refresh') + '<span>รีเซ็ต</span></button>',
      '        </div>',
      '        <div class="w04-feedback" data-testid="w04-osi-feedback">เลือกชื่อชั้นและ PDU ด้านบน แล้วกด <strong>ตรวจคำตอบ OSI Stack &amp; PDU</strong> เพื่อรับผลประเมิน</div>',
      '      </div>',
      '      <div class="w04-card">',
      '        <div class="w04-card-head">',
      '          <h3 class="w04-card-title">' + icon('play') + '<span>ตัวจำลองการห่อหุ้มข้อมูล (Encapsulation)</span></h3>',
      '          <span class="w04-badge amber" data-w04-pdu-badge>L7 • Data</span>',
      '        </div>',
      '        <div class="w04-detail-box" data-w04-layer-detail></div>',
      '        <div class="w04-row" style="margin-top:12px;">',
      '          <button type="button" class="w04-btn accent sm" data-w04-action="encap-prev">ขึ้น 1 ชั้น (Receiver)</button>',
      '          <button type="button" class="w04-btn primary sm" data-w04-action="encap-next">ห่อหุ้มลง 1 ชั้น (Sender)</button>',
      '          <button type="button" class="w04-btn sm" data-w04-action="encap-auto">เล่นอัตโนมัติ L7 → L1</button>',
      '        </div>',
      '        <div class="w04-encap-track" data-w04-encap-track></div>',
      '      </div>',
      '    </div>',
      '  </section>',
      '  <section class="w04-panel" role="tabpanel" data-w04-panel="media">',
      '    <div class="w04-grid">',
      '      <div class="w04-card">',
      '        <div class="w04-card-head">',
      '          <h3 class="w04-card-title">' + icon('shield') + '<span>ภารกิจวิเคราะห์หน้างาน (Topology &amp; Media)</span></h3>',
      '          <span class="w04-badge" data-testid="w04-advisor-score">ผ่านแล้ว 0 / 5 เคส</span>',
      '        </div>',
      '        <div class="w04-scen-list" data-w04-scen-list></div>',
      '        <div class="w04-detail-box" data-w04-scen-box></div>',
      '        <div style="margin-top:14px;">',
      '          <div style="font-weight:700;font-size:0.92rem;">1. เลือกโครงสร้างโทโพโลยี (Network Topology):</div>',
      '          <div class="w04-choice-grid" data-w04-topo-choices></div>',
      '        </div>',
      '        <div style="margin-top:14px;">',
      '          <div style="font-weight:700;font-size:0.92rem;">2. เลือกสื่อกลางนำสัญญาณ (Transmission Media):</div>',
      '          <div class="w04-choice-grid" data-w04-media-choices></div>',
      '        </div>',
      '        <div class="w04-row" style="margin-top:14px;">',
      '          <button type="button" class="w04-btn primary" data-testid="w04-check-advisor">' + icon('check') + '<span>ตรวจคำแนะนำหน้างาน</span></button>',
      '          <button type="button" class="w04-btn" data-w04-action="next-scen">เคสถัดไป ' + icon('arrowRight') + '</button>',
      '        </div>',
      '        <div class="w04-feedback" data-testid="w04-advisor-feedback">เลือก Topology และ Media ให้ตรงเงื่อนไขหน้างาน แล้วกด <strong>ตรวจคำแนะนำหน้างาน</strong></div>',
      '      </div>',
      '      <div class="w04-card">',
      '        <div class="w04-card-head">',
      '          <h3 class="w04-card-title">' + icon('wifi') + '<span>เครื่องคำนวณแนะนำสื่อกลางตามระยะทาง &amp; EMI</span></h3>',
      '        </div>',
      '        <p style="margin:0 0 10px;font-size:0.9rem;color:var(--ink-muted);">ลองปรับระยะทางและสภาพแวดล้อมเพื่อดูเกณฑ์ตัดสินใจจริงของช่างเครือข่าย (สไลด์ ส4 แผ่นที่ 7)</p>',
      '        <div class="w04-calc-grid">',
      '          <div>',
      '            <label for="w04DistInput" style="display:block;font-size:0.82rem;color:var(--ink-muted);margin-bottom:4px;">ระยะทาง (เมตร)</label>',
      '            <input id="w04DistInput" type="number" class="w04-input" min="1" max="50000" value="45">',
      '          </div>',
      '          <div>',
      '            <label for="w04EmiSelect" style="display:block;font-size:0.82rem;color:var(--ink-muted);margin-bottom:4px;">สัญญาณรบกวน EMI</label>',
      '            <select id="w04EmiSelect" class="w04-select"><option value="low">ต่ำ (ออฟฟิศ/ห้องเรียน)</option><option value="high">สูง (โรงงาน/ไฟแรงสูง)</option></select>',
      '          </div>',
      '          <div>',
      '            <label for="w04MobSelect" style="display:block;font-size:0.82rem;color:var(--ink-muted);margin-bottom:4px;">ลักษณะการใช้งาน</label>',
      '            <select id="w04MobSelect" class="w04-select"><option value="fixed">เดินสายถาวร</option><option value="mobile">เคลื่อนที่/พกพา</option></select>',
      '          </div>',
      '        </div>',
      '        <div class="w04-feedback" data-w04-calc-out style="margin-top:14px;"></div>',
      '      </div>',
      '    </div>',
      '  </section>',
      '</div>'
    ].join('\n');

    var rowsHost = container.querySelector('[data-w04-osi-rows]');
    var osiScoreEl = container.querySelector('[data-testid="w04-osi-score"]');
    var osiFeedbackEl = container.querySelector('[data-testid="w04-osi-feedback"]');
    var detailBoxEl = container.querySelector('[data-w04-layer-detail]');
    var pduBadgeEl = container.querySelector('[data-w04-pdu-badge]');
    var encapTrackEl = container.querySelector('[data-w04-encap-track]');

    var scenListEl = container.querySelector('[data-w04-scen-list]');
    var scenBoxEl = container.querySelector('[data-w04-scen-box]');
    var topoChoicesEl = container.querySelector('[data-w04-topo-choices]');
    var mediaChoicesEl = container.querySelector('[data-w04-media-choices]');
    var advisorScoreEl = container.querySelector('[data-testid="w04-advisor-score"]');
    var advisorFeedbackEl = container.querySelector('[data-testid="w04-advisor-feedback"]');

    var distInput = container.querySelector('#w04DistInput');
    var emiSelect = container.querySelector('#w04EmiSelect');
    var mobSelect = container.querySelector('#w04MobSelect');
    var calcOutEl = container.querySelector('[data-w04-calc-out]');

    function renderOsiRows() {
      var correctCount = 0;
      rowsHost.innerHTML = OSI_LAYERS.map(function (layer) {
        var uName = state.userNames[layer.num] || '';
        var uPdu = state.userPdus[layer.num] || '';
        var isRight = uName === layer.name && uPdu === layer.pdu;
        if (isRight) correctCount++;

        var rowCls = 'w04-layer-row';
        if (state.selectedLayer === layer.num) rowCls += ' selected';
        if (state.osiChecked) rowCls += isRight ? ' ok' : ' err';

        var nameOpts = '<option value="">-- เลือกชื่อชั้น --</option>' + NAME_OPTIONS.map(function (n) {
          return '<option value="' + escapeHtml(n) + '"' + (uName === n ? ' selected' : '') + '>' + escapeHtml(n) + '</option>';
        }).join('');
        var pduOpts = '<option value="">-- เลือก PDU --</option>' + PDU_OPTIONS.map(function (p) {
          return '<option value="' + escapeHtml(p) + '"' + (uPdu === p ? ' selected' : '') + '>' + escapeHtml(p) + '</option>';
        }).join('');

        return '<div class="' + rowCls + '" data-layer-row="' + layer.num + '">' +
          '<button type="button" class="w04-lnum" data-select-layer="' + layer.num + '" title="ดูรายละเอียดชั้น L' + layer.num + '">L' + layer.num + '</button>' +
          '<select class="w04-select" aria-label="ชื่อชั้น L' + layer.num + '" data-layer-name="' + layer.num + '">' + nameOpts + '</select>' +
          '<select class="w04-select" aria-label="PDU ชั้น L' + layer.num + '" data-layer-pdu="' + layer.num + '">' + pduOpts + '</select>' +
          '<span class="w04-badge ' + (state.osiChecked ? (isRight ? 'success' : 'danger') : '') + '">' +
            (state.osiChecked ? (isRight ? 'ถูกต้อง' : 'ตรวจอีกครั้ง') : escapeHtml(layer.group.split(' ')[0])) +
          '</span>' +
        '</div>';
      }).join('');

      osiScoreEl.textContent = 'คะแนน ' + correctCount + ' / 7 ชั้น';
      osiScoreEl.className = 'w04-badge ' + (correctCount === 7 ? 'success' : '');
    }

    function renderLayerDetail() {
      var layer = OSI_LAYERS.find(function (l) { return l.num === state.selectedLayer; }) || OSI_LAYERS[0];
      pduBadgeEl.textContent = 'L' + layer.num + ' • ' + layer.pdu;
      detailBoxEl.innerHTML = [
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">',
        '  <strong style="font-size:1.05rem;">Layer ' + layer.num + ': ' + escapeHtml(layer.name) + '</strong>',
        '  <span class="w04-badge">' + escapeHtml(layer.group) + '</span>',
        '</div>',
        '<div style="font-size:0.92rem;margin-bottom:8px;"><strong>หน้าที่หลัก:</strong> ' + escapeHtml(layer.role) + '</div>',
        '<div style="font-size:0.88rem;color:var(--ink-muted);margin-bottom:4px;"><strong>PDU (หน่วยข้อมูล):</strong> <span style="font-family:var(--font-mono);color:var(--primary-ink);font-weight:700;">' + escapeHtml(layer.pdu) + '</span></div>',
        '<div style="font-size:0.88rem;color:var(--ink-muted);margin-bottom:4px;"><strong>โพรโทคอล/มาตรฐาน:</strong> ' + escapeHtml(layer.protocols) + '</div>',
        '<div style="font-size:0.88rem;color:var(--ink-muted);"><strong>อุปกรณ์ที่ทำงานระดับนี้:</strong> ' + escapeHtml(layer.device) + '</div>'
      ].join('');

      encapTrackEl.innerHTML = OSI_LAYERS.map(function (l) {
        var active = l.num === state.selectedLayer ? ' active' : '';
        return '<button type="button" class="w04-encap-chip' + active + '" data-select-layer="' + l.num + '">L' + l.num + ': ' + escapeHtml(l.pdu) + '</button>';
      }).join('');
    }

    function checkOsi() {
      state.osiChecked = true;
      var wrong = [];
      OSI_LAYERS.forEach(function (l) {
        if (state.userNames[l.num] !== l.name || state.userPdus[l.num] !== l.pdu) {
          wrong.push('L' + l.num + ' (' + l.name + ' / ' + l.pdu + ')');
        }
      });
      renderOsiRows();
      if (wrong.length === 0) {
        osiFeedbackEl.className = 'w04-feedback ok';
        osiFeedbackEl.innerHTML = '<strong>ยอดเยี่ยม! ถูกต้องครบทั้ง 7 ชั้น (7/7)</strong> — คุณเข้าใจลำดับ L7 Application ลงมาถึง L1 Physical และ PDU (Data → Segment → Packet → Frame → Bits) ครบถ้วนแล้ว';
      } else {
        osiFeedbackEl.className = 'w04-feedback err';
        osiFeedbackEl.innerHTML = '<strong>ยังต้องปรับอีก ' + wrong.length + ' ชั้น:</strong> ตรวจสอบ L7–L5 ใช้ PDU เป็น <code>Data</code>, L4 Transport = <code>Segment</code>, L3 Network = <code>Packet</code>, L2 Data Link = <code>Frame</code>, L1 Physical = <code>Bits</code>';
      }
    }

    function renderScenario() {
      var solvedCount = Object.keys(state.scenSolved).filter(function (k) { return state.scenSolved[k]; }).length;
      advisorScoreEl.textContent = 'ผ่านแล้ว ' + solvedCount + ' / ' + SCENARIOS.length + ' เคส';
      advisorScoreEl.className = 'w04-badge ' + (solvedCount === SCENARIOS.length ? 'success' : '');

      scenListEl.innerHTML = SCENARIOS.map(function (sc, idx) {
        var cls = 'w04-scen-btn' + (idx === state.scenIdx ? ' active' : '') + (state.scenSolved[sc.id] ? ' solved' : '');
        return '<button type="button" class="' + cls + '" data-scen-idx="' + idx + '">' + escapeHtml(sc.label) + (state.scenSolved[sc.id] ? ' ✓' : '') + '</button>';
      }).join('');

      var cur = SCENARIOS[state.scenIdx];
      scenBoxEl.innerHTML = [
        '<div style="font-weight:700;font-size:1.02rem;margin-bottom:6px;">' + escapeHtml(cur.title) + '</div>',
        '<p style="margin:0 0 10px;font-size:0.92rem;color:var(--ink-muted);">' + escapeHtml(cur.desc) + '</p>',
        '<div class="w04-row">',
        '  <span class="w04-badge">ระยะทาง: ' + escapeHtml(cur.distance) + '</span>',
        '  <span class="w04-badge amber">EMI: ' + escapeHtml(cur.emi) + '</span>',
        '  <span class="w04-badge">การใช้งาน: ' + escapeHtml(cur.mobility) + '</span>',
        '</div>'
      ].join('');

      topoChoicesEl.innerHTML = TOPO_OPTIONS.map(function (t) {
        return '<button type="button" class="w04-choice-btn' + (state.pickedTopo === t ? ' selected' : '') + '" data-pick-topo="' + escapeHtml(t) + '">' + escapeHtml(t) + ' Topology</button>';
      }).join('');

      mediaChoicesEl.innerHTML = MEDIA_OPTIONS.map(function (m) {
        return '<button type="button" class="w04-choice-btn' + (state.pickedMedia === m ? ' selected' : '') + '" data-pick-media="' + escapeHtml(m) + '">' + escapeHtml(m) + '</button>';
      }).join('');
    }

    function checkAdvisor() {
      var cur = SCENARIOS[state.scenIdx];
      var topoOk = state.pickedTopo === cur.ansTopo;
      var mediaOk = state.pickedMedia === cur.ansMedia;
      state.scenChecked = true;

      if (topoOk && mediaOk) {
        state.scenSolved[cur.id] = true;
        advisorFeedbackEl.className = 'w04-feedback ok';
        advisorFeedbackEl.innerHTML = '<strong>เลือกถูกต้อง! (' + escapeHtml(cur.ansTopo) + ' + ' + escapeHtml(cur.ansMedia) + ')</strong><br>' + escapeHtml(cur.explain);
      } else {
        var hints = [];
        if (!topoOk) hints.push('โทโพโลยีที่เหมาะสมคือ <strong>' + escapeHtml(cur.ansTopo) + '</strong> (คุณเลือก ' + escapeHtml(state.pickedTopo) + ')');
        if (!mediaOk) hints.push('สื่อกลางที่เหมาะคือ <strong>' + escapeHtml(cur.ansMedia) + '</strong> (คุณเลือก ' + escapeHtml(state.pickedMedia) + ')');
        advisorFeedbackEl.className = 'w04-feedback err';
        advisorFeedbackEl.innerHTML = '<strong>ยังไม่ตรงตามเงื่อนไขหน้างาน:</strong> ' + hints.join(' และ ') + '<br><span style="color:var(--ink);">' + escapeHtml(cur.explain) + '</span>';
      }
      renderScenario();
    }

    function updateCalculator() {
      var dist = Math.max(1, parseInt(distInput.value, 10) || 45);
      var emi = emiSelect.value;
      var mob = mobSelect.value;
      var rec = '';
      var reason = '';

      if (mob === 'mobile') {
        if (dist <= 5) {
          rec = 'Infrared / Bluetooth (PAN)';
          reason = 'ระยะประชิด ≤ 5 ม. สำหรับอุปกรณ์พกพาหรือเซนเซอร์';
        } else if (dist <= 100) {
          rec = 'Wi-Fi (IEEE 802.11ax/ac) + Star AP';
          reason = 'อุปกรณ์เคลื่อนที่ภายในอาคารระยะ 10–100 ม. คล่องตัวสูงสุด';
        } else {
          rec = 'Cellular (4G/5G) หรือ Microwave Point-to-Point';
          reason = 'เกินรัศมี Wi-Fi มาตรฐาน ต้องใช้โครงข่ายคลื่นวิทยุระยะไกล';
        }
      } else if (dist > 100) {
        if (dist > 2000) {
          rec = 'Fiber Optic Single-Mode (หรือ Microwave หากลากสายไม่ได้)';
          reason = 'ระยะเกิน 2 กม. ต้องใช้ Single-Mode Fiber เพื่อลดการลดทอนสัญญาณ';
        } else {
          rec = 'Fiber Optic Multi-Mode';
          reason = 'ระยะ ' + dist + ' ม. เกินขีดจำกัด 100 ม. ของสายทองแดง UTP และกัน EMI ได้ 100%';
        }
      } else if (emi === 'high') {
        rec = 'STP (Shielded Twisted Pair) หรือ Fiber Optic';
        reason = 'ระยะ ≤ 100 ม. แต่มีคลื่นรบกวน EMI สูง จึงควรมีชีลด์ป้องกัน (STP) หรือใช้แสง (Fiber)';
      } else {
        rec = 'UTP Cat6 (Star Topology)';
        reason = 'ระยะ ' + dist + ' ม. (≤ 100 ม.) ในอาคารปกติ รองรับ 1–10 Gbps คุ้มค่าและบำรุงรักษาง่ายที่สุด';
      }

      calcOutEl.className = 'w04-feedback ok';
      calcOutEl.innerHTML = '<strong>คำแนะนำสื่อกลาง:</strong> ' + escapeHtml(rec) + '<br><span style="color:var(--ink);">เหตุผลทางวิศวกรรม: ' + escapeHtml(reason) + '</span>';
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-w04-tab]');
      if (tabBtn) {
        var target = tabBtn.getAttribute('data-w04-tab');
        state.tab = target;
        container.querySelectorAll('[data-w04-tab]').forEach(function (b) {
          var active = b.getAttribute('data-w04-tab') === target;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        container.querySelectorAll('[data-w04-panel]').forEach(function (p) {
          p.classList.toggle('active', p.getAttribute('data-w04-panel') === target);
        });
        return;
      }

      var selLayer = e.target.closest('[data-select-layer]');
      if (selLayer) {
        state.selectedLayer = parseInt(selLayer.getAttribute('data-select-layer'), 10);
        renderOsiRows();
        renderLayerDetail();
        return;
      }

      if (e.target.closest('[data-testid="w04-check-osi"]')) {
        checkOsi();
        return;
      }

      var act = e.target.closest('[data-w04-action]');
      if (act) {
        var a = act.getAttribute('data-w04-action');
        if (a === 'solve-osi') {
          OSI_LAYERS.forEach(function (l) {
            state.userNames[l.num] = l.name;
            state.userPdus[l.num] = l.pdu;
          });
          checkOsi();
        } else if (a === 'reset-osi') {
          state.osiChecked = false;
          OSI_LAYERS.forEach(function (l) {
            state.userNames[l.num] = (l.num === 7 || l.num === 1) ? l.name : '';
            state.userPdus[l.num] = (l.num === 7 || l.num === 1) ? l.pdu : '';
          });
          osiFeedbackEl.className = 'w04-feedback';
          osiFeedbackEl.innerHTML = 'รีเซ็ตแล้ว — เลือกชื่อชั้นและ PDU ด้านบน แล้วกด <strong>ตรวจคำตอบ OSI Stack &amp; PDU</strong>';
          renderOsiRows();
        } else if (a === 'encap-next') {
          state.selectedLayer = state.selectedLayer > 1 ? state.selectedLayer - 1 : 7;
          renderOsiRows();
          renderLayerDetail();
        } else if (a === 'encap-prev') {
          state.selectedLayer = state.selectedLayer < 7 ? state.selectedLayer + 1 : 1;
          renderOsiRows();
          renderLayerDetail();
        } else if (a === 'encap-auto') {
          [7, 6, 5, 4, 3, 2, 1].forEach(function (layerNum, idx) {
            safeTimeout(function () {
              state.selectedLayer = layerNum;
              renderOsiRows();
              renderLayerDetail();
            }, idx * 450);
          });
        } else if (a === 'next-scen') {
          state.scenIdx = (state.scenIdx + 1) % SCENARIOS.length;
          advisorFeedbackEl.className = 'w04-feedback';
          advisorFeedbackEl.textContent = 'เลือก Topology และ Media ให้ตรงกับเคสนี้ แล้วกดตรวจคำแนะนำ';
          renderScenario();
        }
        return;
      }

      var scenBtn = e.target.closest('[data-scen-idx]');
      if (scenBtn) {
        state.scenIdx = parseInt(scenBtn.getAttribute('data-scen-idx'), 10);
        advisorFeedbackEl.className = 'w04-feedback';
        advisorFeedbackEl.textContent = 'เลือก Topology และ Media ให้ตรงกับเคสนี้ แล้วกดตรวจคำแนะนำ';
        renderScenario();
        return;
      }

      var topoBtn = e.target.closest('[data-pick-topo]');
      if (topoBtn) {
        state.pickedTopo = topoBtn.getAttribute('data-pick-topo');
        renderScenario();
        return;
      }

      var mediaBtn = e.target.closest('[data-pick-media]');
      if (mediaBtn) {
        state.pickedMedia = mediaBtn.getAttribute('data-pick-media');
        renderScenario();
        return;
      }

      if (e.target.closest('[data-testid="w04-check-advisor"]')) {
        checkAdvisor();
      }
    }

    function onChange(e) {
      var nameSel = e.target.closest('[data-layer-name]');
      if (nameSel) {
        var ln = parseInt(nameSel.getAttribute('data-layer-name'), 10);
        state.userNames[ln] = nameSel.value;
        state.osiChecked = false;
        return;
      }
      var pduSel = e.target.closest('[data-layer-pdu]');
      if (pduSel) {
        var lp = parseInt(pduSel.getAttribute('data-layer-pdu'), 10);
        state.userPdus[lp] = pduSel.value;
        state.osiChecked = false;
        return;
      }
      if (e.target === distInput || e.target === emiSelect || e.target === mobSelect) {
        updateCalculator();
      }
    }

    container.addEventListener('click', onClick);
    container.addEventListener('change', onChange);
    distInput.addEventListener('input', updateCalculator);

    renderOsiRows();
    renderLayerDetail();
    renderScenario();
    updateCalculator();

    function unmount() {
      timers.forEach(function (id) { window.clearTimeout(id); });
      timers = [];
      container.removeEventListener('click', onClick);
      container.removeEventListener('change', onChange);
      distInput.removeEventListener('input', updateCalculator);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  window.NetLab.labs.w04 = { mount: mount };
})();
