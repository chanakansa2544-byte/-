/* ==========================================================================
   Week 6 Interactive Lab: Network Device Role & OSI Layer Matcher
   + Managed vs Unmanaged Switch Quiz
   + Wireless Access Point Config Simulator & Security Audit
   Course: 21900-1005 เครือข่ายคอมพิวเตอร์ (ปวช.1)
   Owner: คุณ ชนกันต์ แสงขัติย์ (Chanakan)
   ========================================================================== */
(function (global) {
  'use strict';

  var NetLab = global.NetLab = global.NetLab || {};
  NetLab.labs = NetLab.labs || {};

  function escapeHtml(str) {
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

  function injectStyles() {
    if (document.getElementById('w06-lab-style')) return;
    var style = document.createElement('style');
    style.id = 'w06-lab-style';
    style.textContent = [
      '.w06-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); min-width: 0; }',
      '.w06-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w06-tab { min-height: 44px; padding: 10px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-family: var(--font-sans); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }',
      '.w06-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w06-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w06-panel { display: none; }',
      '.w06-panel.active { display: flex; flex-direction: column; gap: 16px; }',
      '.w06-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w06-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }',
      '.w06-title { margin: 0; font-size: 1.08rem; font-weight: 700; color: var(--ink); }',
      '.w06-sub { margin: 0 0 12px; font-size: 0.9rem; color: var(--ink-muted); line-height: 1.6; }',
      '.w06-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; background: var(--primary-soft); color: var(--primary-ink); border: 1px solid var(--border); }',
      '.w06-badge.accent { background: var(--accent-soft); color: var(--accent-ink); }',
      '.w06-badge.success { background: var(--success-soft); color: var(--success-ink); }',
      '.w06-badge.danger { background: var(--danger-soft); color: var(--danger-ink); }',
      '.w06-badge.amber { background: var(--amber-soft); color: var(--amber-ink); }',
      '.w06-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }',
      '.w06-btn { min-height: 44px; padding: 9px 15px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }',
      '.w06-btn:hover { border-color: var(--primary); }',
      '.w06-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w06-btn.accent { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w06-btn.sm { min-height: 38px; padding: 6px 12px; font-size: 0.84rem; }',
      '.w06-btn.sel { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w06-dev-list { display: flex; flex-direction: column; gap: 10px; }',
      '.w06-dev-row { display: grid; grid-template-columns: 150px 120px 1fr; gap: 10px; align-items: center; padding: 12px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); min-width: 0; }',
      '.w06-dev-row.ok { border-color: var(--success); background: var(--success-soft); }',
      '.w06-dev-row.err { border-color: var(--danger); background: var(--danger-soft); }',
      '.w06-dev-name { font-weight: 700; font-size: 0.94rem; color: var(--primary-ink); background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 9px 10px; text-align: center; }',
      '.w06-select, .w06-input { min-height: 40px; width: 100%; min-width: 0; padding: 7px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink); font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600; box-sizing: border-box; }',
      '.w06-select:focus, .w06-input:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',
      '.w06-sw-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }',
      '.w06-sw-item { padding: 13px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); display: flex; flex-direction: column; gap: 8px; min-width: 0; }',
      '.w06-sw-item.ok { border-color: var(--success); background: var(--success-soft); }',
      '.w06-sw-item.err { border-color: var(--danger); background: var(--danger-soft); }',
      '.w06-ap-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 16px; align-items: start; }',
      '.w06-ap-form { display: flex; flex-direction: column; gap: 12px; padding: 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); min-width: 0; }',
      '.w06-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; }',
      '.w06-label { font-size: 0.86rem; font-weight: 700; color: var(--ink); }',
      '.w06-audit { display: flex; flex-direction: column; gap: 10px; padding: 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); min-width: 0; }',
      '.w06-meter-row { display: flex; flex-direction: column; gap: 4px; }',
      '.w06-meter-lbl { display: flex; justify-content: space-between; font-size: 0.82rem; font-weight: 700; color: var(--ink); }',
      '.w06-meter-bar { height: 10px; border-radius: var(--radius-pill); background: var(--surface); border: 1px solid var(--border); overflow: hidden; }',
      '.w06-meter-fill { height: 100%; border-radius: var(--radius-pill); transition: width 220ms; }',
      '.w06-meter-fill.primary { background: var(--primary); }',
      '.w06-meter-fill.accent { background: var(--accent); }',
      '.w06-meter-fill.success { background: var(--success); }',
      '.w06-meter-fill.danger { background: var(--danger); }',
      '.w06-meter-fill.amber { background: var(--amber); }',
      '.w06-check-list { display: flex; flex-direction: column; gap: 6px; margin: 0; padding: 0; list-style: none; }',
      '.w06-check-item { padding: 8px 10px; border-radius: var(--radius-md); font-size: 0.85rem; line-height: 1.5; border: 1px solid var(--border); }',
      '.w06-check-item.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w06-check-item.warn { background: var(--amber-soft); border-color: var(--amber); color: var(--amber-ink); }',
      '.w06-check-item.err { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '.w06-feedback { margin-top: 12px; padding: 12px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-size: 0.9rem; line-height: 1.6; }',
      '.w06-feedback.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w06-feedback.err { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '@media (max-width: 768px) { .w06-dev-row { grid-template-columns: 1fr; } .w06-sw-grid { grid-template-columns: 1fr; } .w06-ap-grid { grid-template-columns: 1fr; } .w06-card { padding: 14px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var DEVICES = [
    {
      id: 'nic',
      name: 'NIC (การ์ดเครือข่าย)',
      layer: 'L1–L2',
      role: 'เชื่อมต่อคอมพิวเตอร์กับสาย LAN/Wi-Fi โดยมีหมายเลข MAC Address ประจำตัว'
    },
    {
      id: 'rep',
      name: 'Repeater',
      layer: 'L1 Physical',
      role: 'ทวนและขยายสัญญาณไฟฟ้า/แสงที่อ่อนลงเพื่อเพิ่มระยะทางส่งข้อมูล'
    },
    {
      id: 'hub',
      name: 'Hub (ฮับ)',
      layer: 'L1 Physical',
      role: 'กระจายสัญญาณออกไปทุกพอร์ต (Broadcast) ทำให้เกิดการชนกันได้ง่าย'
    },
    {
      id: 'sw',
      name: 'Switch (สวิตช์)',
      layer: 'L2 Data Link',
      role: 'จดจำ MAC Address และส่งตรงเฉพาะพอร์ตปลายทาง (Unicast / Full-Duplex)'
    },
    {
      id: 'rtr',
      name: 'Router (เราเตอร์)',
      layer: 'L3 Network',
      role: 'อ้างอิง IP Address เลือกเส้นทางข้ามเครือข่าย (Routing) ออกสู่อินเทอร์เน็ต'
    },
    {
      id: 'ap',
      name: 'Access Point (AP)',
      layer: 'L2 Data Link',
      role: 'แปลงสัญญาณสาย Ethernet LAN เป็นคลื่นวิทยุ Wi-Fi (IEEE 802.11)'
    }
  ];

  var LAYER_OPTS = ['L1 Physical', 'L1–L2', 'L2 Data Link', 'L3 Network'];
  var ROLE_OPTS = DEVICES.map(function (d) { return d.role; });

  var SWITCH_QUIZ = [
    {
      id: 'sq1',
      prompt: '1. ร้านถ่ายเอกสารขนาดเล็กต้องการเพิ่มพอร์ตสาย LAN 8 ช่องแบบเสียบสายใช้งานได้ทันที (Plug & Play) ราคาประหยัด',
      ans: 'Unmanaged Switch',
      why: 'Unmanaged Switch เสียบใช้งานทันที ไม่ต้องตั้งค่า ประหยัดงบ เหมาะกับสำนักงานขนาดเล็ก'
    },
    {
      id: 'sq2',
      prompt: '2. วิทยาลัยต้องการแบ่งวงเครือข่าย VLAN แยกห้องนักศึกษากับฝ่ายการเงิน และควบคุมความปลอดภัยรายพอร์ต (Port Security)',
      ans: 'Managed Switch',
      why: 'Managed Switch ตั้งค่าผ่าน Web UI/CLI เพื่อแบ่ง VLAN, ตั้ง QoS และควบคุมความปลอดภัยได้'
    },
    {
      id: 'sq3',
      prompt: '3. ศูนย์ข้อมูล (Data Center) ต้องการเฝ้าระวังปริมาณทราฟฟิกรายพอร์ตผ่าน SNMP และป้องกันลูปด้วย STP',
      ans: 'Managed Switch',
      why: 'ฟีเจอร์ SNMP Monitoring และ Spanning Tree Protocol (STP) มีเฉพาะใน Managed Switch'
    },
    {
      id: 'sq4',
      prompt: '4. บ้านพักอาศัยต้องการขยายพอร์ตสายแลนหลังเราเตอร์เพิ่มอีก 4 ช่องสำหรับต่อ PC และ Smart TV โดยไม่ตั้งค่าซับซ้อน',
      ans: 'Unmanaged Switch',
      why: 'การใช้งานตามบ้านทั่วไปไม่จำเป็นต้องใช้ VLAN จึงเลือก Unmanaged Switch ที่คุ้มค่าที่สุด'
    }
  ];

  var ENV_PROFILES = {
    lab: { label: 'ห้องแล็บคอมพิวเตอร์ (เน้นความเร็วสูง ระยะใกล้ 10–15 ม.)', preferBand: '5' },
    multiroom: { label: 'อาคารสำนักงานหลายห้อง ผนังปูนหนา (เน้นระยะไกล)', preferBand: '2.4' },
    library: { label: 'ห้องสมุดวิทยาลัย (รองรับทั้งมือถือใหม่และอุปกรณ์เก่าพร้อมกัน)', preferBand: 'dual' }
  };

  function mount(host, ctx) {
    injectStyles();

    var state = {
      tab: 'devices',
      devLayerPicks: {},
      devRolePicks: {},
      devChecked: false,
      swPicks: {},
      swChecked: false,
      /* AP Config Simulator */
      env: 'library',
      ssid: 'ITLab_Group01_WiFi',
      band: '2.4',
      ch24: '6',
      ch5: '36',
      sec: 'wpa2',
      psk: 'PolyIT@2026'
    };

    var root = document.createElement('div');
    root.className = 'w06-lab';
    host.innerHTML = '';
    host.appendChild(root);

    function auditApConfig() {
      var checks = [];
      var score = 0;

      /* 1. SSID Check */
      var ssidTrim = String(state.ssid || '').trim();
      if (!ssidTrim) {
        checks.push({ lvl: 'err', text: 'SSID ว่างเปล่า — ต้องตั้งชื่อเครือข่ายไร้สายให้ผู้ใช้งานค้นหาเจอ' });
      } else if (/default|tp-link|dlink|asus|admin/i.test(ssidTrim)) {
        score += 10;
        checks.push({ lvl: 'warn', text: 'ชื่อ SSID ยังดูคล้ายค่าเริ่มต้นจากโรงงาน ควรตั้งชื่อสื่อถึงหน่วยงาน เช่น ITLab_Group01_WiFi' });
      } else {
        score += 20;
        checks.push({ lvl: 'ok', text: 'ชื่อ SSID "' + ssidTrim + '" ชัดเจนและไม่เปิดเผยยี่ห้ออุปกรณ์เริ่มต้น' });
      }

      /* 2. Band vs Environment */
      var envPref = ENV_PROFILES[state.env].preferBand;
      if (state.band === 'dual' || state.band === envPref) {
        score += 25;
        checks.push({ lvl: 'ok', text: 'ย่านความถี่เหมาะสมกับพื้นที่ (' + ENV_PROFILES[state.env].label + ')' });
      } else if (state.band === '2.4' && envPref === '5') {
        score += 12;
        checks.push({ lvl: 'warn', text: 'ย่าน 2.4 GHz ความเร็วต่ำกว่าและกวนง่ายในห้องแล็บ แนะนำใช้ 5 GHz หรือ Dual-Band' });
      } else {
        score += 12;
        checks.push({ lvl: 'warn', text: 'ย่าน 5 GHz ทะลุผนังหนาได้สั้นกว่า 2.4 GHz สำหรับอาคารหลายห้องควรเปิด Dual-Band หรือ 2.4 GHz' });
      }

      /* 3. Channel Non-Overlapping Check */
      if (state.band === '2.4' || state.band === 'dual') {
        if (state.ch24 === '1' || state.ch24 === '6' || state.ch24 === '11') {
          score += 20;
          checks.push({ lvl: 'ok', text: 'ช่องสัญญาณ 2.4 GHz ช่อง ' + state.ch24 + ' เป็นช่องไม่ทับซ้อนมาตรฐาน (Non-overlapping 1/6/11)' });
        } else {
          score += 5;
          checks.push({ lvl: 'err', text: 'ช่อง 2.4 GHz ช่อง ' + state.ch24 + ' จะเกิดคลื่นซ้อนทับ (Adjacent-Channel Interference) กับ AP ข้างเคียง! ควรเปลี่ยนเป็นช่อง 1, 6 หรือ 11' });
        }
      } else {
        score += 20;
        checks.push({ lvl: 'ok', text: 'ช่องสัญญาณ 5 GHz ช่อง ' + state.ch5 + ' ปลอดการซ้อนทับและสัญญาณรบกวนต่ำมาก' });
      }

      /* 4. Security Mode & Password */
      if (state.sec === 'wpa3') {
        score += 20;
        checks.push({ lvl: 'ok', text: 'โหมดความปลอดภัย WPA3-Personal แข็งแกร่งที่สุดในปัจจุบัน' });
      } else if (state.sec === 'wpa2') {
        score += 20;
        checks.push({ lvl: 'ok', text: 'โหมดความปลอดภัย WPA2-Personal (AES) ผ่านมาตรฐานและรองรับอุปกรณ์ครบถ้วน' });
      } else if (state.sec === 'wpa') {
        score += 5;
        checks.push({ lvl: 'warn', text: 'WPA-TKIP ล้าสมัยและลดความเร็ว Wi-Fi ลงอย่างมาก ควรเปลี่ยนเป็น WPA2-AES หรือ WPA3' });
      } else {
        checks.push({ lvl: 'err', text: 'อันตรายสูง! โหมด ' + (state.sec === 'open' ? 'Open (ไม่เข้ารหัส)' : 'WEP (ถูกเจาะได้ในไม่กี่นาที)') + ' เสี่ยงถูกดักจับข้อมูลทันที' });
      }

      var psk = String(state.psk || '');
      if (state.sec === 'open') {
        checks.push({ lvl: 'err', text: 'ไม่มีรหัสผ่านป้องกัน บุคคลภายนอกสามารถเชื่อมต่อและแอบใช้เครือข่ายได้ทันที' });
      } else if (psk.length >= 8 && /[A-Z]/.test(psk) && /[a-z]/.test(psk) && /[0-9]/.test(psk)) {
        score += 15;
        checks.push({ lvl: 'ok', text: 'รหัสผ่าน Pre-Shared Key (' + psk.length + ' ตัวอักษร) แข็งแรง ผสมตัวพิมพ์ใหญ่-เล็กและตัวเลข' });
      } else if (psk.length >= 8) {
        score += 9;
        checks.push({ lvl: 'warn', text: 'รหัสผ่านครบ 8 ตัวอักษรแล้ว แนะนำผสมตัวพิมพ์ใหญ่ เล็ก ตัวเลข และสัญลักษณ์ให้รัดกุมขึ้น' });
      } else {
        checks.push({ lvl: 'err', text: 'รหัสผ่านสั้นเกินไป (ต้องยาวอย่างน้อย 8 ตัวอักษรตามมาตรฐาน WPA2/WPA3)' });
      }

      var speedPct = state.band === '5' ? 95 : (state.band === 'dual' ? 90 : 48);
      if ((state.band === '2.4' || state.band === 'dual') && state.ch24 !== '1' && state.ch24 !== '6' && state.ch24 !== '11') {
        speedPct = Math.max(25, speedPct - 25);
      }
      var rangePct = state.band === '2.4' ? 92 : (state.band === 'dual' ? 90 : 58);

      var grade = score >= 90 ? 'A+ (พร้อมใช้งานระดับมืออาชีพ)' : (score >= 70 ? 'B (ใช้งานได้ ควรปรับปรุงเพิ่ม)' : 'F (ไม่ผ่านมาตรฐานความปลอดภัย/คลื่น)');
      return { score: score, grade: grade, speedPct: speedPct, rangePct: rangePct, checks: checks };
    }

    function render() {
      var devScore = 0;
      if (state.devChecked) {
        DEVICES.forEach(function (d) {
          if (state.devLayerPicks[d.id] === d.layer && state.devRolePicks[d.id] === d.role) devScore++;
        });
      }
      var swScore = 0;
      if (state.swChecked) {
        SWITCH_QUIZ.forEach(function (q) {
          if (state.swPicks[q.id] === q.ans) swScore++;
        });
      }

      var audit = auditApConfig();
      var secFillCls = audit.score >= 85 ? 'success' : (audit.score >= 60 ? 'amber' : 'danger');

      root.innerHTML =
        '<div class="w06-tabs" role="tablist">' +
          '<button type="button" class="w06-tab' + (state.tab === 'devices' ? ' active' : '') + '" data-w06-tab="devices">1. จับคู่อุปกรณ์เครือข่าย &amp; ชั้น OSI</button>' +
          '<button type="button" class="w06-tab' + (state.tab === 'ap' ? ' active' : '') + '" data-w06-tab="ap">2. จำลองตั้งค่า Wireless Access Point</button>' +
        '</div>' +

        /* PANEL 1: Devices + Switch Quiz */
        '<div class="w06-panel' + (state.tab === 'devices' ? ' active' : '') + '">' +
          '<div class="w06-card">' +
            '<div class="w06-head">' +
              '<h3 class="w06-title">จับคู่อุปกรณ์เครือข่ายหลัก 6 ชนิดกับชั้น OSI และหน้าที่การทำงาน</h3>' +
              '<span class="w06-badge ' + (state.devChecked && devScore === 6 ? 'success' : '') + '">' +
                (state.devChecked ? ('ถูกต้องครบทั้งชั้นและหน้าที่: ' + devScore + '/6') : 'จับคู่ให้ครบ 6 อุปกรณ์') +
              '</span>' +
            '</div>' +
            '<div class="w06-dev-list">' +
              DEVICES.map(function (d) {
                var lp = state.devLayerPicks[d.id] || '';
                var rp = state.devRolePicks[d.id] || '';
                var cls = '';
                if (state.devChecked) {
                  cls = (lp === d.layer && rp === d.role) ? ' ok' : ' err';
                }
                return '<div class="w06-dev-row' + cls + '">' +
                  '<div class="w06-dev-name">' + escapeHtml(d.name) + '</div>' +
                  '<select class="w06-select" data-w06-devlayer="' + escapeHtml(d.id) + '" aria-label="ชั้น OSI ของ ' + escapeHtml(d.name) + '">' +
                    '<option value="">-- ชั้น OSI --</option>' +
                    LAYER_OPTS.map(function (o) {
                      return '<option value="' + escapeHtml(o) + '"' + (lp === o ? ' selected' : '') + '>' + escapeHtml(o) + '</option>';
                    }).join('') +
                  '</select>' +
                  '<select class="w06-select" data-w06-devrole="' + escapeHtml(d.id) + '" aria-label="หน้าที่ของ ' + escapeHtml(d.name) + '">' +
                    '<option value="">-- เลือกหน้าที่และสิ่งที่ใช้อ้างอิง --</option>' +
                    ROLE_OPTS.map(function (o) {
                      return '<option value="' + escapeHtml(o) + '"' + (rp === o ? ' selected' : '') + '>' + escapeHtml(o) + '</option>';
                    }).join('') +
                  '</select>' +
                '</div>';
              }).join('') +
            '</div>' +
            '<div class="w06-row" style="margin-top:12px;">' +
              '<button type="button" class="w06-btn primary" data-w06-action="check-dev">ตรวจคำตอบอุปกรณ์ 6 ชนิด</button>' +
              '<button type="button" class="w06-btn" data-w06-action="solve-dev">ดูเฉลยทั้งหมด</button>' +
              '<button type="button" class="w06-btn" data-w06-action="reset-dev">ล้างคำตอบ</button>' +
            '</div>' +
            (state.devChecked ? (
              '<div class="w06-feedback ' + (devScore === 6 ? 'ok' : 'err') + '">' +
                (devScore === 6
                  ? 'ยอดเยี่ยม! คุณแยกแยะชั้น OSI และหน้าที่ของ NIC, Repeater, Hub, Switch, Router และ Access Point ได้ครบ 6/6'
                  : 'ถูกต้องครบทั้งสองช่อง ' + devScore + '/6 อุปกรณ์ — ลองทบทวนว่า L1 คือ Repeater/Hub, L2 คือ Switch/AP (MAC), L3 คือ Router (IP)') +
              '</div>'
            ) : '') +
          '</div>' +

          '<div class="w06-card">' +
            '<div class="w06-head">' +
              '<h3 class="w06-title">เลือกชนิดสวิตช์ให้เหมาะกับงาน: Managed Switch vs Unmanaged Switch</h3>' +
              '<span class="w06-badge ' + (state.swChecked && swScore === 4 ? 'success' : 'amber') + '">' +
                (state.swChecked ? ('คะแนน: ' + swScore + '/4') : '4 สถานการณ์เลือกสวิตช์') +
              '</span>' +
            '</div>' +
            '<div class="w06-sw-grid">' +
              SWITCH_QUIZ.map(function (q) {
                var picked = state.swPicks[q.id] || '';
                var cls = state.swChecked ? (picked === q.ans ? ' ok' : ' err') : '';
                return '<div class="w06-sw-item' + cls + '">' +
                  '<div style="font-weight:700;font-size:0.9rem;color:var(--ink);line-height:1.5;">' + escapeHtml(q.prompt) + '</div>' +
                  '<div class="w06-row">' +
                    ['Unmanaged Switch', 'Managed Switch'].map(function (opt) {
                      return '<button type="button" class="w06-btn sm' + (picked === opt ? ' sel' : '') + '" data-w06-sw="' + escapeHtml(q.id) + '" data-w06-val="' + opt + '">' + opt + '</button>';
                    }).join('') +
                  '</div>' +
                  (state.swChecked ? '<div style="font-size:0.83rem;color:var(--ink-muted);line-height:1.5;"><strong>เฉลย: ' + escapeHtml(q.ans) + '</strong> — ' + escapeHtml(q.why) + '</div>' : '') +
                '</div>';
              }).join('') +
            '</div>' +
            '<div class="w06-row" style="margin-top:12px;">' +
              '<button type="button" class="w06-btn primary" data-w06-action="check-sw">ตรวจคำตอบเลือกสวิตช์</button>' +
              '<button type="button" class="w06-btn" data-w06-action="reset-sw">ล้างคำตอบ</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* PANEL 2: Wireless Access Point Config Simulator */
        '<div class="w06-panel' + (state.tab === 'ap' ? ' active' : '') + '">' +
          '<div class="w06-card">' +
            '<div class="w06-head">' +
              '<h3 class="w06-title">จำลองหน้าตั้งค่า Wireless Access Point (http://192.168.0.1)</h3>' +
              '<span class="w06-badge ' + (audit.score >= 90 ? 'success' : (audit.score >= 70 ? 'amber' : 'danger')) + '">คะแนน Audit: ' + audit.score + '/100</span>' +
            '</div>' +
            '<p class="w06-sub">กำหนดค่าพารามิเตอร์ไร้สายทั้ง 3 ส่วนตามใบงานที่ 6 (SSID, ย่านความถี่และช่องสัญญาณไม่ทับซ้อน, โหมดเข้ารหัสความปลอดภัย) แล้วดูผลวิเคราะห์สัญญาณและความปลอดภัยทันที</p>' +
            '<div class="w06-ap-grid">' +
              '<div class="w06-ap-form">' +
                '<div class="w06-field">' +
                  '<label class="w06-label" for="w06-env">โจทย์สถานที่ติดตั้ง Access Point</label>' +
                  '<select id="w06-env" class="w06-select">' +
                    Object.keys(ENV_PROFILES).map(function (k) {
                      return '<option value="' + k + '"' + (state.env === k ? ' selected' : '') + '>' + escapeHtml(ENV_PROFILES[k].label) + '</option>';
                    }).join('') +
                  '</select>' +
                '</div>' +
                '<div class="w06-field">' +
                  '<label class="w06-label" for="w06-ssid">1. ชื่อเครือข่ายไร้สาย (SSID Name)</label>' +
                  '<input id="w06-ssid" class="w06-input" type="text" maxlength="32" value="' + escapeHtml(state.ssid) + '" placeholder="เช่น ITLab_Group01_WiFi">' +
                '</div>' +
                '<div class="w06-field">' +
                  '<label class="w06-label" for="w06-band">2. ย่านความถี่ไร้สาย (Frequency Band)</label>' +
                  '<select id="w06-band" class="w06-select">' +
                    '<option value="2.4"' + (state.band === '2.4' ? ' selected' : '') + '>2.4 GHz (ส่งไกล ทะลุผนังดี ความเร็วปานกลาง)</option>' +
                    '<option value="5"' + (state.band === '5' ? ' selected' : '') + '>5 GHz (ความเร็วสูงมาก สัญญาณกวนต่ำ ระยะสั้นกว่า)</option>' +
                    '<option value="dual"' + (state.band === 'dual' ? ' selected' : '') + '>Dual-Band (เปิดพร้อมกันทั้ง 2.4 GHz และ 5 GHz)</option>' +
                  '</select>' +
                '</div>' +
                ((state.band === '2.4' || state.band === 'dual') ? (
                  '<div class="w06-field">' +
                    '<label class="w06-label" for="w06-ch24">ช่องสัญญาณย่าน 2.4 GHz (แนะนำช่องไม่ทับซ้อน 1, 6, 11)</label>' +
                    '<select id="w06-ch24" class="w06-select">' +
                      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'].map(function (ch) {
                        var tag = (ch === '1' || ch === '6' || ch === '11') ? ' ★ ไม่ทับซ้อน' : ' (เสี่ยงคลื่นซ้อนทับ)';
                        return '<option value="' + ch + '"' + (state.ch24 === ch ? ' selected' : '') + '>Channel ' + ch + tag + '</option>';
                      }).join('') +
                    '</select>' +
                  '</div>'
                ) : '') +
                ((state.band === '5' || state.band === 'dual') ? (
                  '<div class="w06-field">' +
                    '<label class="w06-label" for="w06-ch5">ช่องสัญญาณย่าน 5 GHz</label>' +
                    '<select id="w06-ch5" class="w06-select">' +
                      ['36', '40', '44', '48', '149'].map(function (ch) {
                        return '<option value="' + ch + '"' + (state.ch5 === ch ? ' selected' : '') + '>Channel ' + ch + ' (Non-overlapping 5 GHz)</option>';
                      }).join('') +
                    '</select>' +
                  '</div>'
                ) : '') +
                '<div class="w06-field">' +
                  '<label class="w06-label" for="w06-sec">3. โหมดการเข้ารหัสความปลอดภัย (Security Mode)</label>' +
                  '<select id="w06-sec" class="w06-select">' +
                    '<option value="open"' + (state.sec === 'open' ? ' selected' : '') + '>Open / None (ไม่ใส่รหัสผ่าน — เสี่ยงสูง)</option>' +
                    '<option value="wep"' + (state.sec === 'wep' ? ' selected' : '') + '>WEP (มาตรฐานเก่า ล้าสมัย)</option>' +
                    '<option value="wpa"' + (state.sec === 'wpa' ? ' selected' : '') + '>WPA-Personal (TKIP)</option>' +
                    '<option value="wpa2"' + (state.sec === 'wpa2' ? ' selected' : '') + '>WPA2-Personal (AES) — แนะนำมาตรฐาน</option>' +
                    '<option value="wpa3"' + (state.sec === 'wpa3' ? ' selected' : '') + '>WPA3-Personal — ปลอดภัยสูงสุด</option>' +
                  '</select>' +
                '</div>' +
                '<div class="w06-field">' +
                  '<label class="w06-label" for="w06-psk">รหัสผ่าน Wi-Fi (Pre-Shared Key อย่างน้อย 8 ตัวอักษร)</label>' +
                  '<input id="w06-psk" class="w06-input" type="text" maxlength="32" value="' + escapeHtml(state.psk) + '" placeholder="เช่น PolyIT@2026">' +
                '</div>' +
                '<div class="w06-row">' +
                  '<button type="button" class="w06-btn sm" data-w06-preset="bad">โหลดค่าเสี่ยง (Open / Ch3)</button>' +
                  '<button type="button" class="w06-btn sm primary" data-w06-preset="good">โหลดค่ามาตรฐานใบงาน 6</button>' +
                '</div>' +
              '</div>' +

              '<div class="w06-audit">' +
                '<div class="w06-head" style="margin-bottom:4px;">' +
                  '<strong style="font-size:0.96rem;color:var(--ink);">ผลการตรวจสอบสัญญาณและความปลอดภัย</strong>' +
                  '<span class="w06-badge ' + secFillCls + '">' + escapeHtml(audit.grade) + '</span>' +
                '</div>' +
                '<div class="w06-meter-row">' +
                  '<div class="w06-meter-lbl"><span>คะแนนรวมการตั้งค่า (Overall Audit)</span><span>' + audit.score + '/100</span></div>' +
                  '<div class="w06-meter-bar"><div class="w06-meter-fill ' + secFillCls + '" style="width:' + audit.score + '%"></div></div>' +
                '</div>' +
                '<div class="w06-meter-row">' +
                  '<div class="w06-meter-lbl"><span>ความเร็วรับ-ส่งข้อมูล (Throughput)</span><span>' + audit.speedPct + '%</span></div>' +
                  '<div class="w06-meter-bar"><div class="w06-meter-fill accent" style="width:' + audit.speedPct + '%"></div></div>' +
                '</div>' +
                '<div class="w06-meter-row">' +
                  '<div class="w06-meter-lbl"><span>ระยะครอบคลุมและทะลุผนัง (Coverage)</span><span>' + audit.rangePct + '%</span></div>' +
                  '<div class="w06-meter-bar"><div class="w06-meter-fill primary" style="width:' + audit.rangePct + '%"></div></div>' +
                '</div>' +
                '<ul class="w06-check-list">' +
                  audit.checks.map(function (c) {
                    return '<li class="w06-check-item ' + escapeHtml(c.lvl) + '">' + escapeHtml(c.text) + '</li>';
                  }).join('') +
                '</ul>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-w06-tab]');
      if (tabBtn) {
        state.tab = tabBtn.getAttribute('data-w06-tab');
        render();
        return;
      }

      var swBtn = e.target.closest('[data-w06-sw]');
      if (swBtn) {
        state.swPicks[swBtn.getAttribute('data-w06-sw')] = swBtn.getAttribute('data-w06-val');
        state.swChecked = false;
        render();
        return;
      }

      var presetBtn = e.target.closest('[data-w06-preset]');
      if (presetBtn) {
        var mode = presetBtn.getAttribute('data-w06-preset');
        if (mode === 'bad') {
          state.ssid = 'TP-Link_Default';
          state.band = '2.4';
          state.ch24 = '3';
          state.sec = 'open';
          state.psk = '1234';
        } else {
          state.ssid = 'ITLab_Group01_WiFi';
          state.band = 'dual';
          state.ch24 = '6';
          state.ch5 = '36';
          state.sec = 'wpa3';
          state.psk = 'PolyIT@2026';
        }
        render();
        return;
      }

      var actBtn = e.target.closest('[data-w06-action]');
      if (actBtn) {
        var act = actBtn.getAttribute('data-w06-action');
        if (act === 'check-dev') {
          state.devChecked = true;
          render();
        } else if (act === 'solve-dev') {
          DEVICES.forEach(function (d) {
            state.devLayerPicks[d.id] = d.layer;
            state.devRolePicks[d.id] = d.role;
          });
          state.devChecked = true;
          render();
        } else if (act === 'reset-dev') {
          state.devLayerPicks = {};
          state.devRolePicks = {};
          state.devChecked = false;
          render();
        } else if (act === 'check-sw') {
          state.swChecked = true;
          render();
        } else if (act === 'reset-sw') {
          state.swPicks = {};
          state.swChecked = false;
          render();
        }
      }
    }

    function onChange(e) {
      var t = e.target;
      if (!t) return;
      var dl = t.closest('[data-w06-devlayer]');
      if (dl) {
        state.devLayerPicks[dl.getAttribute('data-w06-devlayer')] = dl.value;
        state.devChecked = false;
        return;
      }
      var dr = t.closest('[data-w06-devrole]');
      if (dr) {
        state.devRolePicks[dr.getAttribute('data-w06-devrole')] = dr.value;
        state.devChecked = false;
        return;
      }
      if (t.id === 'w06-env') { state.env = t.value; render(); }
      else if (t.id === 'w06-band') { state.band = t.value; render(); }
      else if (t.id === 'w06-ch24') { state.ch24 = t.value; render(); }
      else if (t.id === 'w06-ch5') { state.ch5 = t.value; render(); }
      else if (t.id === 'w06-sec') { state.sec = t.value; render(); }
    }

    function onInput(e) {
      var t = e.target;
      if (!t) return;
      if (t.id === 'w06-ssid') {
        state.ssid = t.value;
        var pos1 = t.selectionStart;
        render();
        var el1 = root.querySelector('#w06-ssid');
        if (el1) { el1.focus(); if (pos1 != null) el1.setSelectionRange(pos1, pos1); }
      } else if (t.id === 'w06-psk') {
        state.psk = t.value;
        var pos2 = t.selectionStart;
        render();
        var el2 = root.querySelector('#w06-psk');
        if (el2) { el2.focus(); if (pos2 != null) el2.setSelectionRange(pos2, pos2); }
      }
    }

    root.addEventListener('click', onClick);
    root.addEventListener('change', onChange);
    root.addEventListener('input', onInput);
    render();

    function unmount() {
      root.removeEventListener('click', onClick);
      root.removeEventListener('change', onChange);
      root.removeEventListener('input', onInput);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  NetLab.labs.w06 = { mount: mount };
})(window);
