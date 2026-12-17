/* ==========================================================================
   Week 2 Interactive Lab: PAN / LAN / MAN / WAN Scope Explorer & Classifier
   + IEEE / ISO / IETF Standards Matcher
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
    if (document.getElementById('w02-lab-style')) return;
    var style = document.createElement('style');
    style.id = 'w02-lab-style';
    style.textContent = [
      '.w02-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); min-width: 0; }',
      '.w02-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w02-tab { min-height: 44px; padding: 10px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-family: var(--font-sans); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }',
      '.w02-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w02-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w02-panel { display: none; }',
      '.w02-panel.active { display: flex; flex-direction: column; gap: 16px; }',
      '.w02-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w02-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }',
      '.w02-title { margin: 0; font-size: 1.08rem; font-weight: 700; color: var(--ink); }',
      '.w02-sub { margin: 0 0 12px; font-size: 0.92rem; color: var(--ink-muted); line-height: 1.6; }',
      '.w02-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; background: var(--primary-soft); color: var(--primary-ink); border: 1px solid var(--border); }',
      '.w02-badge.accent { background: var(--accent-soft); color: var(--accent-ink); }',
      '.w02-badge.success { background: var(--success-soft); color: var(--success-ink); }',
      '.w02-badge.amber { background: var(--amber-soft); color: var(--amber-ink); }',
      '.w02-grid { display: grid; grid-template-columns: 0.95fr 1.05fr; gap: 16px; align-items: center; }',
      '.w02-rings { display: flex; align-items: center; justify-content: center; padding: 12px; background: var(--surface-muted); border-radius: var(--radius-xl); border: 1px solid var(--border); min-width: 0; }',
      '.w02-ring { border-radius: 50%; display: flex; align-items: center; justify-content: center; position: relative; border: 2px solid var(--border-strong); transition: background 220ms, border-color 220ms; }',
      '.w02-ring.wan { width: 256px; height: 256px; background: var(--surface); }',
      '.w02-ring.man { width: 196px; height: 196px; background: var(--surface); }',
      '.w02-ring.lan { width: 136px; height: 136px; background: var(--surface); }',
      '.w02-ring.pan { width: 76px; height: 76px; background: var(--surface); }',
      '.w02-ring.active { background: var(--primary-soft); border-color: var(--primary); }',
      '.w02-ring-lbl { position: absolute; top: 5px; font-family: var(--font-mono); font-size: 0.72rem; font-weight: 700; color: var(--ink-muted); }',
      '.w02-ring.pan .w02-ring-lbl { position: static; }',
      '.w02-ring.active > .w02-ring-lbl { color: var(--primary-ink); }',
      '.w02-slider-wrap { display: flex; flex-direction: column; gap: 10px; padding: 14px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); min-width: 0; }',
      '.w02-range { width: 100%; accent-color: var(--primary); min-height: 36px; cursor: pointer; }',
      '.w02-kpi-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }',
      '.w02-kpi { padding: 10px 12px; border-radius: var(--radius-md); background: var(--surface); border: 1px solid var(--border); min-width: 0; }',
      '.w02-kpi-lbl { font-size: 0.76rem; color: var(--ink-subtle); font-weight: 600; }',
      '.w02-kpi-val { font-size: 0.92rem; color: var(--ink); font-weight: 700; margin-top: 2px; }',
      '.w02-btn { min-height: 44px; padding: 9px 16px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }',
      '.w02-btn:hover { border-color: var(--primary); }',
      '.w02-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w02-btn.sm { min-height: 38px; padding: 6px 12px; font-size: 0.84rem; }',
      '.w02-btn.sel { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w02-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }',
      '.w02-case-list { display: flex; flex-direction: column; gap: 10px; }',
      '.w02-case { padding: 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); display: flex; flex-direction: column; gap: 8px; min-width: 0; }',
      '.w02-case.ok { border-color: var(--success); background: var(--success-soft); }',
      '.w02-case.err { border-color: var(--danger); background: var(--danger-soft); }',
      '.w02-case-q { font-size: 0.93rem; font-weight: 700; color: var(--ink); line-height: 1.5; }',
      '.w02-case-note { font-size: 0.84rem; color: var(--ink-muted); line-height: 1.5; }',
      '.w02-std-list { display: flex; flex-direction: column; gap: 10px; }',
      '.w02-std-row { display: grid; grid-template-columns: 165px 1fr; gap: 12px; align-items: center; padding: 12px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); min-width: 0; }',
      '.w02-std-row.ok { border-color: var(--success); background: var(--success-soft); }',
      '.w02-std-row.err { border-color: var(--danger); background: var(--danger-soft); }',
      '.w02-std-code { font-family: var(--font-mono); font-weight: 700; font-size: 0.96rem; color: var(--primary-ink); background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 10px 12px; text-align: center; }',
      '.w02-select { min-height: 42px; width: 100%; min-width: 0; padding: 8px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; }',
      '.w02-select:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',
      '.w02-feedback { margin-top: 12px; padding: 12px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-size: 0.9rem; line-height: 1.6; }',
      '.w02-feedback.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w02-feedback.err { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '@media (max-width: 768px) { .w02-grid { grid-template-columns: 1fr; } .w02-kpi-grid { grid-template-columns: 1fr; } .w02-std-row { grid-template-columns: 1fr; } .w02-card { padding: 14px; } .w02-ring.wan { width: 224px; height: 224px; } .w02-ring.man { width: 170px; height: 170px; } .w02-ring.lan { width: 118px; height: 118px; } .w02-ring.pan { width: 66px; height: 66px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var DISTANCE_STEPS = [
    { label: '2 เมตร', scope: 'PAN', area: 'รอบตัวบุคคล (1 – 10 เมตร)', media: 'Bluetooth / USB / NFC', rtt: '< 2 ms (ระยะประชิด)', example: 'เชื่อมสมาร์ตโฟนกับหูฟังไร้สาย Galaxy Buds หรือ Smartwatch' },
    { label: '8 เมตร', scope: 'PAN', area: 'โต๊ะทำงานส่วนบุคคล (1 – 10 เมตร)', media: 'Bluetooth / Wireless Mouse / Hotspot', rtt: '< 3 ms', example: 'เมาส์ คีย์บอร์ดไร้สาย และแชร์ Hotspot จากมือถือให้โน้ตบุ๊ก' },
    { label: '45 เมตร', scope: 'LAN', area: 'ห้องปฏิบัติการคอมพิวเตอร์ (10 ม. – 1 กม.)', media: 'สาย UTP Cat6 (IEEE 802.3) / Wi-Fi (802.11)', rtt: '< 1 ms (ping 192.168.1.1)', example: 'ห้องแล็บคอมพิวเตอร์ 30 เครื่องเชื่อม Switch และเครื่องพิมพ์เครือข่าย' },
    { label: '350 เมตร', scope: 'LAN', area: 'อาคารสำนักงาน / วิทยาลัย (10 ม. – 1 กม.)', media: 'สาย Fiber Optic Multi-Mode + Switch + AP', rtt: '1 – 2 ms', example: 'เครือข่ายภายในอาคารเรียนหลายชั้นที่องค์กรดูแลเองทั้งหมด' },
    { label: '15 กิโลเมตร', scope: 'MAN', area: 'เขตเทศบาล / เมืองเดียวกัน (10 – 50 กม.)', media: 'Fiber Optic / คลื่นไมโครเวฟ', rtt: '3 – 8 ms', example: 'ระบบกล้อง CCTV สี่แยกไฟแดงเทศบาลนครเชียงใหม่ส่งเข้าศูนย์จราจร' },
    { label: '40 กิโลเมตร', scope: 'MAN', area: 'ข้ามวิทยาเขตในจังหวัดเดียวกัน (10 – 50 กม.)', media: 'Fiber Optic Single-Mode / Metro Ethernet', rtt: '5 – 12 ms', example: 'เชื่อมเครือข่าย LAN ของสาขาวิทยาลัยต่างอำเภอภายในจังหวัดเดียวกัน' },
    { label: '700 กิโลเมตร', scope: 'WAN', area: 'ข้ามจังหวัด / ระดับประเทศ (ไม่จำกัดระยะ)', media: 'โครงข่าย ISP / Fiber Backbone', rtt: '15 – 28 ms (ping 8.8.8.8)', example: 'เครือข่ายตู้ ATM และระบบธนาคารออนไลน์ทั่วประเทศไทย' },
    { label: '12,000 กิโลเมตร', scope: 'WAN', area: 'ข้ามทวีป / ทั่วโลก (ไม่จำกัดระยะ)', media: 'เคเบิลใยแก้วใต้น้ำ / ดาวเทียม / ISP', rtt: '120 – 250 ms', example: 'ระบบอินเทอร์เน็ตโลก (Internet) เชื่อมต่อเซิร์ฟเวอร์ต่างประเทศ' }
  ];

  var CASES = [
    {
      id: 'c1',
      prompt: '1. นักศึกษาจับคู่หูฟังไร้สายกับสมาร์ตโฟนผ่าน Bluetooth ในระยะห่าง 2 เมตร เพื่อฟังสื่อการสอน',
      ans: 'PAN',
      why: 'ระยะ 1–10 เมตรรอบตัวบุคคลผ่าน Bluetooth จัดเป็นเครือข่ายส่วนบุคคล (PAN)'
    },
    {
      id: 'c2',
      prompt: '2. ห้องปฏิบัติการคอมพิวเตอร์ ปวช.1 เชื่อมเครื่อง PC 30 เครื่องและเครื่องพิมพ์ผ่านสาย UTP Cat6 เข้า Switch ภายในอาคารเดียวกัน',
      ans: 'LAN',
      why: 'ครอบคลุมระยะ 10 ม. – 1 กม. ภายในห้อง/อาคารเดียวกัน ดูแลเองทั้งหมด คือ LAN'
    },
    {
      id: 'c3',
      prompt: '3. เทศบาลนครเชียงใหม่เชื่อมสัญญาณภาพกล้อง CCTV ตามสี่แยกทั่วเขตเมืองระยะ 25 กิโลเมตร ส่งกลับศูนย์ควบคุมด้วยสาย Fiber Optic',
      ans: 'MAN',
      why: 'เชื่อมโยงหลายจุดภายในเขตเมืองหรือจังหวัดเดียวกันระยะ 10–50 กม. คือ MAN'
    },
    {
      id: 'c4',
      prompt: '4. ธนาคารเชื่อมระบบตู้ ATM และฐานข้อมูลสาขาทั่วประเทศไทยเข้ากับสำนักงานใหญ่กรุงเทพฯ ผ่านโครงข่ายผู้ให้บริการโทรคมนาคม (ISP)',
      ans: 'WAN',
      why: 'เชื่อมโยงข้ามจังหวัด/ระดับประเทศไม่จำกัดระยะทางผ่านโครงข่าย ISP คือ WAN'
    },
    {
      id: 'c5',
      prompt: '5. นักศึกษารันคำสั่ง tracert 8.8.8.8 จากห้องแล็บเพื่อส่งข้อมูลออกจาก Gateway 192.168.1.1 ผ่านหลายด่านเราเตอร์ไปยังเซิร์ฟเวอร์ Google ต่างประเทศ',
      ans: 'WAN',
      why: 'การออกสู่อินเทอร์เน็ตโลกผ่าน ISP ไปยังเซิร์ฟเวอร์ปลายทางข้ามประเทศจัดเป็นเครือข่าย WAN'
    }
  ];

  var STANDARDS = [
    {
      id: 'std1',
      code: 'IEEE 802.3',
      ans: 'มาตรฐานเครือข่ายท้องถิ่นแบบมีสาย Ethernet (สาย UTP / Fiber 100M–10G)',
      hint: 'ใช้กับพอร์ตสายแลน Ethernet ในห้องปฏิบัติการ'
    },
    {
      id: 'std2',
      code: 'IEEE 802.11',
      ans: 'มาตรฐานเครือข่ายไร้สายท้องถิ่น Wi-Fi / WLAN (เช่น 802.11ac, 802.11ax)',
      hint: 'ใช้กับ Access Point และสัญญาณ Wi-Fi'
    },
    {
      id: 'std3',
      code: 'IEEE 802.15',
      ans: 'มาตรฐานเครือข่ายส่วนบุคคลไร้สายระยะใกล้ WPAN (Bluetooth / Zigbee)',
      hint: 'ใช้กับอุปกรณ์ PAN ระยะสั้น 1–10 เมตร'
    },
    {
      id: 'std4',
      code: 'ISO / OSI',
      ans: 'องค์กรมาตรฐานสากลผู้กำหนดแบบจำลองอ้างอิงการสื่อสาร OSI 7 Layers',
      hint: 'กรอบแบ่งชั้นสื่อสาร 7 ชั้นสากล'
    },
    {
      id: 'std5',
      code: 'IETF',
      ans: 'องค์กรกำหนดมาตรฐานโพรโทคอลอินเทอร์เน็ต TCP/IP, IPv4/IPv6 และเอกสาร RFC',
      hint: 'ดูแลมาตรฐานการทำงานของระบบอินเทอร์เน็ตโลก'
    }
  ];

  var STD_OPTIONS = [
    'มาตรฐานเครือข่ายท้องถิ่นแบบมีสาย Ethernet (สาย UTP / Fiber 100M–10G)',
    'มาตรฐานเครือข่ายไร้สายท้องถิ่น Wi-Fi / WLAN (เช่น 802.11ac, 802.11ax)',
    'มาตรฐานเครือข่ายส่วนบุคคลไร้สายระยะใกล้ WPAN (Bluetooth / Zigbee)',
    'องค์กรมาตรฐานสากลผู้กำหนดแบบจำลองอ้างอิงการสื่อสาร OSI 7 Layers',
    'องค์กรกำหนดมาตรฐานโพรโทคอลอินเทอร์เน็ต TCP/IP, IPv4/IPv6 และเอกสาร RFC'
  ];

  function mount(host, ctx) {
    injectStyles();

    var state = {
      tab: 'scope',
      stepIdx: 2,
      casePicks: {},
      caseChecked: false,
      stdPicks: {},
      stdChecked: false
    };

    var root = document.createElement('div');
    root.className = 'w02-lab';
    host.innerHTML = '';
    host.appendChild(root);

    function render() {
      var cur = DISTANCE_STEPS[state.stepIdx];
      var caseScore = 0;
      if (state.caseChecked) {
        CASES.forEach(function (c) {
          if (state.casePicks[c.id] === c.ans) caseScore++;
        });
      }
      var stdScore = 0;
      if (state.stdChecked) {
        STANDARDS.forEach(function (s) {
          if (state.stdPicks[s.id] === s.ans) stdScore++;
        });
      }

      root.innerHTML =
        '<div class="w02-tabs" role="tablist">' +
          '<button type="button" class="w02-tab' + (state.tab === 'scope' ? ' active' : '') + '" data-w02-tab="scope">1. สำรวจขอบเขต PAN / LAN / MAN / WAN</button>' +
          '<button type="button" class="w02-tab' + (state.tab === 'standards' ? ' active' : '') + '" data-w02-tab="standards">2. จับคู่มาตรฐาน IEEE / ISO / IETF</button>' +
        '</div>' +

        /* PANEL 1 */
        '<div class="w02-panel' + (state.tab === 'scope' ? ' active' : '') + '">' +
          '<div class="w02-card">' +
            '<div class="w02-head">' +
              '<h3 class="w02-title">แผนที่ขอบเขตเครือข่ายตามระยะทาง (Interactive Scope Explorer)</h3>' +
              '<span class="w02-badge accent">ระยะ: ' + escapeHtml(cur.label) + ' → ' + escapeHtml(cur.scope) + '</span>' +
            '</div>' +
            '<div class="w02-grid">' +
              '<div class="w02-rings" aria-label="แผนภาพวงซ้อนขอบเขตเครือข่าย PAN LAN MAN WAN">' +
                '<div class="w02-ring wan' + (cur.scope === 'WAN' ? ' active' : '') + '">' +
                  '<span class="w02-ring-lbl">WAN (โลก)</span>' +
                  '<div class="w02-ring man' + (cur.scope === 'MAN' ? ' active' : '') + '">' +
                    '<span class="w02-ring-lbl">MAN (เมือง)</span>' +
                    '<div class="w02-ring lan' + (cur.scope === 'LAN' ? ' active' : '') + '">' +
                      '<span class="w02-ring-lbl">LAN (อาคาร)</span>' +
                      '<div class="w02-ring pan' + (cur.scope === 'PAN' ? ' active' : '') + '">' +
                        '<span class="w02-ring-lbl">PAN</span>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<div class="w02-slider-wrap">' +
                '<label for="w02-dist-slider" style="font-weight:700;font-size:0.92rem;color:var(--ink);">เลื่อนปรับระยะทางเชื่อมต่อ: <span style="color:var(--primary-ink);">' + escapeHtml(cur.label) + '</span></label>' +
                '<input id="w02-dist-slider" class="w02-range" type="range" min="0" max="' + (DISTANCE_STEPS.length - 1) + '" value="' + state.stepIdx + '">' +
                '<div class="w02-kpi-grid">' +
                  '<div class="w02-kpi"><div class="w02-kpi-lbl">ประเภทเครือข่าย</div><div class="w02-kpi-val" style="color:var(--primary-ink);">' + escapeHtml(cur.scope) + '</div></div>' +
                  '<div class="w02-kpi"><div class="w02-kpi-lbl">ขอบเขตพื้นที่</div><div class="w02-kpi-val">' + escapeHtml(cur.area) + '</div></div>' +
                  '<div class="w02-kpi"><div class="w02-kpi-lbl">สื่อกลาง / เทคโนโลยีหลัก</div><div class="w02-kpi-val">' + escapeHtml(cur.media) + '</div></div>' +
                  '<div class="w02-kpi"><div class="w02-kpi-lbl">เวลาตอบสนองเฉลี่ย (RTT)</div><div class="w02-kpi-val">' + escapeHtml(cur.rtt) + '</div></div>' +
                '</div>' +
                '<div class="w02-feedback" style="margin-top:4px;"><strong>ตัวอย่างใช้งานจริง:</strong> ' + escapeHtml(cur.example) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="w02-card">' +
            '<div class="w02-head">' +
              '<h3 class="w02-title">ภารกิจจำแนก 5 สถานการณ์จริงในงานช่างเครือข่าย</h3>' +
              '<span class="w02-badge ' + (state.caseChecked && caseScore === 5 ? 'success' : 'amber') + '">' +
                (state.caseChecked ? ('คะแนน: ' + caseScore + '/5') : 'เลือก PAN / LAN / MAN / WAN') +
              '</span>' +
            '</div>' +
            '<div class="w02-case-list">' +
              CASES.map(function (c) {
                var picked = state.casePicks[c.id] || '';
                var cls = state.caseChecked ? (picked === c.ans ? ' ok' : ' err') : '';
                return '<div class="w02-case' + cls + '">' +
                  '<div class="w02-case-q">' + escapeHtml(c.prompt) + '</div>' +
                  '<div class="w02-row">' +
                    ['PAN', 'LAN', 'MAN', 'WAN'].map(function (sc) {
                      return '<button type="button" class="w02-btn sm' + (picked === sc ? ' sel' : '') + '" data-w02-case="' + escapeHtml(c.id) + '" data-w02-val="' + sc + '">' + sc + '</button>';
                    }).join('') +
                  '</div>' +
                  (state.caseChecked ? '<div class="w02-case-note"><strong>เฉลย: ' + escapeHtml(c.ans) + '</strong> — ' + escapeHtml(c.why) + '</div>' : '') +
                '</div>';
              }).join('') +
            '</div>' +
            '<div class="w02-row" style="margin-top:12px;">' +
              '<button type="button" class="w02-btn primary" data-w02-action="check-cases">ตรวจคำตอบทั้ง 5 เคส</button>' +
              '<button type="button" class="w02-btn" data-w02-action="reset-cases">ล้างคำตอบ</button>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* PANEL 2: Standards Matcher */
        '<div class="w02-panel' + (state.tab === 'standards' ? ' active' : '') + '">' +
          '<div class="w02-card">' +
            '<div class="w02-head">' +
              '<h3 class="w02-title">จับคู่องค์กรและมาตรฐานสากล (IEEE 802.3 / 802.11 / 802.15 / ISO / IETF)</h3>' +
              '<span class="w02-badge ' + (state.stdChecked && stdScore === 5 ? 'success' : '') + '">' +
                (state.stdChecked ? ('คะแนน: ' + stdScore + '/5') : 'จับคู่ให้ครบ 5 มาตรฐาน') +
              '</span>' +
            '</div>' +
            '<p class="w02-sub">เลือกคำอธิบายที่ตรงกับรหัสมาตรฐานและองค์กรสากลแต่ละรายการ เพื่อเตรียมพร้อมสำหรับข้อสอบทฤษฎีสัปดาห์ที่ 2</p>' +
            '<div class="w02-std-list">' +
              STANDARDS.map(function (s) {
                var val = state.stdPicks[s.id] || '';
                var cls = state.stdChecked ? (val === s.ans ? ' ok' : ' err') : '';
                return '<div class="w02-std-row' + cls + '">' +
                  '<div class="w02-std-code">' + escapeHtml(s.code) + '</div>' +
                  '<div style="display:flex;flex-direction:column;gap:6px;min-width:0;">' +
                    '<select class="w02-select" data-w02-std="' + escapeHtml(s.id) + '" aria-label="' + escapeHtml(s.code) + '">' +
                      '<option value="">-- เลือกความหมายและขอบเขตมาตรฐาน --</option>' +
                      STD_OPTIONS.map(function (opt) {
                        return '<option value="' + escapeHtml(opt) + '"' + (val === opt ? ' selected' : '') + '>' + escapeHtml(opt) + '</option>';
                      }).join('') +
                    '</select>' +
                    (state.stdChecked && val !== s.ans ? '<div class="w02-case-note">คำใบ้: ' + escapeHtml(s.hint) + '</div>' : '') +
                  '</div>' +
                '</div>';
              }).join('') +
            '</div>' +
            '<div class="w02-row" style="margin-top:12px;">' +
              '<button type="button" class="w02-btn primary" data-w02-action="check-std">ตรวจการจับคู่มาตรฐาน</button>' +
              '<button type="button" class="w02-btn" data-w02-action="solve-std">ดูเฉลยทั้งหมด</button>' +
              '<button type="button" class="w02-btn" data-w02-action="reset-std">ล้างคำตอบ</button>' +
            '</div>' +
            (state.stdChecked ? (
              '<div class="w02-feedback ' + (stdScore === 5 ? 'ok' : 'err') + '">' +
                (stdScore === 5
                  ? 'ยอดเยี่ยม! คุณจำรหัสมาตรฐาน IEEE 802.3 (Ethernet), 802.11 (Wi-Fi), 802.15 (WPAN), ISO/OSI และ IETF ได้แม่นยำครบ 5/5'
                  : 'จับคู่ถูก ' + stdScore + '/5 รายการ ลองสังเกตคำใบ้ในรายการกรอบสีแดงแล้วปรับเลือกใหม่ได้เลย') +
              '</div>'
            ) : '') +
          '</div>' +
        '</div>';
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-w02-tab]');
      if (tabBtn) {
        state.tab = tabBtn.getAttribute('data-w02-tab');
        render();
        return;
      }

      var caseBtn = e.target.closest('[data-w02-case]');
      if (caseBtn) {
        state.casePicks[caseBtn.getAttribute('data-w02-case')] = caseBtn.getAttribute('data-w02-val');
        state.caseChecked = false;
        render();
        return;
      }

      var actBtn = e.target.closest('[data-w02-action]');
      if (actBtn) {
        var act = actBtn.getAttribute('data-w02-action');
        if (act === 'check-cases') {
          state.caseChecked = true;
          render();
        } else if (act === 'reset-cases') {
          state.casePicks = {};
          state.caseChecked = false;
          render();
        } else if (act === 'check-std') {
          state.stdChecked = true;
          render();
        } else if (act === 'solve-std') {
          STANDARDS.forEach(function (s) { state.stdPicks[s.id] = s.ans; });
          state.stdChecked = true;
          render();
        } else if (act === 'reset-std') {
          state.stdPicks = {};
          state.stdChecked = false;
          render();
        }
      }
    }

    function onInput(e) {
      if (e.target && e.target.id === 'w02-dist-slider') {
        state.stepIdx = parseInt(e.target.value, 10) || 0;
        render();
      }
    }

    function onChange(e) {
      var stdSel = e.target.closest('[data-w02-std]');
      if (stdSel) {
        state.stdPicks[stdSel.getAttribute('data-w02-std')] = stdSel.value;
        state.stdChecked = false;
      }
    }

    root.addEventListener('click', onClick);
    root.addEventListener('input', onInput);
    root.addEventListener('change', onChange);
    render();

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

  NetLab.labs.w02 = { mount: mount };
})(window);
