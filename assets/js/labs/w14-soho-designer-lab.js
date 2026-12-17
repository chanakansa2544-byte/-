/* ==========================================================================
   Week 14 Interactive Lab: SOHO Network Capacity & Cable Designer
                            + Cisco Packet Tracer Link-LED Troubleshooter
   Course: 21900-1005 เครือข่ายคอมพิวเตอร์ (ปวช.1)
   Owner: คุณ ชนกันต์ แสงขัติย์ (Chanakan)
   ========================================================================== */
(function (global) {
  'use strict';

  var NetLab = global.NetLab = global.NetLab || {};
  NetLab.labs = NetLab.labs || {};

  function esc(str) {
    if (NetLab && typeof NetLab.escapeHtml === 'function') {
      return NetLab.escapeHtml(str);
    }
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function icon(name, cls) {
    if (NetLab && NetLab.icons && typeof NetLab.icons.svg === 'function') {
      var rendered = NetLab.icons.svg(name, cls || 'nl-ico');
      if (rendered) return rendered;
    }
    var map = {
      sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
      network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4"/><path d="M5 16v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/>',
      alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
      cable: '<path d="M4 9h16"/><path d="M7 9V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/><path d="M9 13v5a3 3 0 0 0 6 0v-5"/><rect x="6" y="9" width="12" height="4" rx="1"/>',
      activity: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>'
    };
    var body = map[name] || '<circle cx="12" cy="12" r="9"/>';
    return '<svg class="' + esc(cls || 'nl-ico') + '" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  function injectStyles() {
    if (document.getElementById('w14-lab-style')) return;
    var style = document.createElement('style');
    style.id = 'w14-lab-style';
    style.textContent = [
      '.w14-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); min-width: 0; }',
      '.w14-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w14-tab { min-height: 44px; padding: 10px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-family: var(--font-sans); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: background 200ms, color 200ms, border-color 200ms; }',
      '.w14-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w14-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w14-panel { display: none; min-width: 0; }',
      '.w14-panel.active { display: block; }',
      '.w14-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 16px; align-items: start; }',
      '.w14-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w14-card-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }',
      '.w14-card-title { margin: 0; font-size: 1.08rem; font-weight: 700; color: var(--ink); display: inline-flex; align-items: center; gap: 8px; }',
      '.w14-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; background: var(--primary-soft); color: var(--primary-ink); border: 1px solid var(--border); }',
      '.w14-badge.accent { background: var(--accent-soft); color: var(--accent-ink); }',
      '.w14-badge.amber { background: var(--amber-soft); color: var(--amber-ink); }',
      '.w14-badge.success { background: var(--success-soft); color: var(--success-ink); }',
      '.w14-badge.danger { background: var(--danger-soft); color: var(--danger-ink); }',
      '.w14-presets { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }',
      '.w14-btn { min-height: 44px; padding: 9px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 7px; transition: border-color 200ms, transform 180ms var(--ease-out-expo), background 200ms; }',
      '.w14-btn:hover { border-color: var(--primary); transform: translateY(-1px); }',
      '.w14-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w14-btn.accent { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w14-btn.sm { min-height: 38px; padding: 6px 12px; font-size: 0.84rem; }',
      '.w14-field-list { display: flex; flex-direction: column; gap: 12px; }',
      '.w14-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }',
      '.w14-field-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 0.9rem; font-weight: 600; color: var(--ink); }',
      '.w14-val-pill { font-family: var(--font-mono); font-size: 0.86rem; font-weight: 700; padding: 2px 9px; border-radius: var(--radius-pill); background: var(--primary-soft); color: var(--primary-ink); }',
      '.w14-input-row { display: grid; grid-template-columns: 1fr 84px; gap: 10px; align-items: center; }',
      '.w14-range { width: 100%; accent-color: var(--primary); cursor: pointer; }',
      '.w14-num, .w14-select { min-height: 40px; width: 100%; min-width: 0; padding: 7px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink); font-family: var(--font-mono); font-size: 0.92rem; font-weight: 700; }',
      '.w14-select { font-family: var(--font-sans); font-weight: 600; }',
      '.w14-num:focus, .w14-select:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',
      '.w14-kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 14px; }',
      '.w14-kpi { padding: 12px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); min-width: 0; }',
      '.w14-kpi-label { font-size: 0.78rem; color: var(--ink-muted); font-weight: 600; margin-bottom: 4px; }',
      '.w14-kpi-value { font-family: var(--font-mono); font-size: 1.25rem; font-weight: 700; color: var(--primary-ink); }',
      '.w14-kpi-sub { font-size: 0.76rem; color: var(--ink-subtle); margin-top: 2px; }',
      '.w14-meter-wrap { margin: 12px 0; }',
      '.w14-meter-bar { height: 14px; border-radius: var(--radius-pill); background: var(--surface-muted); border: 1px solid var(--border); overflow: hidden; display: flex; }',
      '.w14-meter-used { background: var(--primary); transition: width 260ms var(--ease-out-expo); }',
      '.w14-meter-spare { background: var(--amber); transition: width 260ms var(--ease-out-expo); }',
      '.w14-meter-legend { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 6px; font-size: 0.8rem; color: var(--ink-muted); }',
      '.w14-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 5px; vertical-align: middle; }',
      '.w14-alert { padding: 12px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); margin: 12px 0; font-size: 0.9rem; line-height: 1.55; }',
      '.w14-alert.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w14-alert.danger { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '.w14-alert.amber { background: var(--amber-soft); border-color: var(--amber); color: var(--amber-ink); }',
      '.w14-bom-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 12px; }',
      '.w14-bom-item { padding: 12px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); min-width: 0; }',
      '.w14-bom-k { font-size: 0.78rem; font-weight: 700; color: var(--accent-ink); text-transform: uppercase; letter-spacing: 0.02em; }',
      '.w14-bom-v { font-size: 0.94rem; font-weight: 700; color: var(--ink); margin-top: 4px; }',
      '.w14-bom-n { font-size: 0.82rem; color: var(--ink-muted); margin-top: 4px; line-height: 1.45; }',
      '.w14-led-legend { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 16px; }',
      '.w14-led-card { padding: 12px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); font-size: 0.84rem; line-height: 1.45; min-width: 0; }',
      '.w14-led-title { font-weight: 700; color: var(--ink); display: flex; align-items: center; gap: 7px; margin-bottom: 5px; }',
      '.w14-tri-green { width: 0; height: 0; border-left: 7px solid transparent; border-right: 7px solid transparent; border-bottom: 12px solid var(--success); display: inline-block; flex-shrink: 0; }',
      '.w14-tri-red { width: 0; height: 0; border-left: 7px solid transparent; border-right: 7px solid transparent; border-bottom: 12px solid var(--danger); display: inline-block; flex-shrink: 0; }',
      '.w14-cir-amber { width: 12px; height: 12px; border-radius: 50%; background: var(--amber); display: inline-block; flex-shrink: 0; animation: w14-blink 1.2s infinite; }',
      '.w14-clock-badge { width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--danger); color: var(--danger-ink); font-size: 0.65rem; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }',
      '@keyframes w14-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }',
      '.w14-case-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }',
      '.w14-case-tab { min-height: 40px; padding: 7px 14px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600; cursor: pointer; }',
      '.w14-case-tab.active { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w14-case-tab.solved { border-color: var(--success); }',
      '.w14-diagram-box { background: var(--terminal-bg); border: 1px solid var(--terminal-border); border-radius: var(--radius-lg); padding: 14px; margin: 12px 0; overflow-x: auto; }',
      '.w14-diagram-svg { width: 100%; min-width: 280px; max-width: 640px; height: auto; display: block; margin: 0 auto; }',
      '.w14-opt-list { display: flex; flex-direction: column; gap: 8px; margin-top: 12px; }',
      '.w14-opt-btn { width: 100%; min-height: 44px; padding: 10px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; text-align: left; cursor: pointer; line-height: 1.45; transition: border-color 180ms, background 180ms; }',
      '.w14-opt-btn:hover { border-color: var(--primary); }',
      '.w14-opt-btn.selected { background: var(--primary-soft); border-color: var(--primary); color: var(--primary-ink); }',
      '.w14-opt-btn.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w14-opt-btn.err { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '.w14-cli-box { margin-top: 10px; padding: 10px 12px; border-radius: var(--radius-md); background: var(--terminal-bg); color: var(--terminal-accent); font-family: var(--font-mono); font-size: 0.84rem; border: 1px solid var(--terminal-border); overflow-x: auto; white-space: pre-wrap; }',
      '@media (max-width: 900px) { .w14-grid { grid-template-columns: 1fr; } .w14-led-legend { grid-template-columns: repeat(2, 1fr); } }',
      '@media (max-width: 768px) { .w14-grid { grid-template-columns: 1fr; } .w14-kpi-grid { grid-template-columns: 1fr; } .w14-bom-grid { grid-template-columns: 1fr; } .w14-led-legend { grid-template-columns: 1fr; } .w14-card { padding: 14px; } .w14-input-row { grid-template-columns: 1fr 72px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var PRESETS = [
    { id: 'cafe', label: 'ร้านกาแฟ (6 จุด / 35 ม.)', pcs: 3, printers: 2, aps: 1, dist: 35, vlan: 'no' },
    { id: 'slide', label: 'ออฟฟิศใหม่โจทย์สไลด์ (15 จุด / 125 ม.)', pcs: 10, printers: 3, aps: 2, dist: 125, vlan: 'yes' },
    { id: 'office24', label: 'สำนักงาน 2 แผนก (22 จุด / 65 ม.)', pcs: 16, printers: 4, aps: 2, dist: 65, vlan: 'yes' },
    { id: 'campus', label: 'เชื่อมตึกโกดัง (30 จุด / 280 ม.)', pcs: 22, printers: 5, aps: 3, dist: 280, vlan: 'yes' }
  ];

  var LED_CASES = [
    {
      id: 'c1',
      label: 'เคส 1: Router ↔ Switch',
      title: 'ต่อสาย Copper Straight-Through จาก Router0 (G0/0) เข้า Switch0 (G0/1) แล้วไฟเป็นสามเหลี่ยมสีแดงทั้ง 2 ฝั่ง',
      leftDev: 'Router0 (2911)',
      leftPort: 'G0/0',
      rightDev: 'Switch0 (2960)',
      rightPort: 'G0/1',
      cableLabel: 'Copper Straight-Through (เส้นทึบ)',
      cableStyle: 'solid',
      leftLed: 'red',
      rightLed: 'red',
      isClock: false,
      symptom: 'เสียบสายถูกชนิดแล้ว (ต่างชนิดกันใช้ Straight-Through) และเปิดไฟอุปกรณ์ครบ แต่สถานะลิงก์ยังคงเป็นสามเหลี่ยมสีแดงทั้งสองด้าน',
      options: [
        'พอร์ต Router ถูกปิดโดยค่าเริ่มต้น (Administratively Down) ต้องเข้า Interface G0/0 แล้วพิมพ์คำสั่ง no shutdown',
        'ต่อสายผิดชนิด ต้องเปลี่ยนเป็นสาย Copper Crossover',
        'Switch0 กำลังรอตรวจสอบ Spanning Tree ต้องรอ 30 วินาทีโดยไม่ต้องทำอะไร',
        'ต้องเพิ่มคำสั่ง clock rate 64000 บนพอร์ต GigabitEthernet 0/0'
      ],
      answerIdx: 0,
      cliFix: 'Router(config)# interface GigabitEthernet 0/0\nRouter(config-if)# ip address 192.168.1.1 255.255.255.0\nRouter(config-if)# no shutdown',
      explain: 'พอร์ตของ Cisco Router ทุกพอร์ตอยู่ในสถานะ Administratively Down โดยค่าเริ่มต้น (ต่างจาก Switch ที่เปิดอัตโนมัติ) ต้องพิมพ์คำสั่ง no shutdown เพื่อเปิดพอร์ตให้ไฟเปลี่ยนเป็นสีเขียว'
    },
    {
      id: 'c2',
      label: 'เคส 2: Switch ↔ PC (ส้มกะพริบ)',
      title: 'เพิ่งเสียบสายจาก Switch0 (Fa0/1) ไปยัง PC0 พบว่าฝั่ง PC เป็นสามเหลี่ยมเขียว แต่ฝั่ง Switch เป็นวงกลมสีส้มกะพริบ',
      leftDev: 'Switch0 (2960)',
      leftPort: 'Fa0/1',
      rightDev: 'PC0 (พนักงาน)',
      rightPort: 'Fa0',
      cableLabel: 'Copper Straight-Through (เส้นทึบ)',
      cableStyle: 'solid',
      leftLed: 'amber',
      rightLed: 'green',
      isClock: false,
      symptom: 'ลอง Ping ทันทีหลังเสียบสายแล้วไม่ผ่าน ทั้งที่ตั้ง IP ถูกต้องและฝั่ง PC0 ขึ้นสามเหลี่ยมสีเขียวแล้ว',
      options: [
        'สายแลนขาดในบางเส้น ต้องเปลี่ยนสายใหม่ทันที',
        'พอร์ต Switch กำลังตรวจสอบลูปด้วย Spanning Tree Protocol (STP ~30 วินาที) ให้รอสักครู่หรือกด Fast Forward Time',
        'การ์ดแลนของ PC0 พัง ต้องเปลี่ยนเครื่องใหม่',
        'ต้องสั่ง no shutdown บนเครื่อง PC0 ก่อนใช้งาน'
      ],
      answerIdx: 1,
      cliFix: '! รอ ~30 วินาที หรือกดปุ่ม Fast Forward Time (Alt+D) ใน Packet Tracer\n! หรือเปิด PortFast บนพอร์ตปลายทาง:\nSwitch(config-if)# spanning-tree portfast',
      explain: 'ไฟวงกลมสีส้มกะพริบ (Blinking Amber) บนพอร์ต Cisco Switch หมายถึงพอร์ตกำลังผ่านสถานะ Listening/Learning ของ Spanning Tree Protocol (STP) ใช้เวลาประมาณ 30 วินาทีก่อนเปลี่ยนเป็นสีเขียว'
    },
    {
      id: 'c3',
      label: 'เคส 3: Switch ↔ Switch (ไฟแดง)',
      title: 'เชื่อมต่อ Switch0 (Fa0/24) กับ Switch1 (Fa0/24) รุ่นมาตรฐานที่ไม่มี Auto-MDIX ด้วยสาย Straight-Through แล้วไฟขึ้นสีแดง',
      leftDev: 'Switch0 (แผนกบัญชี)',
      leftPort: 'Fa0/24',
      rightDev: 'Switch1 (แผนก IT)',
      rightPort: 'Fa0/24',
      cableLabel: 'Copper Straight-Through (เส้นทึบ — ผิดชนิด!)',
      cableStyle: 'solid',
      leftLed: 'red',
      rightLed: 'red',
      isClock: false,
      symptom: 'สวิตช์ทั้งสองตัวเปิดไฟอยู่และพอร์ตไม่ถูก shutdown แต่ลิงก์เชื่อมต่อกันไม่ได้ ไฟขึ้นสามเหลี่ยมสีแดงทั้งคู่',
      options: [
        'ต้องตั้งค่า IP Address ให้พอร์ต Fa0/24 ของ Switch ทั้งสองฝั่งก่อน',
        'ต่ออุปกรณ์ชนิดเดียวกัน (Switch–Switch) ด้วยสายผิดชนิด ต้องเปลี่ยนเป็นสาย Copper Crossover (เส้นประ)',
        'ต้องเปลี่ยนไปใช้สาย Serial DCE ที่มีรูปนาฬิกา',
        'สาย Straight-Through ใช้ได้เฉพาะกับเครื่องพิมพ์เท่านั้น'
      ],
      answerIdx: 1,
      cliFix: '! ลบสาย Copper Straight-Through ออก\n! เลือกสาย Copper Crossover (เส้นประดำ) เชื่อม Switch0 Fa0/24 <-> Switch1 Fa0/24',
      explain: 'อุปกรณ์เครือข่ายชนิดเดียวกัน (Switch↔Switch, Router↔Router, PC↔PC) มีขา Tx/Rx ตรงกัน หากไม่มี Auto-MDIX ต้องใช้สาย Copper Crossover เพื่อไขว้คู่รับ-ส่งสัญญาณ'
    },
    {
      id: 'c4',
      label: 'เคส 4: Serial WAN (รูปนาฬิกา)',
      title: 'เชื่อม Router0 (S0/0/0 มีรูปนาฬิกา DCE) ไปยัง Router1 (S0/0/0 DTE) ด้วยสาย Serial WAN แต่ไฟเป็นสีแดง',
      leftDev: 'Router0 (DCE)',
      leftPort: 'S0/0/0',
      rightDev: 'Router1 (DTE)',
      rightPort: 'S0/0/0',
      cableLabel: 'Serial DCE (สายหยักสีแดง + สัญลักษณ์นาฬิกา)',
      cableStyle: 'serial',
      leftLed: 'red',
      rightLed: 'red',
      isClock: true,
      symptom: 'กำหนด IP Address บนพอร์ต Serial 0/0/0 ทั้งสองเครื่องแล้ว แต่ลิงก์ WAN ยังคงขึ้นสีแดงไม่เชื่อมต่อ',
      options: [
        'ฝั่ง DCE (ที่มีสัญลักษณ์นาฬิกา) ต้องกำหนดคำสั่ง clock rate (เช่น 64000) และต้องสั่ง no shutdown ครบทั้งสองฝั่ง',
        'ให้ถอดสาย Serial แล้วเปลี่ยนไปเสียบพอร์ต Console สีฟ้าแทน',
        'ต้องรอ 30 วินาทีให้ Spanning Tree ทำงานบนสาย Serial',
        'ต้องตั้งค่า SSID และรหัสผ่าน WPA3 ให้สาย Serial'
      ],
      answerIdx: 0,
      cliFix: 'Router0(config-if)# clock rate 64000\nRouter0(config-if)# no shutdown\nRouter1(config-if)# no shutdown',
      explain: 'การเชื่อมต่อ Serial WAN ใน Packet Tracer ฝั่งที่มีสัญลักษณ์นาฬิกา (DCE) ทำหน้าที่จ่ายสัญญาณนาฬิกาซิงโครไนซ์ จึงต้องกำหนด clock rate และเปิดพอร์ต no shutdown ทั้ง R0 และ R1'
    }
  ];

  function calcSwitchSpec(requiredPorts, needPoe, needVlan) {
    var standards = [8, 16, 24, 48];
    var chosen = 48;
    var count = 1;
    if (requiredPorts <= 48) {
      for (var i = 0; i < standards.length; i++) {
        if (standards[i] >= requiredPorts) {
          chosen = standards[i];
          break;
        }
      }
    } else {
      chosen = 48;
      count = Math.ceil(requiredPorts / 48);
    }
    var totalPorts = chosen * count;
    var managedLabel = (needVlan || requiredPorts > 16) ? 'Managed L2 Switch' : 'Unmanaged / Smart Switch';
    var poeLabel = needPoe ? ' + PoE (จ่ายไฟ AP/กล้อง IP)' : '';
    return {
      unitPorts: chosen,
      count: count,
      totalPorts: totalPorts,
      modelText: (count > 1 ? count + ' × ' : '') + chosen + '-Port Gigabit ' + managedLabel + poeLabel
    };
  }

  function renderLedSvg(c) {
    var leftColor = c.leftLed === 'green' ? '#10B981' : (c.leftLed === 'amber' ? '#F59E0B' : '#F43F5E');
    var rightColor = c.rightLed === 'green' ? '#10B981' : (c.rightLed === 'amber' ? '#F59E0B' : '#F43F5E');
    var lineDash = c.cableStyle === 'cross' ? '6 4' : 'none';
    var cablePath = c.cableStyle === 'serial'
      ? '<polyline points="175,70 250,70 265,58 280,82 295,58 310,82 325,70 425,70" fill="none" stroke="#F43F5E" stroke-width="3"/>'
      : '<line x1="175" y1="70" x2="425" y2="70" stroke="#94A3B8" stroke-width="3" stroke-dasharray="' + lineDash + '"/>';
    var leftShape = c.leftLed === 'amber'
      ? '<circle cx="195" cy="70" r="8" fill="' + leftColor + '"/>'
      : '<polygon points="188,78 202,70 188,62" fill="' + leftColor + '"/>';
    var rightShape = c.rightLed === 'amber'
      ? '<circle cx="405" cy="70" r="8" fill="' + rightColor + '"/>'
      : '<polygon points="412,78 398,70 412,62" fill="' + rightColor + '"/>';
    var clockIcon = c.isClock
      ? '<circle cx="222" cy="52" r="10" fill="#182438" stroke="#F43F5E" stroke-width="2"/><line x1="222" y1="52" x2="222" y2="46" stroke="#F8FAFC" stroke-width="1.6"/><line x1="222" y1="52" x2="227" y2="52" stroke="#F8FAFC" stroke-width="1.6"/><text x="222" y="37" fill="#FDA4AF" font-size="11" font-weight="700" text-anchor="middle">DCE Clock</text>'
      : '';

    return (
      '<svg class="w14-diagram-svg" viewBox="0 0 600 135" role="img" aria-label="' + esc(c.title) + '">' +
        '<rect x="20" y="34" width="155" height="72" rx="12" fill="#182438" stroke="#33486B" stroke-width="2"/>' +
        '<text x="97" y="64" fill="#F8FAFC" font-size="13" font-weight="700" text-anchor="middle">' + esc(c.leftDev) + '</text>' +
        '<text x="97" y="86" fill="#2DD4BF" font-size="12" font-family="monospace" text-anchor="middle">' + esc(c.leftPort) + '</text>' +
        '<rect x="425" y="34" width="155" height="72" rx="12" fill="#182438" stroke="#33486B" stroke-width="2"/>' +
        '<text x="502" y="64" fill="#F8FAFC" font-size="13" font-weight="700" text-anchor="middle">' + esc(c.rightDev) + '</text>' +
        '<text x="502" y="86" fill="#2DD4BF" font-size="12" font-family="monospace" text-anchor="middle">' + esc(c.rightPort) + '</text>' +
        cablePath +
        leftShape +
        rightShape +
        clockIcon +
        '<text x="300" y="114" fill="#CBD5E1" font-size="12" text-anchor="middle">' + esc(c.cableLabel) + '</text>' +
      '</svg>'
    );
  }

  function mount(host, ctx) {
    injectStyles();

    var state = {
      tab: 'designer',
      pcs: 10,
      printers: 3,
      aps: 2,
      dist: 125,
      vlan: 'yes',
      caseIdx: 0,
      answers: {},
      checked: {}
    };

    host.innerHTML =
      '<div class="w14-lab">' +
        '<div class="w14-tabs" role="tablist">' +
          '<button type="button" class="w14-tab active" data-w14-tab="designer" role="tab" aria-selected="true">' + icon('sliders') + '<span>1. ออกแบบความจุ SOHO & กฎสาย 100 ม.</span></button>' +
          '<button type="button" class="w14-tab" data-w14-tab="led" role="tab" aria-selected="false">' + icon('activity') + '<span>2. วิเคราะห์ไฟสถานะลิงก์ Packet Tracer (4 เคส)</span></button>' +
        '</div>' +

        '<section class="w14-panel active" data-w14-panel="designer">' +
          '<div class="w14-grid">' +
            '<div class="w14-card">' +
              '<div class="w14-card-head">' +
                '<h3 class="w14-card-title">' + icon('sliders') + '<span>ข้อมูลสำรวจหน้างาน (Needs Analysis)</span></h3>' +
                '<span class="w14-badge">กฎ 30% + 100 ม.</span>' +
              '</div>' +
              '<div class="w14-presets">' +
                PRESETS.map(function (p) {
                  return '<button type="button" class="w14-btn sm" data-w14-preset="' + esc(p.id) + '">' + esc(p.label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="w14-field-list">' +
                '<div class="w14-field">' +
                  '<div class="w14-field-top"><label for="w14-pcs">จำนวนเครื่อง PC ตั้งโต๊ะ (สาย LAN)</label><span class="w14-val-pill" id="w14-pcs-val">10 เครื่อง</span></div>' +
                  '<div class="w14-input-row">' +
                    '<input class="w14-range" type="range" min="1" max="50" value="10" data-w14-range="pcs"/>' +
                    '<input class="w14-num" id="w14-pcs" type="number" min="1" max="100" value="10" data-w14-num="pcs"/>' +
                  '</div>' +
                '</div>' +
                '<div class="w14-field">' +
                  '<div class="w14-field-top"><label for="w14-printers">เครื่องพิมพ์เครือข่าย / กล้อง IP (สาย LAN)</label><span class="w14-val-pill" id="w14-printers-val">3 จุด</span></div>' +
                  '<div class="w14-input-row">' +
                    '<input class="w14-range" type="range" min="0" max="20" value="3" data-w14-range="printers"/>' +
                    '<input class="w14-num" id="w14-printers" type="number" min="0" max="50" value="3" data-w14-num="printers"/>' +
                  '</div>' +
                '</div>' +
                '<div class="w14-field">' +
                  '<div class="w14-field-top"><label for="w14-aps">จุดติดตั้ง Access Point ไร้สาย (PoE)</label><span class="w14-val-pill" id="w14-aps-val">2 ตัว</span></div>' +
                  '<div class="w14-input-row">' +
                    '<input class="w14-range" type="range" min="0" max="12" value="2" data-w14-range="aps"/>' +
                    '<input class="w14-num" id="w14-aps" type="number" min="0" max="20" value="2" data-w14-num="aps"/>' +
                  '</div>' +
                '</div>' +
                '<div class="w14-field">' +
                  '<div class="w14-field-top"><label for="w14-dist">ระยะเดินสายไกลสุดจากตู้ Rack (เมตร)</label><span class="w14-val-pill" id="w14-dist-val">125 ม.</span></div>' +
                  '<div class="w14-input-row">' +
                    '<input class="w14-range" type="range" min="10" max="400" step="5" value="125" data-w14-range="dist"/>' +
                    '<input class="w14-num" id="w14-dist" type="number" min="5" max="2500" value="125" data-w14-num="dist"/>' +
                  '</div>' +
                '</div>' +
                '<div class="w14-field">' +
                  '<div class="w14-field-top"><label for="w14-vlan">ความต้องการแยกวงแผนก (VLAN / Guest Wi-Fi)</label></div>' +
                  '<select class="w14-select" id="w14-vlan">' +
                    '<option value="no">ไม่แยกแผนก (Flat SOHO LAN 1 วง)</option>' +
                    '<option value="yes" selected>ต้องการแยกแผนกด้วย VLAN (เช่น บัญชี / IT / Guest)</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +
            '</div>' +

            '<div class="w14-card" id="w14-result-card"></div>' +
          '</div>' +
        '</section>' +

        '<section class="w14-panel" data-w14-panel="led">' +
          '<div class="w14-card">' +
            '<div class="w14-card-head">' +
              '<h3 class="w14-card-title">' + icon('network') + '<span>คู่มือไฟสถานะลิงก์ Cisco Packet Tracer (Link-LED)</span></h3>' +
              '<span class="w14-badge accent" id="w14-led-score">แก้ได้ 0 / 4 เคส</span>' +
            '</div>' +
            '<div class="w14-led-legend">' +
              '<div class="w14-led-card"><div class="w14-led-title"><span class="w14-tri-green"></span>สามเหลี่ยมเขียว</div>ลิงก์ Up พร้อมรับส่งข้อมูลปกติ</div>' +
              '<div class="w14-led-card"><div class="w14-led-title"><span class="w14-cir-amber"></span>ส้มกะพริบ (Amber)</div>Switch กำลังตรวจ STP (~30 วิ) หรือ Negotiate</div>' +
              '<div class="w14-led-card"><div class="w14-led-title"><span class="w14-tri-red"></span>สามเหลี่ยมแดง</div>ลิงก์ Down: พอร์ต Router ปิดอยู่ หรือสายผิดชนิด</div>' +
              '<div class="w14-led-card"><div class="w14-led-title"><span class="w14-clock-badge">C</span>Serial + นาฬิกา</div>สาย WAN ฝั่ง DCE ต้องตั้ง clock rate + no shut</div>' +
            '</div>' +
            '<div class="w14-case-tabs" id="w14-case-tabs"></div>' +
            '<div id="w14-case-body"></div>' +
          '</div>' +
        '</section>' +
      '</div>';

    var root = host.querySelector('.w14-lab');
    var resultCard = host.querySelector('#w14-result-card');
    var caseTabsEl = host.querySelector('#w14-case-tabs');
    var caseBodyEl = host.querySelector('#w14-case-body');
    var ledScoreEl = host.querySelector('#w14-led-score');
    var vlanEl = host.querySelector('#w14-vlan');

    function syncInputs() {
      ['pcs', 'printers', 'aps', 'dist'].forEach(function (k) {
        var r = host.querySelector('[data-w14-range="' + k + '"]');
        var n = host.querySelector('[data-w14-num="' + k + '"]');
        var v = host.querySelector('#w14-' + k + '-val');
        if (r) r.value = Math.min(parseInt(r.max, 10), state[k]);
        if (n) n.value = state[k];
        if (v) {
          var unit = k === 'pcs' ? ' เครื่อง' : (k === 'printers' ? ' จุด' : (k === 'aps' ? ' ตัว' : ' ม.'));
          v.textContent = state[k] + unit;
        }
      });
      if (vlanEl) vlanEl.value = state.vlan;
    }

    function renderDesigner() {
      var wiredEndpoints = state.pcs + state.printers + state.aps;
      var usedWithUplink = wiredEndpoints + 1;
      var spareCount = Math.ceil(wiredEndpoints * 0.3);
      var requiredWithGrowth = Math.ceil(wiredEndpoints * 1.3) + 1;
      var needVlan = state.vlan === 'yes';
      var sw = calcSwitchSpec(requiredWithGrowth, state.aps > 0 || state.printers > 0, needVlan);
      var usedPct = Math.min(100, Math.round((usedWithUplink / sw.totalPorts) * 100));
      var sparePct = Math.min(100 - usedPct, Math.round((spareCount / sw.totalPorts) * 100));
      var over100 = state.dist > 100;
      var isEnterprise = wiredEndpoints > 25 || needVlan;

      var cableAlertHtml = over100
        ? '<div class="w14-alert danger"><strong>คำเตือนกฎ 100 เมตร!</strong> ระยะสาย <strong>' + esc(state.dist) + ' เมตร</strong> เกินขีดจำกัดมาตรฐานสายทองแดง UTP Cat5e/Cat6 (≤ 100 ม.) จะเกิดสัญญาณลดทอนและเน็ตหลุดบ่อย — <strong>แนวทางแก้:</strong> ' +
          (state.dist <= 2000
            ? 'เปลี่ยนเส้นเชื่อมระยะไกลเป็นสาย <strong>Fiber Optic Multi-Mode (MMF ระยะ 550 ม.–2 กม.)</strong> หรือวาง Distribution Switch กลางทาง'
            : 'เปลี่ยนเป็นสาย <strong>Fiber Optic Single-Mode (SMF ระยะ 10–40 กม.)</strong> สำหรับเชื่อมข้ามพื้นที่ไกล') +
          '</div>'
        : '<div class="w14-alert ok"><strong>ผ่านมาตรฐานระยะสาย ≤ 100 ม.!</strong> ระยะสายสูงสุด <strong>' + esc(state.dist) + ' เมตร</strong> ใช้สาย <strong>UTP Cat6 (1 Gbps)</strong> เดินเข้าแผง Patch Panel + ปลั๊กผนังได้เสถียรและคุ้มงบที่สุด</div>';

      var archBadge = isEnterprise
        ? '<span class="w14-badge accent">แนะนำ: แยก Router + Managed Switch</span>'
        : '<span class="w14-badge success">แนะนำ: SOHO LAN ขนาดกะทัดรัด</span>';

      var routerRec = isEnterprise
        ? 'Dedicated Router (เช่น Cisco 2911 / MikroTik)'
        : 'All-in-One SOHO Wireless Router';
      var routerNote = isEnterprise
        ? 'รองรับการแบ่ง VLAN หลายวงซับเน็ต (เช่น 192.168.10.0/24 และ .20.0/24) และขยายระบบได้เสถียรกว่า'
        : 'รวม Router + Switch + Wi-Fi ไว้เครื่องเดียว ประหยัดงบและตั้งค่าผ่านเว็บได้ง่าย (5–25 เครื่อง)';

      var cableRec = over100
        ? (state.dist <= 2000 ? 'UTP Cat6 (ในห้อง) + Fiber MMF (ช่วง ' + state.dist + ' ม.)' : 'UTP Cat6 (ในห้อง) + Fiber SMF (ช่วง ' + state.dist + ' ม.)')
        : 'UTP Cat6 แท้ + Patch Panel 24P + Patch Cord';
      var cableNote = over100
        ? 'ใช้สาย UTP Cat6 สำหรับโต๊ะทำงานใกล้ตู้ Rack (≤ 100 ม.) และใช้ Fiber Optic เชื่อมจุดที่เกิน 100 ม.'
        : 'เข้าสายด้านหลัง Patch Panel ด้วยเทคนิค IDC Punch-Down พร้อมติดป้าย Labeling ครบทุกจุด';

      var apRec = state.aps > 0
        ? state.aps + ' × Dual-Band Ceiling Access Point (Wi-Fi 6 / PoE)'
        : 'ไม่ใช้ Access Point แยก (ใช้งานผ่านสาย LAN ล้วน)';
      var apNote = state.aps > 0
        ? 'ติดเพดานจุดโถงกลางรับไฟผ่านสายแลน PoE ลดจุดอับสัญญาณหลังผนังปูน'
        : 'หากมีมือถือหรือโน้ตบุ๊กพนักงานในอนาคต ควรเผื่อพอร์ต PoE อย่างน้อย 1–2 พอร์ต';

      resultCard.innerHTML =
        '<div class="w14-card-head">' +
          '<h3 class="w14-card-title">' + icon('cable') + '<span>ผลคำนวณวิศวกรรม & แนะนำอุปกรณ์ (BOM)</span></h3>' +
          archBadge +
        '</div>' +
        '<div class="w14-kpi-grid">' +
          '<div class="w14-kpi">' +
            '<div class="w14-kpi-label">จุดต่อสายจริง (+1 Uplink)</div>' +
            '<div class="w14-kpi-value">' + esc(usedWithUplink) + ' พอร์ต</div>' +
            '<div class="w14-kpi-sub">' + esc(wiredEndpoints) + ' อุปกรณ์ + 1 ไป Router</div>' +
          '</div>' +
          '<div class="w14-kpi">' +
            '<div class="w14-kpi-label">ความจุรวมกฎเผื่อ ≥ 30%</div>' +
            '<div class="w14-kpi-value">' + esc(requiredWithGrowth) + ' พอร์ต</div>' +
            '<div class="w14-kpi-sub">เผื่อขยายตัวอีก +' + esc(spareCount) + ' พอร์ต</div>' +
          '</div>' +
          '<div class="w14-kpi">' +
            '<div class="w14-kpi-label">ขนาด Switch ที่ต้องเลือก</div>' +
            '<div class="w14-kpi-value">' + esc(sw.totalPorts) + ' พอร์ต</div>' +
            '<div class="w14-kpi-sub">เหลือพอร์ตว่าง ' + esc(sw.totalPorts - usedWithUplink) + ' พอร์ต</div>' +
          '</div>' +
        '</div>' +
        '<div class="w14-meter-wrap">' +
          '<div class="w14-meter-bar" role="img" aria-label="สัดส่วนการใช้พอร์ต Switch">' +
            '<div class="w14-meter-used" style="width:' + usedPct + '%"></div>' +
            '<div class="w14-meter-spare" style="width:' + sparePct + '%"></div>' +
          '</div>' +
          '<div class="w14-meter-legend">' +
            '<span><i class="w14-dot" style="background:var(--primary)"></i>ใช้งานทันที ' + esc(usedWithUplink) + ' พอร์ต (' + esc(usedPct) + '%)</span>' +
            '<span><i class="w14-dot" style="background:var(--amber)"></i>โควตาเผื่อโต 30% (+' + esc(spareCount) + ' พอร์ต)</span>' +
          '</div>' +
        '</div>' +
        cableAlertHtml +
        '<div class="w14-bom-grid">' +
          '<div class="w14-bom-item"><div class="w14-bom-k">1. Gateway Router</div><div class="w14-bom-v">' + esc(routerRec) + '</div><div class="w14-bom-n">' + esc(routerNote) + '</div></div>' +
          '<div class="w14-bom-item"><div class="w14-bom-k">2. Network Switch</div><div class="w14-bom-v">' + esc(sw.modelText) + '</div><div class="w14-bom-n">ผ่านเกณฑ์เผื่อพอร์ต ≥ 30% ไม่ต้องซื้อเปลี่ยนใหม่เมื่อรับพนักงานเพิ่ม</div></div>' +
          '<div class="w14-bom-item"><div class="w14-bom-k">3. สื่อกลางและตู้ Rack</div><div class="w14-bom-v">' + esc(cableRec) + '</div><div class="w14-bom-n">' + esc(cableNote) + '</div></div>' +
          '<div class="w14-bom-item"><div class="w14-bom-k">4. เครือข่ายไร้สาย (AP)</div><div class="w14-bom-v">' + esc(apRec) + '</div><div class="w14-bom-n">' + esc(apNote) + '</div></div>' +
        '</div>';
    }

    function updateLedScore() {
      var solved = 0;
      LED_CASES.forEach(function (c) {
        if (state.checked[c.id] && state.answers[c.id] === c.answerIdx) solved++;
      });
      ledScoreEl.textContent = 'แก้ได้ ' + solved + ' / ' + LED_CASES.length + ' เคส';
      ledScoreEl.className = 'w14-badge ' + (solved === LED_CASES.length ? 'success' : 'accent');
    }

    function renderLedTroubleshooter() {
      caseTabsEl.innerHTML = LED_CASES.map(function (c, idx) {
        var isSolved = state.checked[c.id] && state.answers[c.id] === c.answerIdx;
        var cls = 'w14-case-tab' + (idx === state.caseIdx ? ' active' : '') + (isSolved ? ' solved' : '');
        return '<button type="button" class="' + cls + '" data-w14-case="' + idx + '">' + (isSolved ? '✓ ' : '') + esc(c.label) + '</button>';
      }).join('');

      var cur = LED_CASES[state.caseIdx];
      var picked = state.answers[cur.id];
      var isChecked = !!state.checked[cur.id];
      var isRight = isChecked && picked === cur.answerIdx;

      var optsHtml = cur.options.map(function (opt, i) {
        var cls = 'w14-opt-btn';
        if (isChecked) {
          if (i === cur.answerIdx) cls += ' ok';
          else if (i === picked) cls += ' err';
        } else if (i === picked) {
          cls += ' selected';
        }
        return '<button type="button" class="' + cls + '" data-w14-opt="' + i + '">' + esc((i + 1) + '. ' + opt) + '</button>';
      }).join('');

      var feedbackHtml = '';
      if (isChecked) {
        feedbackHtml =
          '<div class="w14-alert ' + (isRight ? 'ok' : 'danger') + '">' +
            '<strong>' + (isRight ? 'วิเคราะห์ถูกต้อง!' : 'ยังไม่ตรงจุด — ลองดูคำอธิบายด้านล่าง:') + '</strong> ' + esc(cur.explain) +
            '<div class="w14-cli-box">' + esc(cur.cliFix) + '</div>' +
          '</div>';
      }

      caseBodyEl.innerHTML =
        '<h4 style="margin:0 0 6px;font-size:1rem;color:var(--ink);">' + esc(cur.title) + '</h4>' +
        '<p style="margin:0 0 10px;font-size:0.9rem;color:var(--ink-muted);line-height:1.55;">' + esc(cur.symptom) + '</p>' +
        '<div class="w14-diagram-box">' + renderLedSvg(cur) + '</div>' +
        '<div class="w14-opt-list">' + optsHtml + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">' +
          '<button type="button" class="w14-btn primary" data-w14-check-case="1">' + icon('check') + '<span>ตรวจการวิเคราะห์</span></button>' +
          '<button type="button" class="w14-btn" data-w14-reset-cases="1">' + icon('refresh') + '<span>รีเซ็ตทั้งหมด</span></button>' +
        '</div>' +
        feedbackHtml;

      updateLedScore();
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-w14-tab]');
      if (tabBtn) {
        state.tab = tabBtn.getAttribute('data-w14-tab');
        var tabs = root.querySelectorAll('[data-w14-tab]');
        var panels = root.querySelectorAll('[data-w14-panel]');
        for (var i = 0; i < tabs.length; i++) {
          var active = tabs[i].getAttribute('data-w14-tab') === state.tab;
          tabs[i].classList.toggle('active', active);
          tabs[i].setAttribute('aria-selected', active ? 'true' : 'false');
        }
        for (var j = 0; j < panels.length; j++) {
          panels[j].classList.toggle('active', panels[j].getAttribute('data-w14-panel') === state.tab);
        }
        return;
      }

      var presetBtn = e.target.closest('[data-w14-preset]');
      if (presetBtn) {
        var pid = presetBtn.getAttribute('data-w14-preset');
        for (var p = 0; p < PRESETS.length; p++) {
          if (PRESETS[p].id === pid) {
            state.pcs = PRESETS[p].pcs;
            state.printers = PRESETS[p].printers;
            state.aps = PRESETS[p].aps;
            state.dist = PRESETS[p].dist;
            state.vlan = PRESETS[p].vlan;
            syncInputs();
            renderDesigner();
            break;
          }
        }
        return;
      }

      var caseBtn = e.target.closest('[data-w14-case]');
      if (caseBtn) {
        state.caseIdx = parseInt(caseBtn.getAttribute('data-w14-case'), 10) || 0;
        renderLedTroubleshooter();
        return;
      }

      var optBtn = e.target.closest('[data-w14-opt]');
      if (optBtn) {
        var cur = LED_CASES[state.caseIdx];
        state.answers[cur.id] = parseInt(optBtn.getAttribute('data-w14-opt'), 10);
        state.checked[cur.id] = false;
        renderLedTroubleshooter();
        return;
      }

      if (e.target.closest('[data-w14-check-case]')) {
        var curCase = LED_CASES[state.caseIdx];
        if (typeof state.answers[curCase.id] !== 'number') {
          var notice = caseBodyEl.querySelector('.w14-alert');
          if (!notice) {
            var div = document.createElement('div');
            div.className = 'w14-alert amber';
            div.textContent = 'กรุณาเลือกสาเหตุและแนวทางแก้ไขด้านบนก่อนกดตรวจ';
            caseBodyEl.appendChild(div);
          }
          return;
        }
        state.checked[curCase.id] = true;
        renderLedTroubleshooter();
        return;
      }

      if (e.target.closest('[data-w14-reset-cases]')) {
        state.answers = {};
        state.checked = {};
        state.caseIdx = 0;
        renderLedTroubleshooter();
      }
    }

    function onInput(e) {
      var rk = e.target.getAttribute('data-w14-range');
      var nk = e.target.getAttribute('data-w14-num');
      var key = rk || nk;
      if (key) {
        var val = parseInt(e.target.value, 10);
        if (isNaN(val)) val = key === 'pcs' ? 1 : (key === 'dist' ? 10 : 0);
        if (key === 'pcs') val = Math.max(1, Math.min(100, val));
        if (key === 'printers') val = Math.max(0, Math.min(50, val));
        if (key === 'aps') val = Math.max(0, Math.min(20, val));
        if (key === 'dist') val = Math.max(5, Math.min(2500, val));
        state[key] = val;
        syncInputs();
        renderDesigner();
      }
    }

    function onChange(e) {
      if (e.target === vlanEl) {
        state.vlan = vlanEl.value;
        renderDesigner();
      }
    }

    root.addEventListener('click', onClick);
    root.addEventListener('input', onInput);
    root.addEventListener('change', onChange);

    syncInputs();
    renderDesigner();
    renderLedTroubleshooter();

    function unmount() {
      root.removeEventListener('click', onClick);
      root.removeEventListener('input', onInput);
      root.removeEventListener('change', onChange);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  NetLab.labs.w14 = { mount: mount };
})(window);
