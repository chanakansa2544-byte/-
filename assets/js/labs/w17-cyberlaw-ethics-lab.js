/* ==========================================================================
   Week 17 Interactive Lab: พ.ร.บ. คอมพิวเตอร์ฯ Case Verdict Simulator (6 Cases)
                            + IT Ethics 4 Principles (PAPA) & Next-Gen Tech Matcher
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
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
      award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>'
    };
    var body = map[name] || '<circle cx="12" cy="12" r="9"/>';
    return '<svg class="' + esc(cls || 'nl-ico') + '" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  function injectStyles() {
    if (document.getElementById('w17-lab-style')) return;
    var style = document.createElement('style');
    style.id = 'w17-lab-style';
    style.textContent = [
      '.w17-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); min-width: 0; }',
      '.w17-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w17-tab { min-height: 44px; padding: 10px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-family: var(--font-sans); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }',
      '.w17-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w17-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w17-panel { display: none; min-width: 0; }',
      '.w17-panel.active { display: block; }',
      '.w17-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 16px; align-items: start; }',
      '.w17-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: start; }',
      '.w17-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w17-card-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }',
      '.w17-card-title { margin: 0; font-size: 1.06rem; font-weight: 700; color: var(--ink); display: inline-flex; align-items: center; gap: 8px; }',
      '.w17-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; background: var(--primary-soft); color: var(--primary-ink); border: 1px solid var(--border); }',
      '.w17-badge.accent { background: var(--accent-soft); color: var(--accent-ink); }',
      '.w17-badge.amber { background: var(--amber-soft); color: var(--amber-ink); }',
      '.w17-badge.success { background: var(--success-soft); color: var(--success-ink); }',
      '.w17-badge.danger { background: var(--danger-soft); color: var(--danger-ink); }',
      '.w17-btn { min-height: 44px; padding: 9px 15px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 7px; }',
      '.w17-btn:hover { border-color: var(--primary); }',
      '.w17-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w17-btn.sm { min-height: 38px; padding: 6px 12px; font-size: 0.84rem; }',
      '.w17-case-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }',
      '.w17-case-pill { min-height: 38px; padding: 6px 12px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.84rem; font-weight: 600; cursor: pointer; }',
      '.w17-case-pill.active { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w17-case-pill.solved { border-color: var(--success); }',
      '.w17-case-box { padding: 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); margin-bottom: 12px; }',
      '.w17-sec-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 10px; }',
      '.w17-sec-btn { min-height: 54px; padding: 10px 8px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.86rem; font-weight: 700; cursor: pointer; text-align: center; line-height: 1.35; }',
      '.w17-sec-btn:hover { border-color: var(--primary); }',
      '.w17-sec-btn.selected { background: var(--primary-soft); border-color: var(--primary); color: var(--primary-ink); }',
      '.w17-sec-btn.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w17-sec-btn.err { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '.w17-alert { margin-top: 12px; padding: 12px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); font-size: 0.9rem; line-height: 1.55; }',
      '.w17-alert.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w17-alert.danger { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '.w17-alert.amber { background: var(--amber-soft); border-color: var(--amber); color: var(--amber-ink); }',
      '.w17-ref-table-wrap { overflow-x: auto; }',
      '.w17-ref-table { width: 100%; border-collapse: collapse; font-size: 0.84rem; }',
      '.w17-ref-table th, .w17-ref-table td { padding: 8px 10px; border-bottom: 1px solid var(--border); text-align: left; vertical-align: top; }',
      '.w17-ref-table th { background: var(--surface-muted); color: var(--ink); font-weight: 700; }',
      '.w17-match-list { display: flex; flex-direction: column; gap: 10px; }',
      '.w17-match-row { padding: 12px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); display: flex; flex-direction: column; gap: 8px; }',
      '.w17-match-row.ok { background: var(--success-soft); border-color: var(--success); }',
      '.w17-match-row.err { background: var(--danger-soft); border-color: var(--danger); }',
      '.w17-select { min-height: 40px; width: 100%; min-width: 0; padding: 7px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink); font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600; }',
      '.w17-select:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',
      '@media (max-width: 900px) { .w17-grid, .w17-grid-2 { grid-template-columns: 1fr; } }',
      '@media (max-width: 768px) { .w17-grid, .w17-grid-2 { grid-template-columns: 1fr; } .w17-sec-grid { grid-template-columns: repeat(2, 1fr); } .w17-card { padding: 14px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var SECTIONS = [
    { id: 'm5', label: 'มาตรา 5', short: 'เข้าถึงระบบโดยมิชอบ' },
    { id: 'm7', label: 'มาตรา 7', short: 'เข้าถึงข้อมูลโดยมิชอบ' },
    { id: 'm9', label: 'มาตรา 9', short: 'แก้ไข/ทำลายข้อมูล' },
    { id: 'm10', label: 'มาตรา 10', short: 'รบกวน/DDoS ระบบล่ม' },
    { id: 'm14', label: 'มาตรา 14', short: 'นำเข้าข้อมูลเท็จ/ปลอม' },
    { id: 'm16', label: 'มาตรา 16', short: 'ตัดต่อภาพเสียชื่อเสียง' }
  ];

  var LAW_CASES = [
    {
      id: 'lc1',
      label: 'เคส 1: แอบเดารหัสเราเตอร์',
      actor: 'นักศึกษาแผนกช่างรายหนึ่ง',
      story: 'แอบใช้โปรแกรมสุ่มเดารหัสผ่าน Wi-Fi ห้องพักครูแล้วล็อกอินเข้าหน้า Admin ของเราเตอร์วิทยาลัยโดยไม่ได้รับอนุญาต แม้ยังไม่ได้ลบไฟล์ใดๆ',
      answer: 'm5',
      verdict: 'ผิด พ.ร.บ. คอมพิวเตอร์ฯ มาตรา 5 (เข้าถึงระบบคอมพิวเตอร์ที่มีมาตรการป้องกันโดยมิชอบ)',
      penalty: 'จำคุกไม่เกิน 6 เดือน หรือปรับไม่เกิน 10,000 บาท หรือทั้งจำทั้งปรับ',
      lesson: 'แค่แอบล็อกอินเข้าระบบหรือเราเตอร์ที่มีรหัสผ่านป้องกันโดยไม่มีสิทธิ์ ก็ครบองค์ประกอบความผิดมาตรา 5 ทันที'
    },
    {
      id: 'lc2',
      label: 'เคส 2: ก๊อปไฟล์เงินเดือน',
      actor: 'นายสมชาย (ช่างเทคนิคไอที — กรณีศึกษาใบงานที่ 17)',
      story: 'ระหว่างตรวจ File Server พบไฟล์บัญชีเงินเดือนและข้อมูลส่วนบุคคลผู้บริหารที่ตั้งสิทธิ์ป้องกันไว้ จึงแอบเปิดอ่านและคัดลอกใส่แฟลชไดรฟ์กลับไปอ่านที่บ้านด้วยความอยากรู้อยากเห็น',
      answer: 'm7',
      verdict: 'ผิด พ.ร.บ. คอมพิวเตอร์ฯ มาตรา 7 (เข้าถึงข้อมูลคอมพิวเตอร์ที่มีมาตรการป้องกันโดยมิชอบ)',
      penalty: 'จำคุกไม่เกิน 2 ปี หรือปรับไม่เกิน 40,000 บาท หรือทั้งจำทั้งปรับ',
      lesson: 'แม้เป็นช่างไอทีก็ไม่มีสิทธิ์เปิดดูหรือคัดลอกข้อมูลลับที่ไม่เกี่ยวข้องกับหน้าที่ — ผิดทั้งกฎหมายมาตรา 7 และจรรยาบรรณ Privacy'
    },
    {
      id: 'lc3',
      label: 'เคส 3: แอบลบไฟล์ส่งงาน',
      actor: 'ผู้ใช้งานในห้องปฏิบัติการคอมพิวเตอร์',
      story: 'แอบเข้าเครื่อง File Server กลางของห้องเรียน แล้วลบโฟลเดอร์ไฟล์ส่งงานของเพื่อนกลุ่มอื่นทิ้งและแก้ไขตัวเลขในตารางคะแนนโดยไม่มีสิทธิ์',
      answer: 'm9',
      verdict: 'ผิด พ.ร.บ. คอมพิวเตอร์ฯ มาตรา 9 (ทำให้เสียหาย ทำลาย แก้ไข เปลี่ยนแปลงข้อมูลผู้อื่นโดยมิชอบ)',
      penalty: 'จำคุกไม่เกิน 5 ปี หรือปรับไม่เกิน 100,000 บาท หรือทั้งจำทั้งปรับ',
      lesson: 'การลบ แก้ไข หรือเปลี่ยนแปลงข้อมูลคอมพิวเตอร์ของผู้อื่นโดยไม่ได้รับอนุญาตมีโทษหนักระดับจำคุกสูงสุด 5 ปี'
    },
    {
      id: 'lc4',
      label: 'เคส 4: ยิง DDoS เว็บลงทะเบียน',
      actor: 'กลุ่มผู้ไม่หวังดีออนไลน์',
      story: 'ใช้เครื่องมือยิงทราฟฟิก Flood (DDoS) ถล่มเว็บไซต์ลงทะเบียนเรียนของวิทยาลัยในวันเปิดเทอมจนระบบล่ม นักศึกษาคนอื่นเข้าใช้งานไม่ได้นานหลายชั่วโมง',
      answer: 'm10',
      verdict: 'ผิด พ.ร.บ. คอมพิวเตอร์ฯ มาตรา 10 (รบกวน ขัดขวาง ชะลอ ทำให้ระบบคอมพิวเตอร์ผู้อื่นทำงานไม่ได้)',
      penalty: 'จำคุกไม่เกิน 5 ปี หรือปรับไม่เกิน 100,000 บาท หรือทั้งจำทั้งปรับ',
      lesson: 'การโจมตี DoS/DDoS หรือปล่อยมัลแวร์จนระบบล่มเป็นการทำลายเสาหลัก Availability และผิดมาตรา 10 เต็มๆ'
    },
    {
      id: 'lc5',
      label: 'เคส 5: เว็บปลอมหลอกค่าเทอม',
      actor: 'มิจฉาชีพในกลุ่มโซเชียลสาธารณะ',
      story: 'สร้างข่าวปลอมบิดเบือนว่าวิทยาลัยปิดระบบเดิมและโพสต์ลิงก์หน้าเว็บปลอมหลอกให้นักศึกษาและผู้ปกครองโอนเงินค่าเทอมเข้าบัญชีส่วนตัว',
      answer: 'm14',
      verdict: 'ผิด พ.ร.บ. คอมพิวเตอร์ฯ มาตรา 14 (นำเข้าข้อมูลคอมพิวเตอร์ปลอม/เท็จที่น่าจะเกิดความเสียหายแก่ประชาชน)',
      penalty: 'จำคุกไม่เกิน 5 ปี หรือปรับไม่เกิน 100,000 บาท หรือทั้งจำทั้งปรับ',
      lesson: 'การโพสต์ข้อมูลเท็จ หลอกลวง หรือข่าวปลอมที่สร้างความเสียหายต่อประชาชนเข้าข่ายมาตรา 14 (และอาจผิดฐานฉ้อโกงร่วมด้วย)'
    },
    {
      id: 'lc6',
      label: 'เคส 6: ตัดต่อภาพล้อเพื่อน',
      actor: 'ผู้โพสต์บนสื่อสังคมออนไลน์',
      story: 'นำภาพถ่ายของเพื่อนร่วมห้องไปตัดต่อดัดแปลงในทางเสียหายล้อเลียนแล้วโพสต์เผยแพร่ในกลุ่มสาธารณะจนเพื่อนได้รับความอับอายและเสียชื่อเสียง',
      answer: 'm16',
      verdict: 'ผิด พ.ร.บ. คอมพิวเตอร์ฯ มาตรา 16 (นำเข้าภาพที่สร้าง/ตัดต่อ/ดัดแปลง ทำให้ผู้อื่นเสียชื่อเสียง ถูกดูหมิ่น หรืออับอาย)',
      penalty: 'จำคุกไม่เกิน 3 ปี และปรับไม่เกิน 200,000 บาท',
      lesson: 'การตัดต่อรูปภาพผู้อื่นลงโซเชียลแม้ทำเพื่อความสนุกคึกคะนองก็เป็นความผิดอาญาตามมาตรา 16 มีโทษทั้งจำคุกและปรับสูงถึง 200,000 บาท'
    }
  ];

  var PAPA_ITEMS = [
    { id: 'p1', text: 'ไม่แอบเปิดดูแชต ประวัติส่วนตัว หรือไฟล์บัญชีเงินเดือนผู้อื่นแม้ตนมีสิทธิ์ Admin', ans: 'Privacy' },
    { id: 'p2', text: 'ตรวจสอบความถูกต้องของรายงานผลทดสอบเครือข่ายและไม่ปลอมแปลงบันทึก Traffic Log', ans: 'Accuracy' },
    { id: 'p3', text: 'ติดตั้งระบบปฏิบัติการและซอฟต์แวร์ลิขสิทธิ์ถูกต้อง ไม่ดาวน์โหลดโปรแกรมแคร็กมาใช้ในองค์กร', ans: 'Property' },
    { id: 'p4', text: 'กำหนดสิทธิ์ระบบให้ผู้มีสิทธิ์เข้าถึงทรัพยากรได้เท่าเทียมและปลอดภัย ไม่กีดกันหรือปล่อยช่องโหว่', ans: 'Accessibility' }
  ];

  var PAPA_OPTS = [
    { val: 'Privacy', label: 'Privacy (ความเป็นส่วนตัว)' },
    { val: 'Accuracy', label: 'Accuracy (ความถูกต้องแม่นยำ)' },
    { val: 'Property', label: 'Property (ทรัพย์สินทางปัญญา)' },
    { val: 'Accessibility', label: 'Accessibility (การเข้าถึงอย่างเหมาะสม)' }
  ];

  var TECH_ITEMS = [
    { id: 't1', text: 'ติดตั้งเซ็นเซอร์วัดอุณหภูมิ ความชื้น และกล้องอัจฉริยะนับพันจุดให้เชื่อมต่อส่งข้อมูลผ่านอินเทอร์เน็ต', ans: 'IoT' },
    { id: 't2', text: 'วางเกตเวย์ประมวลผลใกล้เครื่องจักรโรงงาน ลด Latency จาก ~48 ms เหลือ < 5 ms และทำงานได้แม้ WAN หลุด', ans: 'Edge' },
    { id: 't3', text: 'เครือข่ายเซลลูลาร์ความเร็ว 10–20 Gbps ความหน่วง ~1 ms รองรับอุปกรณ์หนาแน่น 1 ล้านชิ้น/ตร.กม.', ans: '5G' },
    { id: 't4', text: 'มาตรฐานไร้สาย IEEE 802.11be ความเร็วสูงสุด ~46 Gbps รวมหลายย่านความถี่พร้อมกันด้วย MLO', ans: 'Wi-Fi 7' },
    { id: 't5', text: 'แยก Control Plane ออกจาก Data Plane มารวมที่ Controller กลาง สั่ง Switch ทุกตัวพร้อมกันผ่าน OpenFlow', ans: 'SDN' }
  ];

  var TECH_OPTS = [
    { val: 'IoT', label: 'IoT (Internet of Things)' },
    { val: 'Edge', label: 'Edge Computing' },
    { val: '5G', label: '5G Cellular Network' },
    { val: 'Wi-Fi 7', label: 'Wi-Fi 7 (IEEE 802.11be)' },
    { val: 'SDN', label: 'SDN (Software-Defined Networking)' }
  ];

  function mount(host, ctx) {
    injectStyles();

    var state = {
      tab: 'law',
      caseIdx: 0,
      lawAns: {},
      lawChecked: {},
      papaAns: {},
      papaChecked: false,
      techAns: {},
      techChecked: false
    };

    host.innerHTML =
      '<div class="w17-lab">' +
        '<div class="w17-tabs" role="tablist">' +
          '<button type="button" class="w17-tab active" data-w17-tab="law" role="tab" aria-selected="true">' + icon('shield') + '<span>1. ศาลจำลอง พ.ร.บ. คอมพิวเตอร์ฯ (6 คดี)</span></button>' +
          '<button type="button" class="w17-tab" data-w17-tab="ethics" role="tab" aria-selected="false">' + icon('cpu') + '<span>2. จรรยาบรรณ PAPA & จับคู่เทคโนโลยีอนาคต</span></button>' +
        '</div>' +

        '<section class="w17-panel active" data-w17-panel="law">' +
          '<div class="w17-grid">' +
            '<div class="w17-card">' +
              '<div class="w17-card-head">' +
                '<h3 class="w17-card-title">' + icon('shield') + '<span>จำลองการวินิจฉัยคดี พ.ร.บ. คอมพิวเตอร์ฯ</span></h3>' +
                '<span class="w17-badge accent" id="w17-law-score">วินิจฉัยถูก 0 / 6 คดี</span>' +
              '</div>' +
              '<div class="w17-case-pills" id="w17-case-pills"></div>' +
              '<div id="w17-case-stage"></div>' +
            '</div>' +

            '<div class="w17-card">' +
              '<div class="w17-card-head">' +
                '<h3 class="w17-card-title">' + icon('award') + '<span>ตารางอ้างอิง พ.ร.บ. คอมพิวเตอร์ฯ 2550 & 2560</span></h3>' +
                '<span class="w17-badge amber">ม.5–26</span>' +
              '</div>' +
              '<div class="w17-ref-table-wrap">' +
                '<table class="w17-ref-table">' +
                  '<thead><tr><th>มาตรา</th><th>ฐานความผิด / หน้าที่</th><th>โทษสูงสุด</th></tr></thead>' +
                  '<tbody>' +
                    '<tr><td><strong>ม.5</strong></td><td>เข้าถึงระบบคอมพิวเตอร์โดยมิชอบ</td><td>คุก ≤ 6 เดือน / ปรับ ≤ 10,000</td></tr>' +
                    '<tr><td><strong>ม.6</strong></td><td>เปิดเผยมาตรการป้องกันระบบโดยมิชอบ</td><td>คุก ≤ 1 ปี / ปรับ ≤ 20,000</td></tr>' +
                    '<tr><td><strong>ม.7</strong></td><td>เข้าถึงข้อมูลที่มีการป้องกันโดยมิชอบ</td><td>คุก ≤ 2 ปี / ปรับ ≤ 40,000</td></tr>' +
                    '<tr><td><strong>ม.9</strong></td><td>แก้ไข/ทำลายข้อมูลผู้อื่นโดยมิชอบ</td><td>คุก ≤ 5 ปี / ปรับ ≤ 100,000</td></tr>' +
                    '<tr><td><strong>ม.10</strong></td><td>รบกวน/ขัดขวางระบบ (DoS/DDoS)</td><td>คุก ≤ 5 ปี / ปรับ ≤ 100,000</td></tr>' +
                    '<tr><td><strong>ม.11</strong></td><td>สแปม/ปกปิดแหล่งที่มา ไม่มีปุ่มยกเลิก</td><td>ปรับ ≤ 100,000 – 200,000</td></tr>' +
                    '<tr><td><strong>ม.14</strong></td><td>นำเข้าข้อมูลเท็จ/ปลอม/ลามกสาธารณะ</td><td>คุก ≤ 5 ปี / ปรับ ≤ 100,000</td></tr>' +
                    '<tr><td><strong>ม.16</strong></td><td>ตัดต่อภาพทำให้ผู้อื่นเสียชื่อเสียง</td><td>คุก ≤ 3 ปี และปรับ ≤ 200,000</td></tr>' +
                    '<tr><td><strong>ม.26</strong></td><td>องค์กร/สถานศึกษาต้องเก็บ Traffic Log</td><td>เก็บไว้ ≥ 90 วัน (ปรับ ≤ 5 แสน)</td></tr>' +
                  '</tbody>' +
                '</table>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="w17-panel" data-w17-panel="ethics">' +
          '<div class="w17-grid-2">' +
            '<div class="w17-card">' +
              '<div class="w17-card-head">' +
                '<h3 class="w17-card-title">' + icon('award') + '<span>จรรยาบรรณวิชาชีพไอที 4 หลัก (PAPA)</span></h3>' +
                '<span class="w17-badge" id="w17-papa-score">0 / 4</span>' +
              '</div>' +
              '<div class="w17-match-list" id="w17-papa-list"></div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">' +
                '<button type="button" class="w17-btn primary sm" data-w17-check-papa="1">' + icon('check') + '<span>ตรวจ PAPA</span></button>' +
                '<button type="button" class="w17-btn sm" data-w17-reset-papa="1">' + icon('refresh') + '<span>รีเซ็ต</span></button>' +
              '</div>' +
            '</div>' +

            '<div class="w17-card">' +
              '<div class="w17-card-head">' +
                '<h3 class="w17-card-title">' + icon('cpu') + '<span>จับคู่เทคโนโลยีเครือข่ายยุคใหม่ (Next-Gen)</span></h3>' +
                '<span class="w17-badge accent" id="w17-tech-score">0 / 5</span>' +
              '</div>' +
              '<div class="w17-match-list" id="w17-tech-list"></div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">' +
                '<button type="button" class="w17-btn primary sm" data-w17-check-tech="1">' + icon('check') + '<span>ตรวจ Next-Gen Tech</span></button>' +
                '<button type="button" class="w17-btn sm" data-w17-reset-tech="1">' + icon('refresh') + '<span>รีเซ็ต</span></button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>';

    var root = host.querySelector('.w17-lab');
    var casePills = host.querySelector('#w17-case-pills');
    var caseStage = host.querySelector('#w17-case-stage');
    var lawScoreEl = host.querySelector('#w17-law-score');
    var papaList = host.querySelector('#w17-papa-list');
    var papaScore = host.querySelector('#w17-papa-score');
    var techList = host.querySelector('#w17-tech-list');
    var techScore = host.querySelector('#w17-tech-score');

    function renderLawPanel() {
      var solved = 0;
      LAW_CASES.forEach(function (c) {
        if (state.lawChecked[c.id] && state.lawAns[c.id] === c.answer) solved++;
      });
      lawScoreEl.textContent = 'วินิจฉัยถูก ' + solved + ' / ' + LAW_CASES.length + ' คดี';
      lawScoreEl.className = 'w17-badge ' + (solved === LAW_CASES.length ? 'success' : 'accent');

      casePills.innerHTML = LAW_CASES.map(function (c, idx) {
        var isSolved = state.lawChecked[c.id] && state.lawAns[c.id] === c.answer;
        var cls = 'w17-case-pill' + (idx === state.caseIdx ? ' active' : '') + (isSolved ? ' solved' : '');
        return '<button type="button" class="' + cls + '" data-w17-case="' + idx + '">' + (isSolved ? '✓ ' : '') + esc(c.label) + '</button>';
      }).join('');

      var cur = LAW_CASES[state.caseIdx];
      var picked = state.lawAns[cur.id] || '';
      var isChecked = !!state.lawChecked[cur.id];
      var isRight = isChecked && picked === cur.answer;

      var secButtons = SECTIONS.map(function (s) {
        var cls = 'w17-sec-btn';
        if (isChecked) {
          if (s.id === cur.answer) cls += ' ok';
          else if (s.id === picked) cls += ' err';
        } else if (s.id === picked) {
          cls += ' selected';
        }
        return '<button type="button" class="' + cls + '" data-w17-sec="' + esc(s.id) + '">' + esc(s.label) + '<br/><span style="font-weight:500;font-size:0.76rem;opacity:0.9;">' + esc(s.short) + '</span></button>';
      }).join('');

      var verdictHtml = '';
      if (isChecked) {
        verdictHtml =
          '<div class="w17-alert ' + (isRight ? 'ok' : 'danger') + '">' +
            '<div><strong>' + (isRight ? 'คำวินิจฉัยถูกต้อง!' : 'ยังไม่ตรงมาตรา — เฉลยคำวินิจฉัย:') + '</strong> ' + esc(cur.verdict) + '</div>' +
            '<div style="margin-top:6px;"><strong>บทลงโทษสูงสุด:</strong> ' + esc(cur.penalty) + '</div>' +
            '<div style="margin-top:6px;"><strong>ข้อคิดวิชาชีพ:</strong> ' + esc(cur.lesson) + '</div>' +
          '</div>';
      }

      caseStage.innerHTML =
        '<div class="w17-case-box">' +
          '<div style="font-size:0.82rem;font-weight:700;color:var(--primary-ink);margin-bottom:4px;">ผู้เกี่ยวข้อง: ' + esc(cur.actor) + '</div>' +
          '<div style="font-size:0.94rem;color:var(--ink);line-height:1.6;">' + esc(cur.story) + '</div>' +
        '</div>' +
        '<div style="font-size:0.88rem;font-weight:700;color:var(--ink);">เลือกมาตราความผิดตาม พ.ร.บ. คอมพิวเตอร์ฯ ที่ตรงกับคดีนี้:</div>' +
        '<div class="w17-sec-grid">' + secButtons + '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">' +
          '<button type="button" class="w17-btn primary" data-w17-check-law="1">' + icon('check') + '<span>อ่านคำพิพากษาจำลอง</span></button>' +
          '<button type="button" class="w17-btn" data-w17-reset-law="1">' + icon('refresh') + '<span>รีเซ็ตทุกคดี</span></button>' +
        '</div>' +
        verdictHtml;
    }

    function renderMatchers() {
      var pScore = 0;
      papaList.innerHTML = PAPA_ITEMS.map(function (item, idx) {
        var val = state.papaAns[item.id] || '';
        var isRight = state.papaChecked && val === item.ans;
        if (isRight) pScore++;
        var rowCls = 'w17-match-row' + (state.papaChecked ? (isRight ? ' ok' : ' err') : '');
        var optsHtml = '<option value="">-- เลือกหลักจรรยาบรรณ PAPA --</option>' +
          PAPA_OPTS.map(function (o) {
            return '<option value="' + esc(o.val) + '"' + (val === o.val ? ' selected' : '') + '>' + esc(o.label) + '</option>';
          }).join('');
        var hint = state.papaChecked && !isRight ? '<div style="font-size:0.82rem;color:var(--danger-ink);font-weight:700;">เฉลย: ' + esc(item.ans) + '</div>' : '';
        return (
          '<div class="' + rowCls + '">' +
            '<div style="font-size:0.88rem;color:var(--ink);line-height:1.5;">' + esc((idx + 1) + '. ' + item.text) + '</div>' +
            '<select class="w17-select" data-w17-papa="' + esc(item.id) + '">' + optsHtml + '</select>' +
            hint +
          '</div>'
        );
      }).join('');
      papaScore.textContent = state.papaChecked ? ('ได้ ' + pScore + ' / ' + PAPA_ITEMS.length) : '0 / ' + PAPA_ITEMS.length;
      papaScore.className = 'w17-badge ' + (state.papaChecked && pScore === PAPA_ITEMS.length ? 'success' : 'primary');

      var tScore = 0;
      techList.innerHTML = TECH_ITEMS.map(function (item, idx) {
        var val = state.techAns[item.id] || '';
        var isRight = state.techChecked && val === item.ans;
        if (isRight) tScore++;
        var rowCls = 'w17-match-row' + (state.techChecked ? (isRight ? ' ok' : ' err') : '');
        var optsHtml = '<option value="">-- เลือกเทคโนโลยีเครือข่ายยุคใหม่ --</option>' +
          TECH_OPTS.map(function (o) {
            return '<option value="' + esc(o.val) + '"' + (val === o.val ? ' selected' : '') + '>' + esc(o.label) + '</option>';
          }).join('');
        var hint = state.techChecked && !isRight ? '<div style="font-size:0.82rem;color:var(--danger-ink);font-weight:700;">เฉลย: ' + esc(item.ans) + '</div>' : '';
        return (
          '<div class="' + rowCls + '">' +
            '<div style="font-size:0.88rem;color:var(--ink);line-height:1.5;">' + esc((idx + 1) + '. ' + item.text) + '</div>' +
            '<select class="w17-select" data-w17-tech="' + esc(item.id) + '">' + optsHtml + '</select>' +
            hint +
          '</div>'
        );
      }).join('');
      techScore.textContent = state.techChecked ? ('ได้ ' + tScore + ' / ' + TECH_ITEMS.length) : '0 / ' + TECH_ITEMS.length;
      techScore.className = 'w17-badge ' + (state.techChecked && tScore === TECH_ITEMS.length ? 'success' : 'accent');
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-w17-tab]');
      if (tabBtn) {
        state.tab = tabBtn.getAttribute('data-w17-tab');
        var tabs = root.querySelectorAll('[data-w17-tab]');
        var panels = root.querySelectorAll('[data-w17-panel]');
        for (var i = 0; i < tabs.length; i++) {
          var active = tabs[i].getAttribute('data-w17-tab') === state.tab;
          tabs[i].classList.toggle('active', active);
          tabs[i].setAttribute('aria-selected', active ? 'true' : 'false');
        }
        for (var j = 0; j < panels.length; j++) {
          panels[j].classList.toggle('active', panels[j].getAttribute('data-w17-panel') === state.tab);
        }
        return;
      }

      var caseBtn = e.target.closest('[data-w17-case]');
      if (caseBtn) {
        state.caseIdx = parseInt(caseBtn.getAttribute('data-w17-case'), 10) || 0;
        renderLawPanel();
        return;
      }

      var secBtn = e.target.closest('[data-w17-sec]');
      if (secBtn) {
        var cur = LAW_CASES[state.caseIdx];
        state.lawAns[cur.id] = secBtn.getAttribute('data-w17-sec');
        state.lawChecked[cur.id] = false;
        renderLawPanel();
        return;
      }

      if (e.target.closest('[data-w17-check-law]')) {
        var curLaw = LAW_CASES[state.caseIdx];
        if (!state.lawAns[curLaw.id]) {
          if (!caseStage.querySelector('.w17-alert')) {
            var warn = document.createElement('div');
            warn.className = 'w17-alert amber';
            warn.textContent = 'กรุณาเลือกมาตราความผิดด้านบนก่อนกดตรวจคำพิพากษาจำลอง';
            caseStage.appendChild(warn);
          }
          return;
        }
        state.lawChecked[curLaw.id] = true;
        renderLawPanel();
        return;
      }

      if (e.target.closest('[data-w17-reset-law]')) {
        state.lawAns = {};
        state.lawChecked = {};
        state.caseIdx = 0;
        renderLawPanel();
        return;
      }

      if (e.target.closest('[data-w17-check-papa]')) {
        state.papaChecked = true;
        renderMatchers();
        return;
      }
      if (e.target.closest('[data-w17-reset-papa]')) {
        state.papaAns = {};
        state.papaChecked = false;
        renderMatchers();
        return;
      }
      if (e.target.closest('[data-w17-check-tech]')) {
        state.techChecked = true;
        renderMatchers();
        return;
      }
      if (e.target.closest('[data-w17-reset-tech]')) {
        state.techAns = {};
        state.techChecked = false;
        renderMatchers();
      }
    }

    function onChange(e) {
      var pKey = e.target.getAttribute('data-w17-papa');
      if (pKey) {
        state.papaAns[pKey] = e.target.value;
        state.papaChecked = false;
        return;
      }
      var tKey = e.target.getAttribute('data-w17-tech');
      if (tKey) {
        state.techAns[tKey] = e.target.value;
        state.techChecked = false;
      }
    }

    root.addEventListener('click', onClick);
    root.addEventListener('change', onChange);

    renderLawPanel();
    renderMatchers();

    function unmount() {
      root.removeEventListener('click', onClick);
      root.removeEventListener('change', onChange);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  NetLab.labs.w17 = { mount: mount };
})(window);
