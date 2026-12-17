/* ==========================================================================
   Week 5 Interactive Lab: RJ-45 8-Pin UTP Cable Builder (T568A/T568B)
   + Virtual Cable Tester (LED 1–8 Animated Sequencer)
   + Server Rack Unit (U) Equipment Capacity Planner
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
    if (document.getElementById('w05-lab-style')) return;
    var style = document.createElement('style');
    style.id = 'w05-lab-style';
    style.textContent = [
      '.w05-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); min-width: 0; }',
      '.w05-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w05-tab { min-height: 44px; padding: 10px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-family: var(--font-sans); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }',
      '.w05-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w05-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w05-panel { display: none; }',
      '.w05-panel.active { display: flex; flex-direction: column; gap: 16px; }',
      '.w05-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w05-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }',
      '.w05-title { margin: 0; font-size: 1.08rem; font-weight: 700; color: var(--ink); }',
      '.w05-sub { margin: 0 0 12px; font-size: 0.9rem; color: var(--ink-muted); line-height: 1.6; }',
      '.w05-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; background: var(--primary-soft); color: var(--primary-ink); border: 1px solid var(--border); }',
      '.w05-badge.accent { background: var(--accent-soft); color: var(--accent-ink); }',
      '.w05-badge.success { background: var(--success-soft); color: var(--success-ink); }',
      '.w05-badge.danger { background: var(--danger-soft); color: var(--danger-ink); }',
      '.w05-badge.amber { background: var(--amber-soft); color: var(--amber-ink); }',
      '.w05-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }',
      '.w05-btn { min-height: 44px; padding: 9px 15px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }',
      '.w05-btn:hover { border-color: var(--primary); }',
      '.w05-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w05-btn.accent { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w05-btn.amber { background: var(--amber); color: #fff; border-color: var(--amber); }',
      '.w05-btn.danger { background: var(--danger); color: #fff; border-color: var(--danger); }',
      '.w05-btn.sm { min-height: 36px; padding: 5px 10px; font-size: 0.82rem; }',
      '.w05-ends { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 12px 0; }',
      '.w05-end-box { padding: 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); min-width: 0; }',
      '.w05-pin-grid { display: flex; flex-direction: column; gap: 7px; margin-top: 10px; }',
      '.w05-pin-row { display: grid; grid-template-columns: 44px 36px 1fr; gap: 8px; align-items: center; padding: 5px 8px; border-radius: var(--radius-md); background: var(--surface); border: 1px solid var(--border); min-width: 0; }',
      '.w05-pin-row.ok { border-color: var(--success); background: var(--success-soft); }',
      '.w05-pin-row.err { border-color: var(--danger); background: var(--danger-soft); }',
      '.w05-pin-num { font-family: var(--font-mono); font-weight: 700; font-size: 0.82rem; color: var(--primary-ink); text-align: center; }',
      '.w05-wire-bar { height: 22px; border-radius: 5px; border: 1px solid var(--border-strong); }',
      /* Real physical copper UTP wire color standards (TIA/EIA-568) */
      '.w05-wire-wo { background: repeating-linear-gradient(135deg, #FFFFFF 0 5px, #F97316 5px 10px); }',
      '.w05-wire-o  { background: #F97316; }',
      '.w05-wire-wg { background: repeating-linear-gradient(135deg, #FFFFFF 0 5px, #16A34A 5px 10px); }',
      '.w05-wire-g  { background: #16A34A; }',
      '.w05-wire-wb { background: repeating-linear-gradient(135deg, #FFFFFF 0 5px, #2563EB 5px 10px); }',
      '.w05-wire-b  { background: #2563EB; }',
      '.w05-wire-wbr{ background: repeating-linear-gradient(135deg, #FFFFFF 0 5px, #92400E 5px 10px); }',
      '.w05-wire-br { background: #92400E; }',
      '.w05-wire-open { background: repeating-linear-gradient(45deg, var(--surface-muted) 0 4px, var(--border-strong) 4px 8px); }',
      '.w05-select { min-height: 36px; width: 100%; min-width: 0; padding: 5px 8px; border-radius: var(--radius-sm); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink); font-family: var(--font-sans); font-size: 0.84rem; font-weight: 600; }',
      '.w05-select:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',
      '.w05-tester { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; padding: 16px; border-radius: var(--radius-xl); background: var(--terminal-bg); color: var(--terminal-ink); border: 1px solid var(--terminal-border); margin-top: 12px; }',
      '.w05-tester-unit { padding: 12px; border-radius: var(--radius-lg); background: var(--terminal-surface); border: 1px solid var(--terminal-border); min-width: 0; }',
      '.w05-tester-title { font-family: var(--font-mono); font-size: 0.82rem; font-weight: 700; color: var(--terminal-accent); margin-bottom: 10px; }',
      '.w05-leds { display: grid; grid-template-columns: repeat(8, 1fr); gap: 6px; }',
      '.w05-led { display: flex; flex-direction: column; align-items: center; gap: 4px; font-family: var(--font-mono); font-size: 0.75rem; color: var(--terminal-muted); }',
      '.w05-bulb { width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--terminal-border); background: var(--terminal-bg); transition: background 120ms, box-shadow 120ms; }',
      '.w05-bulb.on { background: var(--terminal-accent); border-color: var(--terminal-accent); box-shadow: 0 0 10px var(--terminal-accent); }',
      '.w05-bulb.err { background: var(--danger); border-color: var(--danger); box-shadow: 0 0 10px var(--danger); }',
      '.w05-feedback { margin-top: 12px; padding: 12px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-size: 0.9rem; line-height: 1.6; }',
      '.w05-feedback.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w05-feedback.err { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '.w05-feedback.warn { background: var(--amber-soft); border-color: var(--amber); color: var(--amber-ink); }',
      '.w05-rack-grid { display: grid; grid-template-columns: 0.95fr 1.05fr; gap: 16px; align-items: start; }',
      '.w05-palette { display: flex; flex-direction: column; gap: 8px; min-width: 0; }',
      '.w05-equip-btn { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 10px 12px; border-radius: var(--radius-md); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600; cursor: pointer; min-height: 44px; text-align: left; }',
      '.w05-equip-btn:hover { border-color: var(--primary); }',
      '.w05-cabinet { padding: 14px; border-radius: var(--radius-xl); background: var(--terminal-bg); border: 2px solid var(--terminal-border); color: var(--terminal-ink); min-width: 0; }',
      '.w05-rack-slot { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 8px 10px; margin-bottom: 6px; border-radius: var(--radius-md); background: var(--terminal-surface); border: 1px solid var(--terminal-border); font-size: 0.84rem; }',
      '.w05-rack-slot.empty { border-style: dashed; opacity: 0.6; font-family: var(--font-mono); font-size: 0.78rem; color: var(--terminal-muted); }',
      '.w05-rack-slot.over { border-color: var(--danger); background: var(--danger-soft); color: var(--danger-ink); }',
      '@media (max-width: 768px) { .w05-ends { grid-template-columns: 1fr; } .w05-tester { grid-template-columns: 1fr; } .w05-rack-grid { grid-template-columns: 1fr; } .w05-card { padding: 14px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var WIRES = [
    { id: 'wo', label: 'ขาว-ส้ม (W/O)', cls: 'w05-wire-wo' },
    { id: 'o', label: 'ส้ม (O)', cls: 'w05-wire-o' },
    { id: 'wg', label: 'ขาว-เขียว (W/G)', cls: 'w05-wire-wg' },
    { id: 'b', label: 'ฟ้า/น้ำเงิน (B)', cls: 'w05-wire-b' },
    { id: 'wb', label: 'ขาว-ฟ้า (W/B)', cls: 'w05-wire-wb' },
    { id: 'g', label: 'เขียว (G)', cls: 'w05-wire-g' },
    { id: 'wbr', label: 'ขาว-น้ำตาล (W/Br)', cls: 'w05-wire-wbr' },
    { id: 'br', label: 'น้ำตาล (Br)', cls: 'w05-wire-br' },
    { id: 'open', label: '(สายขาด / เข้าไม่สุด)', cls: 'w05-wire-open' }
  ];

  var WIRE_MAP = {};
  WIRES.forEach(function (w) { WIRE_MAP[w.id] = w; });

  var T568B = ['wo', 'o', 'wg', 'b', 'wb', 'g', 'wbr', 'br'];
  var T568A = ['wg', 'g', 'wo', 'b', 'wb', 'o', 'wbr', 'br'];

  var EQUIP_CATALOG = [
    { id: 'patch', name: 'Patch Panel 24-Port (แผงพักสาย)', u: 1 },
    { id: 'mgmt', name: 'Cable Management (รางเก็บสายแนวนอน)', u: 1 },
    { id: 'sw24', name: 'Managed Switch 24-Port Gigabit', u: 1 },
    { id: 'router', name: 'Core Router / Firewall', u: 1 },
    { id: 'shelf', name: 'Rack Shelf (ถาดวาง Modem / AP)', u: 1 },
    { id: 'server', name: 'Rackmount Server (2U)', u: 2 },
    { id: 'ups', name: 'Rackmount UPS สำรองไฟ (2U)', u: 2 }
  ];

  function mount(host, ctx) {
    injectStyles();

    var state = {
      tab: 'rj45',
      targetType: 'straight-b',
      endA: T568B.slice(),
      endB: ['wo', 'o', 'g', 'b', 'wb', 'wg', 'wbr', 'br'], /* intentional 3/6 swap for hands-on challenge! */
      checkedPins: false,
      testing: false,
      activePin: -1,
      testSummary: null,
      rackCapacity: 9,
      rackItems: [
        { uid: 1, id: 'patch', name: 'Patch Panel 24-Port (แผงพักสาย)', u: 1 },
        { uid: 2, id: 'mgmt', name: 'Cable Management (รางเก็บสายแนวนอน)', u: 1 },
        { uid: 3, id: 'sw24', name: 'Managed Switch 24-Port Gigabit', u: 1 }
      ],
      nextUid: 10
    };

    var testerTimer = null;

    var root = document.createElement('div');
    root.className = 'w05-lab';
    host.innerHTML = '';
    host.appendChild(root);

    function stopTester() {
      if (testerTimer) {
        global.clearInterval(testerTimer);
        testerTimer = null;
      }
      state.testing = false;
    }

    function expectedEnds() {
      if (state.targetType === 'straight-a') return { a: T568A, b: T568A, label: 'สายตรง (Straight-Through T568A – T568A)' };
      if (state.targetType === 'crossover') return { a: T568A, b: T568B, label: 'สายไขว้ (Crossover T568A – T568B)' };
      return { a: T568B, b: T568B, label: 'สายตรง (Straight-Through T568B – T568B)' };
    }

    function mapPinMasterToRemote(pinIdx) {
      var wireA = state.endA[pinIdx];
      if (!wireA || wireA === 'open') return -1;
      for (var j = 0; j < 8; j++) {
        if (state.endB[j] === wireA) return j;
      }
      return -1;
    }

    function diagnoseCable() {
      var exp = expectedEnds();
      var openPins = [];
      var miswires = [];
      var exactA = true;
      var exactB = true;

      for (var i = 0; i < 8; i++) {
        if (state.endA[i] !== exp.a[i]) exactA = false;
        if (state.endB[i] !== exp.b[i]) exactB = false;
        var remoteIdx = mapPinMasterToRemote(i);
        if (remoteIdx === -1) {
          openPins.push(i + 1);
        } else {
          var expectedRemote = state.targetType === 'crossover'
            ? [2, 5, 0, 3, 4, 1, 6, 7][i]
            : i;
          if (remoteIdx !== expectedRemote) {
            miswires.push('พิน ' + (i + 1) + ' → ไปติดพิน ' + (remoteIdx + 1));
          }
        }
      }

      if (exactA && exactB && openPins.length === 0 && miswires.length === 0) {
        return {
          status: 'ok',
          msg: 'PASS สมบูรณ์ 100%! ไฟ LED 1–8 วิ่งตรงตามมาตรฐาน ' + exp.label + ' พร้อมนำไปเสียบใช้งานจริงความเร็ว 1.0 Gbps'
        };
      }
      if (openPins.length > 0) {
        return {
          status: 'err',
          msg: 'FAIL — พบสายขาด/เข้าไม่สุด (Open Circuit) ที่พิน: ' + openPins.join(', ') + ' — วิธีแก้: ตัดหัว RJ-45 ออกแล้วปอกเรียงสีสอดให้ชนสุดปลายก่อนย้ำใหม่'
        };
      }
      if (miswires.length > 0) {
        return {
          status: 'err',
          msg: 'FAIL — พบการเรียงสีสลับช่อง (Miswire): ' + miswires.join(' | ') + ' — วิธีแก้: ตรวจรหัสสี T568A/T568B แล้วเข้าหัวใหม่ให้ตรงพิน'
        };
      }
      return {
        status: 'warn',
        msg: 'สัญญาณเชื่อมต่อตรงกันแต่สีสายยังไม่ตรงมาตรฐาน ' + exp.label + ' ครบทุกพิน ควรเรียงสีให้ตรงมาตรฐานสากล TIA/EIA-568 เพื่อลด Crosstalk'
      };
    }

    function runTester() {
      stopTester();
      state.testing = true;
      state.checkedPins = true;
      state.activePin = 0;
      state.testSummary = null;
      render();

      testerTimer = global.setInterval(function () {
        state.activePin += 1;
        if (state.activePin >= 8) {
          stopTester();
          state.activePin = -1;
          state.testSummary = diagnoseCable();
        }
        render();
      }, 360);
    }

    function renderEndEditor(sideKey, title, pins, expected) {
      return '<div class="w05-end-box">' +
        '<div class="w05-head" style="margin-bottom:6px;">' +
          '<strong style="font-size:0.95rem;color:var(--ink);">' + escapeHtml(title) + '</strong>' +
          '<div class="w05-row">' +
            '<button type="button" class="w05-btn sm" data-w05-fill="' + sideKey + ':B">เติม T568B</button>' +
            '<button type="button" class="w05-btn sm" data-w05-fill="' + sideKey + ':A">เติม T568A</button>' +
          '</div>' +
        '</div>' +
        '<div class="w05-pin-grid">' +
          pins.map(function (wId, idx) {
            var w = WIRE_MAP[wId] || WIRE_MAP.open;
            var cls = '';
            if (state.checkedPins) {
              cls = wId === expected[idx] ? ' ok' : ' err';
            }
            return '<div class="w05-pin-row' + cls + '">' +
              '<span class="w05-pin-num">P' + (idx + 1) + '</span>' +
              '<span class="w05-wire-bar ' + escapeHtml(w.cls) + '" aria-hidden="true"></span>' +
              '<select class="w05-select" data-w05-side="' + sideKey + '" data-w05-pin="' + idx + '" aria-label="' + escapeHtml(title + ' พิน ' + (idx + 1)) + '">' +
                WIRES.map(function (opt) {
                  return '<option value="' + opt.id + '"' + (opt.id === wId ? ' selected' : '') + '>' + escapeHtml(opt.label) + '</option>';
                }).join('') +
              '</select>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
    }

    function render() {
      var exp = expectedEnds();
      var mappedRemote = state.activePin >= 0 ? mapPinMasterToRemote(state.activePin) : -1;
      var expectedRemoteForActive = state.activePin >= 0
        ? (state.targetType === 'crossover' ? [2, 5, 0, 3, 4, 1, 6, 7][state.activePin] : state.activePin)
        : -1;
      var activeIsErr = state.activePin >= 0 && mappedRemote !== expectedRemoteForActive;

      var usedU = state.rackItems.reduce(function (sum, item) { return sum + item.u; }, 0);
      var remainU = state.rackCapacity - usedU;
      var heightInches = (state.rackCapacity * 1.75).toFixed(2);
      var heightCm = (state.rackCapacity * 4.445).toFixed(1);

      var hasPatch = state.rackItems.some(function (i) { return i.id === 'patch'; });
      var hasMgmt = state.rackItems.some(function (i) { return i.id === 'mgmt'; });
      var hasSw = state.rackItems.some(function (i) { return i.id === 'sw24'; });
      var hasUps = state.rackItems.some(function (i) { return i.id === 'ups'; });
      var rackMissionOk = usedU <= state.rackCapacity && remainU >= 1 && hasPatch && hasMgmt && hasSw && hasUps;

      root.innerHTML =
        '<div class="w05-tabs" role="tablist">' +
          '<button type="button" class="w05-tab' + (state.tab === 'rj45' ? ' active' : '') + '" data-w05-tab="rj45">1. เข้าหัวสาย RJ-45 8 พิน &amp; เครื่อง Cable Tester</button>' +
          '<button type="button" class="w05-tab' + (state.tab === 'rack' ? ' active' : '') + '" data-w05-tab="rack">2. วางแผนจัดตู้ Rack มาตรฐาน 19 นิ้ว (หน่วย U)</button>' +
        '</div>' +

        /* PANEL 1: RJ-45 + Cable Tester */
        '<div class="w05-panel' + (state.tab === 'rj45' ? ' active' : '') + '">' +
          '<div class="w05-card">' +
            '<div class="w05-head">' +
              '<h3 class="w05-title">ห้องปฏิบัติการเรียงสีสาย UTP เข้าหัว RJ-45 และเครื่องทดสอบสาย</h3>' +
              '<span class="w05-badge accent">' + escapeHtml(exp.label) + '</span>' +
            '</div>' +
            '<p class="w05-sub">เลือกชนิดสายเป้าหมาย ปรับลำดับสีสายทองแดงทั้ง 8 พิน (หันเขี้ยวทองแดงเข้าหาตัว นับ P1 ซ้าย → P8 ขวา) แล้วกด <strong>ทดสอบด้วย Cable Tester</strong> เพื่อดูไฟ LED วิ่ง 1–8</p>' +
            '<div class="w05-row">' +
              '<button type="button" class="w05-btn' + (state.targetType === 'straight-b' ? ' accent' : '') + '" data-w05-target="straight-b">สายตรง T568B (PC ↔ Switch)</button>' +
              '<button type="button" class="w05-btn' + (state.targetType === 'straight-a' ? ' accent' : '') + '" data-w05-target="straight-a">สายตรง T568A</button>' +
              '<button type="button" class="w05-btn' + (state.targetType === 'crossover' ? ' accent' : '') + '" data-w05-target="crossover">สายไขว้ Crossover (T568A–B)</button>' +
            '</div>' +

            '<div class="w05-ends">' +
              renderEndEditor('a', 'ปลายสายด้านที่ 1 (Master)', state.endA, exp.a) +
              renderEndEditor('b', 'ปลายสายด้านที่ 2 (Remote)', state.endB, exp.b) +
            '</div>' +

            '<div class="w05-row">' +
              '<button type="button" class="w05-btn primary" data-w05-action="run-test"' + (state.testing ? ' disabled' : '') + '>' + (state.testing ? 'กำลังไล่สัญญาณพิน ' + (state.activePin + 1) + '/8...' : 'กดทดสอบด้วย Cable Tester (LED 1–8)') + '</button>' +
              '<button type="button" class="w05-btn amber" data-w05-action="fault-open">จำลองพิน 6 ขาด (Open)</button>' +
              '<button type="button" class="w05-btn" data-w05-action="fault-swap">จำลองเรียงสีสลับ (Miswire)</button>' +
              '<button type="button" class="w05-btn" data-w05-action="fix-all">จัดเรียงให้ถูกต้อง 100%</button>' +
            '</div>' +

            '<div class="w05-tester" aria-label="เครื่องทดสอบสาย Cable Tester Master และ Remote">' +
              '<div class="w05-tester-unit">' +
                '<div class="w05-tester-title">MASTER UNIT (TX SCAN)</div>' +
                '<div class="w05-leds">' +
                  [1, 2, 3, 4, 5, 6, 7, 8].map(function (n, idx) {
                    var on = state.activePin === idx;
                    return '<div class="w05-led"><span class="w05-bulb' + (on ? ' on' : '') + '"></span><span>' + n + '</span></div>';
                  }).join('') +
                '</div>' +
              '</div>' +
              '<div class="w05-tester-unit">' +
                '<div class="w05-tester-title">REMOTE UNIT (RX DETECT)</div>' +
                '<div class="w05-leds">' +
                  [1, 2, 3, 4, 5, 6, 7, 8].map(function (n, idx) {
                    var lit = state.activePin >= 0 && mappedRemote === idx;
                    var cls = lit ? (activeIsErr ? ' err' : ' on') : '';
                    return '<div class="w05-led"><span class="w05-bulb' + cls + '"></span><span>' + n + '</span></div>';
                  }).join('') +
                '</div>' +
              '</div>' +
            '</div>' +

            (state.testSummary ? (
              '<div class="w05-feedback ' + escapeHtml(state.testSummary.status) + '">' + escapeHtml(state.testSummary.msg) + '</div>'
            ) : (
              '<div class="w05-feedback">เคล็ดลับ: ในตัวอย่างเริ่มต้นปลายด้าน Remote มีการสลับพิน 3 (เขียว) กับพิน 6 (ขาว-เขียว) ลองกด <strong>ทดสอบด้วย Cable Tester</strong> เพื่อดูอาการ Miswire ก่อนแก้ไข!</div>'
            )) +
          '</div>' +
        '</div>' +

        /* PANEL 2: Server Rack Unit (U) Planner */
        '<div class="w05-panel' + (state.tab === 'rack' ? ' active' : '') + '">' +
          '<div class="w05-card">' +
            '<div class="w05-head">' +
              '<h3 class="w05-title">วางแผนจัดเก็บอุปกรณ์ตู้ Rack มาตรฐาน 19 นิ้ว (1U = 1.75 นิ้ว)</h3>' +
              '<span class="w05-badge ' + (remainU < 0 ? 'danger' : (rackMissionOk ? 'success' : 'amber')) + '">ใช้ไปแล้ว ' + usedU + 'U / ' + state.rackCapacity + 'U</span>' +
            '</div>' +
            '<div class="w05-row" style="margin-bottom:12px;">' +
              '<span style="font-size:0.88rem;font-weight:700;color:var(--ink);">เลือกขนาดตู้ Rack:</span>' +
              [6, 9, 12, 15, 24].map(function (sz) {
                return '<button type="button" class="w05-btn sm' + (state.rackCapacity === sz ? ' accent' : '') + '" data-w05-racksize="' + sz + '">' + sz + 'U</button>';
              }).join('') +
              '<span class="w05-badge">ความสูงภายใน: ' + heightInches + ' นิ้ว (' + heightCm + ' ซม.)</span>' +
            '</div>' +

            '<div class="w05-rack-grid">' +
              '<div class="w05-palette">' +
                '<div style="font-weight:700;font-size:0.9rem;color:var(--ink);margin-bottom:2px;">คลิกเพิ่มอุปกรณ์ลงในตู้ Rack:</div>' +
                EQUIP_CATALOG.map(function (eq) {
                  return '<button type="button" class="w05-equip-btn" data-w05-add-eq="' + escapeHtml(eq.id) + '">' +
                    '<span>+ ' + escapeHtml(eq.name) + '</span>' +
                    '<span class="w05-badge">' + eq.u + 'U</span>' +
                  '</button>';
                }).join('') +
                '<div class="w05-row" style="margin-top:6px;">' +
                  '<button type="button" class="w05-btn sm" data-w05-action="clear-rack">นำอุปกรณ์ออกทั้งหมด</button>' +
                '</div>' +
                '<div class="w05-feedback ' + (rackMissionOk ? 'ok' : (remainU < 0 ? 'err' : '')) + '" style="margin-top:4px;">' +
                  '<strong>ภารกิจห้องแล็บ (ใบงานที่ 5):</strong> จัดอุปกรณ์ในตู้ Rack ให้มีครบ <em>Patch Panel + Cable Management + Switch + UPS</em> โดยไม่เกินความจุตู้และเหลือพื้นที่ระบายอากาศอย่างน้อย 1U — ' +
                  (remainU < 0
                    ? 'เกินความจุตู้ไป ' + Math.abs(remainU) + 'U! กรุณาเลือกตู้ใหญ่ขึ้นหรือนำอุปกรณ์ออก'
                    : (rackMissionOk ? 'ผ่านภารกิจสมบูรณ์! เหลือพื้นที่ระบายอากาศ ' + remainU + 'U' : 'ยังขาดอุปกรณ์ตามรายการภารกิจหรือยังไม่มีช่องระบายอากาศ')) +
                '</div>' +
              '</div>' +

              '<div class="w05-cabinet">' +
                '<div class="w05-head" style="margin-bottom:10px;">' +
                  '<span style="font-family:var(--font-mono);font-size:0.84rem;font-weight:700;color:var(--terminal-accent);">19" STANDARD RACK (' + state.rackCapacity + 'U)</span>' +
                  '<span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--terminal-muted);">ว่าง ' + Math.max(0, remainU) + 'U</span>' +
                '</div>' +
                (state.rackItems.length === 0 ? '<div class="w05-rack-slot empty">ยังไม่มีอุปกรณ์ในตู้ — คลิกเพิ่มจากฝั่งซ้าย</div>' : '') +
                state.rackItems.map(function (item, idx) {
                  var acc = 0;
                  for (var k = 0; k <= idx; k++) acc += state.rackItems[k].u;
                  var isOver = acc > state.rackCapacity;
                  return '<div class="w05-rack-slot' + (isOver ? ' over' : '') + '">' +
                    '<span><strong>[' + item.u + 'U]</strong> ' + escapeHtml(item.name) + (isOver ? ' (ล้นตู้!)' : '') + '</span>' +
                    '<button type="button" class="w05-btn sm danger" data-w05-rm-uid="' + item.uid + '">ถอด</button>' +
                  '</div>';
                }).join('') +
                (remainU > 0 ? '<div class="w05-rack-slot empty">พื้นที่ว่างสำรอง / ระบายอากาศ: ' + remainU + 'U (' + (remainU * 1.75).toFixed(2) + ' นิ้ว)</div>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-w05-tab]');
      if (tabBtn) {
        stopTester();
        state.tab = tabBtn.getAttribute('data-w05-tab');
        render();
        return;
      }

      var targetBtn = e.target.closest('[data-w05-target]');
      if (targetBtn) {
        stopTester();
        state.targetType = targetBtn.getAttribute('data-w05-target');
        state.checkedPins = false;
        state.testSummary = null;
        render();
        return;
      }

      var fillBtn = e.target.closest('[data-w05-fill]');
      if (fillBtn) {
        stopTester();
        var parts = fillBtn.getAttribute('data-w05-fill').split(':');
        var seq = parts[1] === 'A' ? T568A.slice() : T568B.slice();
        if (parts[0] === 'a') state.endA = seq;
        else state.endB = seq;
        state.checkedPins = false;
        state.testSummary = null;
        render();
        return;
      }

      var rackSzBtn = e.target.closest('[data-w05-racksize]');
      if (rackSzBtn) {
        state.rackCapacity = parseInt(rackSzBtn.getAttribute('data-w05-racksize'), 10);
        render();
        return;
      }

      var addEqBtn = e.target.closest('[data-w05-add-eq]');
      if (addEqBtn) {
        var eqId = addEqBtn.getAttribute('data-w05-add-eq');
        var found = EQUIP_CATALOG.filter(function (x) { return x.id === eqId; })[0];
        if (found) {
          state.rackItems.push({ uid: state.nextUid++, id: found.id, name: found.name, u: found.u });
          render();
        }
        return;
      }

      var rmBtn = e.target.closest('[data-w05-rm-uid]');
      if (rmBtn) {
        var uid = parseInt(rmBtn.getAttribute('data-w05-rm-uid'), 10);
        state.rackItems = state.rackItems.filter(function (x) { return x.uid !== uid; });
        render();
        return;
      }

      var actBtn = e.target.closest('[data-w05-action]');
      if (actBtn) {
        var act = actBtn.getAttribute('data-w05-action');
        if (act === 'run-test') {
          runTester();
        } else if (act === 'fault-open') {
          stopTester();
          var exp1 = expectedEnds();
          state.endA = exp1.a.slice();
          state.endB = exp1.b.slice();
          state.endB[5] = 'open';
          state.checkedPins = false;
          state.testSummary = null;
          render();
        } else if (act === 'fault-swap') {
          stopTester();
          var exp2 = expectedEnds();
          state.endA = exp2.a.slice();
          state.endB = exp2.b.slice();
          var tmp = state.endB[2];
          state.endB[2] = state.endB[5];
          state.endB[5] = tmp;
          state.checkedPins = false;
          state.testSummary = null;
          render();
        } else if (act === 'fix-all') {
          stopTester();
          var exp3 = expectedEnds();
          state.endA = exp3.a.slice();
          state.endB = exp3.b.slice();
          state.checkedPins = true;
          state.testSummary = diagnoseCable();
          render();
        } else if (act === 'clear-rack') {
          state.rackItems = [];
          render();
        }
      }
    }

    function onChange(e) {
      var sel = e.target.closest('[data-w05-side]');
      if (sel) {
        stopTester();
        var side = sel.getAttribute('data-w05-side');
        var idx = parseInt(sel.getAttribute('data-w05-pin'), 10);
        if (side === 'a') state.endA[idx] = sel.value;
        else state.endB[idx] = sel.value;
        state.checkedPins = false;
        state.testSummary = null;
        render();
      }
    }

    root.addEventListener('click', onClick);
    root.addEventListener('change', onChange);
    render();

    function unmount() {
      stopTester();
      root.removeEventListener('click', onClick);
      root.removeEventListener('change', onChange);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  NetLab.labs.w05 = { mount: mount };
})(window);
