/* ==========================================================================
   Week 16 Interactive Lab: Advanced Search Operator Query Builder (4 Missions)
                            + Cloud Responsibility (IaaS/PaaS/SaaS) & 3-2-1 Validator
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
      search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
      cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
      check: '<polyline points="20 6 9 17 4 12"/>',
      refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
      shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'
    };
    var body = map[name] || '<circle cx="12" cy="12" r="9"/>';
    return '<svg class="' + esc(cls || 'nl-ico') + '" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  function injectStyles() {
    if (document.getElementById('w16-lab-style')) return;
    var style = document.createElement('style');
    style.id = 'w16-lab-style';
    style.textContent = [
      '.w16-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); min-width: 0; }',
      '.w16-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w16-tab { min-height: 44px; padding: 10px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-family: var(--font-sans); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }',
      '.w16-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w16-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w16-panel { display: none; min-width: 0; }',
      '.w16-panel.active { display: block; }',
      '.w16-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 16px; align-items: start; }',
      '.w16-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w16-card-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }',
      '.w16-card-title { margin: 0; font-size: 1.06rem; font-weight: 700; color: var(--ink); display: inline-flex; align-items: center; gap: 8px; }',
      '.w16-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; background: var(--primary-soft); color: var(--primary-ink); border: 1px solid var(--border); }',
      '.w16-badge.accent { background: var(--accent-soft); color: var(--accent-ink); }',
      '.w16-badge.amber { background: var(--amber-soft); color: var(--amber-ink); }',
      '.w16-badge.success { background: var(--success-soft); color: var(--success-ink); }',
      '.w16-badge.danger { background: var(--danger-soft); color: var(--danger-ink); }',
      '.w16-btn { min-height: 44px; padding: 8px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.88rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }',
      '.w16-btn:hover { border-color: var(--primary); }',
      '.w16-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w16-btn.accent { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w16-btn.sm { min-height: 36px; padding: 6px 11px; font-size: 0.82rem; }',
      '.w16-mission-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }',
      '.w16-mission-pill { min-height: 38px; padding: 6px 12px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.84rem; font-weight: 600; cursor: pointer; }',
      '.w16-mission-pill.active { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w16-mission-pill.done { border-color: var(--success); }',
      '.w16-form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }',
      '.w16-field { display: flex; flex-direction: column; gap: 5px; min-width: 0; }',
      '.w16-field.full { grid-column: 1 / -1; }',
      '.w16-label { font-size: 0.84rem; font-weight: 700; color: var(--ink); }',
      '.w16-input, .w16-select { min-height: 40px; width: 100%; min-width: 0; padding: 7px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; }',
      '.w16-input:focus, .w16-select:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',
      '.w16-query-box { margin-top: 12px; padding: 12px 14px; border-radius: var(--radius-lg); background: var(--terminal-bg); border: 1px solid var(--terminal-border); color: var(--terminal-accent); font-family: var(--font-mono); font-size: 0.9rem; word-break: break-word; }',
      '.w16-serp-list { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }',
      '.w16-serp-item { padding: 12px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); min-width: 0; }',
      '.w16-serp-item.official { border-left: 4px solid var(--success); }',
      '.w16-serp-item.ad { border-left: 4px solid var(--danger); }',
      '.w16-serp-url { font-family: var(--font-mono); font-size: 0.78rem; color: var(--primary-ink); word-break: break-all; }',
      '.w16-serp-title { font-size: 0.96rem; font-weight: 700; color: var(--ink); margin: 4px 0; }',
      '.w16-serp-snip { font-size: 0.85rem; color: var(--ink-muted); line-height: 1.5; margin: 0; }',
      '.w16-alert { margin-top: 12px; padding: 12px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); font-size: 0.9rem; line-height: 1.55; }',
      '.w16-alert.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w16-alert.danger { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '.w16-alert.amber { background: var(--amber-soft); border-color: var(--amber); color: var(--amber-ink); }',
      '.w16-stack { display: flex; flex-direction: column; gap: 7px; margin-top: 12px; }',
      '.w16-layer { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 9px 12px; border-radius: var(--radius-md); border: 1px solid var(--border); font-size: 0.88rem; font-weight: 700; }',
      '.w16-layer.cust { background: var(--accent-soft); color: var(--accent-ink); border-color: var(--accent); }',
      '.w16-layer.prov { background: var(--primary-soft); color: var(--primary-ink); border-color: var(--primary); }',
      '.w16-quiz-item { padding: 12px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); margin-top: 10px; }',
      '.w16-choice-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }',
      '.w16-rule-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 12px; }',
      '.w16-rule-box { padding: 12px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); font-size: 0.86rem; line-height: 1.45; }',
      '.w16-rule-box.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w16-rule-box.err { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '@media (max-width: 900px) { .w16-grid { grid-template-columns: 1fr; } }',
      '@media (max-width: 768px) { .w16-grid { grid-template-columns: 1fr; } .w16-form-grid { grid-template-columns: 1fr; } .w16-rule-grid { grid-template-columns: 1fr; } .w16-card { padding: 14px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var DOCS = [
    {
      id: 'd1',
      domain: 'cisco.com',
      url: 'https://www.cisco.com/c/en/us/products/collateral/catalyst-2960-datasheet.pdf',
      filetype: 'pdf',
      title: 'Cisco Catalyst 2960-X Series Switches Data Sheet (Official PDF)',
      snippet: 'คู่มือสเปกทางการของสวิตช์ Cisco Catalyst 2960 รองรับ 24/48 พอร์ต Gigabit PoE และ VLAN สำหรับงาน SOHO และ Enterprise',
      tags: ['cisco', 'catalyst 2960', 'datasheet', 'switch', 'soho'],
      official: true,
      craap: 'CRAAP 5/5 (ผู้ผลิตทางการ)'
    },
    {
      id: 'd2',
      domain: 'learn.microsoft.com',
      url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/dns-event-id-4013',
      filetype: 'html',
      title: 'Troubleshoot Event ID 4013 — DNS Server waiting for Active Directory',
      snippet: 'แนวทางแก้ไขปัญหา Windows Server DNS Event ID 4013 อย่างเป็นทางการจาก Microsoft Learn พร้อมขั้นตอนตรวจสอบ AD Sync',
      tags: ['event id 4013', 'dns server', 'windows server', 'troubleshoot'],
      official: true,
      craap: 'CRAAP 5/5 (Microsoft Docs)'
    },
    {
      id: 'd3',
      domain: 'intel.com',
      url: 'https://www.intel.com/content/www/us/en/download/intel-ethernet-i219-v-windows-11.html',
      filetype: 'html',
      title: 'Intel Ethernet Connection I219-V Driver for Windows 11 (Official)',
      snippet: 'ดาวน์โหลดไดรเวอร์การ์ดแลน Intel I219-V แท้สำหรับ Windows 11 64-bit ตรวจสอบลายเซ็นดิจิทัลปลอดภัยจากมัลแวร์',
      tags: ['intel', 'i219-v', 'driver', 'windows 11', 'nic'],
      official: true,
      craap: 'CRAAP 5/5 (ผู้ผลิตทางการ)'
    },
    {
      id: 'd4',
      domain: 'tiaonline.org',
      url: 'https://standards.tiaonline.org/assets/t568b-rj45-color-code-diagram.png',
      filetype: 'png',
      title: 'T568B Color Code Pinout Diagram — RJ-45 8-Pin Standard (PNG)',
      snippet: 'ภาพผังลำดับสีสาย UTP มาตรฐาน T568B (ขาวส้ม-ส้ม-ขาวเขียว-น้ำเงิน-ขาวน้ำเงิน-เขียว-ขาวน้ำตาล-น้ำตาล) ฉบับชัดเจน',
      tags: ['t568b', 'diagram', 'color code', 'rj-45', 'pinout'],
      official: true,
      craap: 'CRAAP 5/5 (สถาบันมาตรฐาน)'
    },
    {
      id: 'd5',
      domain: 'ietf.org',
      url: 'https://www.ietf.org/rfc/rfc1918-private-internet.pdf',
      filetype: 'pdf',
      title: 'RFC 1918 — Address Allocation for Private Internets (PDF)',
      snippet: 'เอกสารมาตรฐาน IETF ระบุช่วง Private IPv4 (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) สำหรับเครือข่ายภายในองค์กร',
      tags: ['rfc 1918', 'private ip', 'ipv4', 'ietf'],
      official: true,
      craap: 'CRAAP 5/5 (องค์กร IETF)'
    },
    {
      id: 'd6',
      domain: 'promo-gear-shop.example',
      url: 'https://promo-gear-shop.example/best-gaming-router-cisco-2960-deal',
      filetype: 'html',
      title: '[โฆษณาแฝง] ซื้อ Gaming Switch ลด 50% แรงกว่า Cisco Catalyst 2960!',
      snippet: 'โปรโมชัน Gaming Router และ Switch ราคาถูก สั่งซื้อวันนี้แถมสายแลน gaming ฟรี ไม่มีแหล่งอ้างอิงสเปก',
      tags: ['cisco', 'catalyst 2960', 'datasheet', 'gaming', 'router', 'ad'],
      official: false,
      craap: 'ไม่ผ่าน CRAAP (โฆษณาแฝง)'
    },
    {
      id: 'd7',
      domain: 'free-drivers-crack.example',
      url: 'https://free-drivers-crack.example/intel-i219-v-driver-gaming-booster.html',
      filetype: 'html',
      title: '[เสี่ยงมัลแวร์] โหลด Intel I219-V Driver + Gaming Booster ฟรี 1 คลิก',
      snippet: 'เว็บไม่ทราบแหล่งที่มา แจกตัวติดตั้งไดรเวอร์ดัดแปลงพร้อมโฆษณาป๊อปอัปจำนวนมาก เสี่ยงติดมัลแวร์และ Adware',
      tags: ['intel', 'i219-v', 'driver', 'windows 11', 'gaming', 'crack'],
      official: false,
      craap: 'ไม่ผ่าน CRAAP (ไร้ความน่าเชื่อถือ)'
    },
    {
      id: 'd8',
      domain: 'random-blog.example',
      url: 'https://random-blog.example/2014/old-t568b-diagram-review.jpg',
      filetype: 'jpg',
      title: 'บล็อกเก่าปี 2014: สรุปวิธีเข้าหัวสาย T568B แบบย่อ (JPG)',
      snippet: 'ภาพประกอบ T568B diagram ขนาดเล็กจากบล็อกส่วนตัวที่อัปเดตล่าสุดปี 2014 ไม่มีเอกสารอ้างอิงทางการ',
      tags: ['t568b', 'diagram', 'color code', 'blog'],
      official: true,
      craap: 'CRAAP 3/5 (ภาพ JPG อ้างอิงเบื้องต้น)'
    }
  ];

  var MISSIONS = [
    {
      id: 'm1',
      label: 'ภารกิจ 1: Cisco 2960 PDF',
      brief: 'ค้นหาคู่มือ Datasheet สวิตช์ "Catalyst 2960" เฉพาะไฟล์ PDF จากเว็บ cisco.com และตัดคำว่า gaming ออก',
      targetDocId: 'd1',
      hint: 'ใช้ exact: Catalyst 2960, site: cisco.com, filetype: pdf, exclude: gaming',
      validate: function (q) {
        return q.site.toLowerCase().indexOf('cisco.com') !== -1 &&
          q.filetype.toLowerCase() === 'pdf' &&
          (q.exact.toLowerCase().indexOf('2960') !== -1 || q.keyword.toLowerCase().indexOf('2960') !== -1) &&
          q.exclude.toLowerCase().indexOf('gaming') !== -1;
      }
    },
    {
      id: 'm2',
      label: 'ภารกิจ 2: DNS Event ID 4013',
      brief: 'ค้นหาวิธีแก้ปัญหา "Event ID 4013" ของ DNS Server จากเว็บไซต์ทางการ learn.microsoft.com',
      targetDocId: 'd2',
      hint: 'ใช้ exact: Event ID 4013, keyword: DNS Server, site: learn.microsoft.com',
      validate: function (q) {
        return q.site.toLowerCase().indexOf('learn.microsoft.com') !== -1 &&
          (q.exact.toLowerCase().indexOf('4013') !== -1 || q.keyword.toLowerCase().indexOf('4013') !== -1);
      }
    },
    {
      id: 'm3',
      label: 'ภารกิจ 3: ไดรเวอร์ Intel แท้',
      brief: 'ค้นหาไดรเวอร์การ์ดแลน Intel I219-V สำหรับ Windows 11 จากเว็บผู้ผลิต intel.com โดยตัดคำว่า gaming ออก',
      targetDocId: 'd3',
      hint: 'ใช้ keyword: Intel I219-V driver Windows 11, site: intel.com, exclude: gaming',
      validate: function (q) {
        return q.site.toLowerCase().indexOf('intel.com') !== -1 &&
          (q.keyword.toLowerCase().indexOf('i219') !== -1 || q.exact.toLowerCase().indexOf('i219') !== -1);
      }
    },
    {
      id: 'm4',
      label: 'ภารกิจ 4: ภาพสีสาย T568B',
      brief: 'ค้นหาภาพผังสีสายแลน "T568B" แบบไฟล์ png หรือใช้ตัวดำเนินการ OR ระหว่าง png กับ jpg',
      targetDocId: 'd4',
      hint: 'ใช้ exact: T568B, filetype: png (หรือใส่ OR: filetype:jpg)',
      validate: function (q) {
        var hasT568B = q.exact.toLowerCase().indexOf('t568b') !== -1 || q.keyword.toLowerCase().indexOf('t568b') !== -1;
        var hasImg = q.filetype.toLowerCase() === 'png' || q.orTerm.toLowerCase().indexOf('jpg') !== -1 || q.orTerm.toLowerCase().indexOf('png') !== -1;
        return hasT568B && hasImg;
      }
    }
  ];

  var CLOUD_LAYERS = [
    { key: 'data', label: 'ข้อมูลและสิทธิ์ผู้ใช้ (Data & Access Control)' },
    { key: 'app', label: 'แอปพลิเคชัน / ซอร์สโค้ด (Applications)' },
    { key: 'runtime', label: 'รันไทม์และฐานข้อมูล (Runtime / Middleware)' },
    { key: 'os', label: 'ระบบปฏิบัติการ (Operating System & Patches)' },
    { key: 'virt', label: 'ระบบเสมือน (Virtualization / Hypervisor)' },
    { key: 'hw', label: 'เซิร์ฟเวอร์ เครือข่าย และศูนย์ข้อมูล (Physical Hardware)' }
  ];

  var CLOUD_MODELS = {
    onprem: { name: 'On-Premises', customerCount: 6, desc: 'องค์กรซื้อฮาร์ดแวร์ ดูแลไฟฟ้า ตู้ Rack, OS และแอปพลิเคชันเอง 100%', examples: 'Server ในห้อง Data Center วิทยาลัย' },
    iaas: { name: 'IaaS (Infrastructure)', customerCount: 4, desc: 'เช่าเครื่องเสมือน/เครือข่ายจากผู้ให้บริการ แต่ผู้ใช้งานยังต้องติดตั้งและอัปเดต OS + App เอง', examples: 'AWS EC2, Google Compute Engine, Azure VM' },
    paas: { name: 'PaaS (Platform)', customerCount: 2, desc: 'ผู้ให้บริการดูแลฮาร์ดแวร์ OS และ Runtime ให้พร้อม นักพัฒนาดูแลเฉพาะโค้ดและข้อมูล', examples: 'Firebase, Google App Engine, Render' },
    saas: { name: 'SaaS (Software)', customerCount: 1, desc: 'ซอฟต์แวร์พร้อมใช้งานทันทีผ่านเบราว์เซอร์ ผู้ใช้จัดการเฉพาะไฟล์และสิทธิ์แชร์ (Viewer/Commenter/Editor)', examples: 'Google Drive/Docs, Microsoft 365, Canva' }
  };

  var CLOUD_QUIZ = [
    { id: 'cq1', text: 'แผนกไอทีเช่า Virtual Machine เปล่าบน AWS EC2 เพื่อลง Ubuntu Server และตั้งค่า Firewall เอง', ans: 'IaaS' },
    { id: 'cq2', text: 'นักศึกษาอัปโหลดซอร์สโค้ดเว็บโปรเจกต์ขึ้น Firebase Hosting โดยไม่ต้องจัดการ OS เซิร์ฟเวอร์', ans: 'PaaS' },
    { id: 'cq3', text: 'อาจารย์แชร์ไฟล์ใบงานบน Google Drive โดยกำหนดสิทธิ์นักศึกษาเป็น Viewer ห้ามดาวน์โหลด', ans: 'SaaS' }
  ];

  function mount(host, ctx) {
    injectStyles();

    var state = {
      tab: 'search',
      missionIdx: 0,
      solvedMissions: {},
      query: {
        keyword: 'Catalyst 2960 datasheet',
        exact: '',
        site: '',
        filetype: '',
        exclude: '',
        orTerm: ''
      },
      cloudModel: 'iaas',
      cloudAns: {},
      cloudChecked: false,
      b1: 'ssd_local',
      b2: 'nas_hdd',
      b3: 'cloud_ver'
    };

    host.innerHTML =
      '<div class="w16-lab">' +
        '<div class="w16-tabs" role="tablist">' +
          '<button type="button" class="w16-tab active" data-w16-tab="search" role="tab" aria-selected="true">' + icon('search') + '<span>1. Search Operator Query Builder (4 ภารกิจ)</span></button>' +
          '<button type="button" class="w16-tab" data-w16-tab="cloud" role="tab" aria-selected="false">' + icon('cloud') + '<span>2. Cloud IaaS/PaaS/SaaS & กฎสำรอง 3-2-1</span></button>' +
        '</div>' +

        '<section class="w16-panel active" data-w16-panel="search">' +
          '<div class="w16-grid">' +
            '<div class="w16-card">' +
              '<div class="w16-card-head">' +
                '<h3 class="w16-card-title">' + icon('search') + '<span>สร้างคำสั่งค้นหาขั้นสูง (Search Operators)</span></h3>' +
                '<span class="w16-badge accent" id="w16-mission-score">ผ่าน 0 / 4 ภารกิจ</span>' +
              '</div>' +
              '<div class="w16-mission-bar" id="w16-mission-bar"></div>' +
              '<div class="w16-alert amber" id="w16-mission-brief" style="margin-top:0;margin-bottom:12px;"></div>' +
              '<div class="w16-form-grid">' +
                '<div class="w16-field full">' +
                  '<label class="w16-label" for="w16-kw">คำค้นหลัก (Keywords)</label>' +
                  '<input class="w16-input" id="w16-kw" data-w16-q="keyword" placeholder="เช่น datasheet windows 11 driver"/>' +
                '</div>' +
                '<div class="w16-field">' +
                  '<label class="w16-label" for="w16-exact">"วลีตรงตัว" (Exact Phrase)</label>' +
                  '<input class="w16-input" id="w16-exact" data-w16-q="exact" placeholder="เช่น Catalyst 2960"/>' +
                '</div>' +
                '<div class="w16-field">' +
                  '<label class="w16-label" for="w16-site">site: (เจาะจงโดเมน)</label>' +
                  '<input class="w16-input" id="w16-site" data-w16-q="site" placeholder="เช่น cisco.com"/>' +
                '</div>' +
                '<div class="w16-field">' +
                  '<label class="w16-label" for="w16-ft">filetype: (ชนิดไฟล์)</label>' +
                  '<select class="w16-select" id="w16-ft" data-w16-q="filetype">' +
                    '<option value="">ทุกชนิดไฟล์ (All)</option>' +
                    '<option value="pdf">pdf (คู่มือเอกสาร)</option>' +
                    '<option value="png">png (ภาพผังสี)</option>' +
                    '<option value="jpg">jpg (ภาพถ่าย)</option>' +
                    '<option value="html">html (หน้าเว็บเอกสาร)</option>' +
                  '</select>' +
                '</div>' +
                '<div class="w16-field">' +
                  '<label class="w16-label" for="w16-ex">-exclude (ตัดคำออก)</label>' +
                  '<input class="w16-input" id="w16-ex" data-w16-q="exclude" placeholder="เช่น gaming"/>' +
                '</div>' +
                '<div class="w16-field full">' +
                  '<label class="w16-label" for="w16-or">OR (คำหรือไฟล์ทางเลือกเพิ่มเติม)</label>' +
                  '<input class="w16-input" id="w16-or" data-w16-q="orTerm" placeholder="เช่น filetype:jpg หรือ WPA3"/>' +
                '</div>' +
              '</div>' +
              '<div class="w16-query-box" id="w16-query-preview"></div>' +
              '<div id="w16-syntax-status"></div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">' +
                '<button type="button" class="w16-btn primary" data-w16-check-mission="1">' + icon('check') + '<span>ส่งตรวจภารกิจนี้</span></button>' +
                '<button type="button" class="w16-btn" data-w16-clear-q="1">' + icon('refresh') + '<span>ล้างช่องค้นหา</span></button>' +
              '</div>' +
              '<div id="w16-mission-feedback"></div>' +
            '</div>' +

            '<div class="w16-card">' +
              '<div class="w16-card-head">' +
                '<h3 class="w16-card-title">' + icon('shield') + '<span>ผลลัพธ์จำลอง (Live SERP & Search Funnel)</span></h3>' +
                '<span class="w16-badge" id="w16-funnel-badge">แสดง 8 / 8 รายการ</span>' +
              '</div>' +
              '<div class="w16-serp-list" id="w16-serp-list"></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section class="w16-panel" data-w16-panel="cloud">' +
          '<div class="w16-grid">' +
            '<div class="w16-card">' +
              '<div class="w16-card-head">' +
                '<h3 class="w16-card-title">' + icon('cloud') + '<span>ความรับผิดชอบร่วมกัน: IaaS / PaaS / SaaS</span></h3>' +
                '<span class="w16-badge">Shared Responsibility</span>' +
              '</div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:8px;" id="w16-cloud-btns"></div>' +
              '<div id="w16-cloud-desc" style="margin-top:10px;font-size:0.9rem;color:var(--ink-muted);line-height:1.5;"></div>' +
              '<div class="w16-stack" id="w16-cloud-stack"></div>' +
              '<hr style="border:none;border-top:1px solid var(--border);margin:16px 0;"/>' +
              '<div class="w16-card-head" style="margin-bottom:6px;"><h4 class="w16-card-title" style="font-size:0.98rem;">ทดสอบจำแนก 3 สถานการณ์ Cloud</h4><span class="w16-badge accent" id="w16-cquiz-score">0 / 3</span></div>' +
              '<div id="w16-cloud-quiz"></div>' +
              '<div style="display:flex;gap:8px;margin-top:12px;">' +
                '<button type="button" class="w16-btn primary sm" data-w16-check-cquiz="1">' + icon('check') + '<span>ตรวจคำตอบ Cloud</span></button>' +
                '<button type="button" class="w16-btn sm" data-w16-reset-cquiz="1">' + icon('refresh') + '<span>ทำใหม่</span></button>' +
              '</div>' +
            '</div>' +

            '<div class="w16-card">' +
              '<div class="w16-card-head">' +
                '<h3 class="w16-card-title">' + icon('shield') + '<span>ตัวตรวจสอบกฎสำรองข้อมูลสากล 3-2-1</span></h3>' +
                '<span class="w16-badge" id="w16-321-badge">กำลังตรวจ</span>' +
              '</div>' +
              '<p style="margin:0 0 12px;font-size:0.9rem;color:var(--ink-muted);line-height:1.5;">ลองจัดชุดสำรองข้อมูล 3 ชุดให้แผนกบัญชี แล้วดูว่าแผนของคุณผ่านกฎ 3-2-1 และรอดจาก Ransomware หรือไม่</p>' +
              '<div class="w16-form-grid">' +
                '<div class="w16-field full">' +
                  '<label class="w16-label" for="w16-b1">ชุดที่ 1 (ต้นฉบับใช้งานหลัก)</label>' +
                  '<select class="w16-select" id="w16-b1" data-w16-b="b1">' +
                    '<option value="ssd_local" selected>NVMe SSD บนเซิร์ฟเวอร์สำนักงาน (On-site / Flash)</option>' +
                    '<option value="hdd_local">Hard Disk PC พนักงาน (On-site / Magnetic)</option>' +
                  '</select>' +
                '</div>' +
                '<div class="w16-field full">' +
                  '<label class="w16-label" for="w16-b2">ชุดที่ 2 (สำรองชุดแรก)</label>' +
                  '<select class="w16-select" id="w16-b2" data-w16-b="b2">' +
                    '<option value="nas_hdd" selected>NAS RAID-1 Hard Disk ภายในออฟฟิศ (On-site / Magnetic)</option>' +
                    '<option value="same_ssd">คัดลอกไว้อีกโฟลเดอร์ใน SSD ลูกเดิม (On-site / Flash เดิม)</option>' +
                    '<option value="usb_airgap">External HDD ถอดสายเก็บตู้เซฟ (On-site / Air-gap Magnetic)</option>' +
                    '<option value="none">ไม่มีชุดสำรองที่ 2</option>' +
                  '</select>' +
                '</div>' +
                '<div class="w16-field full">' +
                  '<label class="w16-label" for="w16-b3">ชุดที่ 3 (สำรองชุดที่สอง)</label>' +
                  '<select class="w16-select" id="w16-b3" data-w16-b="b3">' +
                    '<option value="cloud_ver" selected>Cloud Storage เข้ารหัส AES-256 + เปิด Version History (Off-site)</option>' +
                    '<option value="cloud_sync">Auto-Sync Cloud ธรรมดา (ไม่มี Version History — เสี่ยง Ransomware ซิงค์ทับ)</option>' +
                    '<option value="usb_desk">แฟลชไดรฟ์วางไว้บนโต๊ะทำงานเดียวกัน (On-site / Flash)</option>' +
                    '<option value="none">ไม่มีชุดสำรองที่ 3</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +
              '<div id="w16-321-result"></div>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</div>';

    var root = host.querySelector('.w16-lab');
    var missionBar = host.querySelector('#w16-mission-bar');
    var missionBrief = host.querySelector('#w16-mission-brief');
    var missionScore = host.querySelector('#w16-mission-score');
    var queryPreview = host.querySelector('#w16-query-preview');
    var syntaxStatus = host.querySelector('#w16-syntax-status');
    var missionFeedback = host.querySelector('#w16-mission-feedback');
    var funnelBadge = host.querySelector('#w16-funnel-badge');
    var serpList = host.querySelector('#w16-serp-list');
    var cloudBtns = host.querySelector('#w16-cloud-btns');
    var cloudDesc = host.querySelector('#w16-cloud-desc');
    var cloudStack = host.querySelector('#w16-cloud-stack');
    var cloudQuizEl = host.querySelector('#w16-cloud-quiz');
    var cquizScore = host.querySelector('#w16-cquiz-score');
    var b321Badge = host.querySelector('#w16-321-badge');
    var b321Result = host.querySelector('#w16-321-result');

    function buildQueryString() {
      var parts = [];
      var q = state.query;
      if (q.site.trim()) parts.push('site:' + q.site.trim());
      if (q.filetype.trim()) parts.push('filetype:' + q.filetype.trim());
      if (q.exact.trim()) parts.push('"' + q.exact.trim() + '"');
      if (q.keyword.trim()) parts.push(q.keyword.trim());
      if (q.orTerm.trim()) parts.push('OR ' + q.orTerm.trim());
      if (q.exclude.trim()) parts.push('-' + q.exclude.trim());
      return parts.join(' ');
    }

    function filterDocs() {
      var q = state.query;
      var siteVal = q.site.trim().toLowerCase().replace(/^site:\s*/i, '');
      var ftVal = q.filetype.trim().toLowerCase();
      var exactVal = q.exact.trim().toLowerCase();
      var exVal = q.exclude.trim().toLowerCase().replace(/^-/, '');
      var orVal = q.orTerm.trim().toLowerCase();
      var kwTokens = q.keyword.trim().toLowerCase().split(/\s+/).filter(Boolean);

      return DOCS.filter(function (doc) {
        var hay = (doc.title + ' ' + doc.snippet + ' ' + doc.domain + ' ' + doc.tags.join(' ')).toLowerCase();
        if (siteVal && doc.domain.toLowerCase().indexOf(siteVal) === -1) return false;
        if (ftVal) {
          var orAllowsFt = orVal && orVal.indexOf('filetype:' + doc.filetype) !== -1;
          if (doc.filetype !== ftVal && !orAllowsFt) return false;
        }
        if (exactVal && hay.indexOf(exactVal) === -1) return false;
        if (exVal && hay.indexOf(exVal) !== -1) return false;
        if (kwTokens.length) {
          var matchedAll = kwTokens.every(function (tk) {
            return hay.indexOf(tk) !== -1;
          });
          if (!matchedAll) return false;
        }
        return true;
      });
    }

    function renderSearchLab() {
      var solvedCount = Object.keys(state.solvedMissions).length;
      missionScore.textContent = 'ผ่าน ' + solvedCount + ' / ' + MISSIONS.length + ' ภารกิจ';
      missionScore.className = 'w16-badge ' + (solvedCount === MISSIONS.length ? 'success' : 'accent');

      missionBar.innerHTML = MISSIONS.map(function (m, idx) {
        var done = !!state.solvedMissions[m.id];
        var cls = 'w16-mission-pill' + (idx === state.missionIdx ? ' active' : '') + (done ? ' done' : '');
        return '<button type="button" class="' + cls + '" data-w16-mission="' + idx + '">' + (done ? '✓ ' : '') + esc(m.label) + '</button>';
      }).join('');

      var curM = MISSIONS[state.missionIdx];
      missionBrief.innerHTML = '<strong>โจทย์ ' + esc(curM.label) + ':</strong> ' + esc(curM.brief) + '<div style="margin-top:4px;font-size:0.82rem;">คำใบ้: ' + esc(curM.hint) + '</div>';

      var qStr = buildQueryString();
      queryPreview.textContent = qStr ? '> ' + qStr : '> (ยังไม่ได้ใส่คำค้น — กรอกช่องด้านบนเพื่อสร้าง Search Query)';

      var warnings = [];
      if (/\s/.test(state.query.site.trim())) warnings.push('หลัง site: ห้ามมีช่องว่างในชื่อโดเมน');
      if (/\s/.test(state.query.exclude.trim())) warnings.push('หลังเครื่องหมายลบ (-) ให้ใส่คำเดียวติดกันห้ามเว้นวรรค');
      if (/\bor\b/.test(state.query.keyword)) warnings.push('พบ "or" ตัวพิมพ์เล็กในคำค้น — ตัวดำเนินการต้องพิมพ์ตัวพิมพ์ใหญ่ "OR" เท่านั้น');

      syntaxStatus.innerHTML = warnings.length
        ? '<div class="w16-alert danger"><strong>ตรวจพบ Syntax Trap:</strong> ' + esc(warnings.join(' • ')) + '</div>'
        : '<div style="margin-top:8px;font-size:0.82rem;color:var(--success-ink);font-weight:600;">✓ ไวยากรณ์ถูกต้องตามกฎ 3 ข้อ (ไม่เว้นวรรคหลัง : และ - , ใช้ OR ตัวพิมพ์ใหญ่)</div>';

      var filtered = filterDocs();
      funnelBadge.textContent = 'Search Funnel: เหลือ ' + filtered.length + ' / ' + DOCS.length + ' รายการ';
      funnelBadge.className = 'w16-badge ' + (filtered.length <= 2 && filtered.length > 0 ? 'success' : 'primary');

      if (!filtered.length) {
        serpList.innerHTML = '<div class="w16-alert amber">ไม่พบเอกสารที่ตรงเงื่อนไขทั้งหมด — ลองลดคำค้นหรือเช็กตัวสะกดโดเมนในช่อง site: อีกครั้ง</div>';
      } else {
        serpList.innerHTML = filtered.map(function (doc) {
          var badgeCls = doc.official ? 'success' : 'danger';
          return (
            '<article class="w16-serp-item ' + (doc.official ? 'official' : 'ad') + '">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
                '<span class="w16-serp-url">' + esc(doc.url) + '</span>' +
                '<span class="w16-badge ' + badgeCls + '">' + esc(doc.filetype.toUpperCase() + ' • ' + doc.craap) + '</span>' +
              '</div>' +
              '<div class="w16-serp-title">' + esc(doc.title) + '</div>' +
              '<p class="w16-serp-snip">' + esc(doc.snippet) + '</p>' +
            '</article>'
          );
        }).join('');
      }
    }

    function syncSearchInputs() {
      ['keyword', 'exact', 'site', 'filetype', 'exclude', 'orTerm'].forEach(function (k) {
        var el = root.querySelector('[data-w16-q="' + k + '"]');
        if (el) el.value = state.query[k];
      });
    }

    function renderCloudPanel() {
      var modelKeys = ['onprem', 'iaas', 'paas', 'saas'];
      cloudBtns.innerHTML = modelKeys.map(function (k) {
        var active = state.cloudModel === k;
        return '<button type="button" class="w16-btn sm ' + (active ? 'primary' : '') + '" data-w16-cmodel="' + k + '">' + esc(CLOUD_MODELS[k].name) + '</button>';
      }).join('');

      var cur = CLOUD_MODELS[state.cloudModel];
      cloudDesc.innerHTML = '<strong>' + esc(cur.name) + ':</strong> ' + esc(cur.desc) + '<br/><strong>ตัวอย่าง:</strong> ' + esc(cur.examples);

      cloudStack.innerHTML = CLOUD_LAYERS.map(function (layer, idx) {
        var isCust = idx < cur.customerCount;
        return (
          '<div class="w16-layer ' + (isCust ? 'cust' : 'prov') + '">' +
            '<span>' + esc(layer.label) + '</span>' +
            '<span>' + (isCust ? 'ผู้ใช้งานดูแล' : 'Cloud ดูแล') + '</span>' +
          '</div>'
        );
      }).join('');

      var score = 0;
      cloudQuizEl.innerHTML = CLOUD_QUIZ.map(function (q, i) {
        var picked = state.cloudAns[q.id] || '';
        if (state.cloudChecked && picked === q.ans) score++;
        var opts = ['IaaS', 'PaaS', 'SaaS'].map(function (opt) {
          var cls = 'w16-btn sm';
          if (state.cloudChecked) {
            if (opt === q.ans) cls += ' primary';
          } else if (picked === opt) {
            cls += ' accent';
          }
          return '<button type="button" class="' + cls + '" data-w16-cq="' + esc(q.id) + '" data-w16-cval="' + opt + '">' + opt + '</button>';
        }).join('');
        var statusTxt = '';
        if (state.cloudChecked) {
          statusTxt = picked === q.ans
            ? '<span style="color:var(--success-ink);font-weight:700;font-size:0.84rem;"> ✓ ถูกต้อง (' + q.ans + ')</span>'
            : '<span style="color:var(--danger-ink);font-weight:700;font-size:0.84rem;"> ✗ คำตอบคือ ' + q.ans + '</span>';
        }
        return (
          '<div class="w16-quiz-item">' +
            '<div style="font-size:0.88rem;font-weight:600;color:var(--ink);">' + esc((i + 1) + '. ' + q.text) + statusTxt + '</div>' +
            '<div class="w16-choice-row">' + opts + '</div>' +
          '</div>'
        );
      }).join('');

      cquizScore.textContent = state.cloudChecked ? ('ได้ ' + score + ' / ' + CLOUD_QUIZ.length) : 'เลือกคำตอบครบ 3 ข้อ';
      cquizScore.className = 'w16-badge ' + (state.cloudChecked && score === CLOUD_QUIZ.length ? 'success' : 'accent');
    }

    function render321Validator() {
      var map = {
        ssd_local: { count: 1, media: 'flash', offsite: false, ransomSafe: false, label: 'Server NVMe SSD' },
        hdd_local: { count: 1, media: 'magnetic', offsite: false, ransomSafe: false, label: 'PC HDD' },
        nas_hdd: { count: 1, media: 'magnetic', offsite: false, ransomSafe: false, label: 'NAS RAID-1 HDD' },
        same_ssd: { count: 0, media: 'flash', offsite: false, ransomSafe: false, label: 'โฟลเดอร์เดิมใน SSD เดิม (ไม่นับเป็นชุดแยก)' },
        usb_airgap: { count: 1, media: 'magnetic_airgap', offsite: false, ransomSafe: true, label: 'External HDD Air-gap' },
        cloud_ver: { count: 1, media: 'cloud', offsite: true, ransomSafe: true, label: 'Cloud AES-256 + Version History' },
        cloud_sync: { count: 1, media: 'cloud', offsite: true, ransomSafe: false, label: 'Auto-Sync Cloud ธรรมดา' },
        usb_desk: { count: 1, media: 'flash', offsite: false, ransomSafe: false, label: 'Flash Drive บนโต๊ะเดียวกัน' },
        none: { count: 0, media: null, offsite: false, ransomSafe: false, label: 'ไม่มี' }
      };

      var items = [map[state.b1], map[state.b2], map[state.b3]];
      var copies = 0;
      var mediaSet = {};
      var hasOffsite = false;
      var ransomSafe = false;

      items.forEach(function (it) {
        if (!it) return;
        copies += it.count;
        if (it.count > 0 && it.media) {
          var mGroup = it.media === 'magnetic_airgap' ? 'magnetic' : it.media;
          mediaSet[mGroup] = true;
        }
        if (it.offsite) hasOffsite = true;
        if (it.ransomSafe) ransomSafe = true;
      });

      var mediaCount = Object.keys(mediaSet).length;
      var pass3 = copies >= 3;
      var pass2 = mediaCount >= 2;
      var pass1 = hasOffsite;
      var allPass = pass3 && pass2 && pass1 && ransomSafe;

      b321Badge.textContent = allPass ? 'ผ่านมาตรฐาน 3-2-1 + รอด Ransomware' : 'ยังไม่ครบเงื่อนไข 3-2-1';
      b321Badge.className = 'w16-badge ' + (allPass ? 'success' : 'danger');

      var advice = allPass
        ? '<div class="w16-alert ok"><strong>แผนสำรองข้อมูลผ่านเกณฑ์สมบูรณ์!</strong> มีครบ 3 ชุดแยกจริง บนสื่อต่างชนิด ' + esc(mediaCount) + ' ประเภท มีชุดนอกสถานที่ (Off-site) และมีระบบ Version History / Air-gap กู้คืนได้ทันทีหากโดน Ransomware โดยไม่ต้องจ่ายค่าไถ่</div>'
        : '<div class="w16-alert danger"><strong>จุดเสี่ยงที่ต้องแก้ไข:</strong> ' +
          (!pass3 ? 'จำนวนชุดสำรองที่แยกอิสระยังไม่ครบ 3 ชุด (การก๊อปไว้ในดิสก์ลูกเดิมไม่นับแยก) • ' : '') +
          (!pass2 ? 'สื่อบันทึกยังเป็นชนิดเดียวกันทั้งหมด เสี่ยงพังพร้อมกัน • ' : '') +
          (!pass1 ? 'ยังไม่มีชุดเก็บนอกสถานที่ (Off-site) หากไฟไหม้/น้ำท่วมข้อมูลจะหายทั้งหมด • ' : '') +
          (!ransomSafe ? 'ยังขาด Version History หรือ Air-gapped Backup หากติด Ransomware ไฟล์ที่ถูกเข้ารหัสอาจซิงค์ทับชุดสำรองบน Cloud!' : '') +
          '</div>';

      b321Result.innerHTML =
        '<div class="w16-rule-grid">' +
          '<div class="w16-rule-box ' + (pass3 ? 'ok' : 'err') + '"><strong>3 — Copies</strong><br/>มี ' + esc(copies) + ' / 3 ชุดแยกอิสระ</div>' +
          '<div class="w16-rule-box ' + (pass2 ? 'ok' : 'err') + '"><strong>2 — Media Types</strong><br/>สื่อต่างชนิด ' + esc(mediaCount) + ' / 2 ชนิด</div>' +
          '<div class="w16-rule-box ' + (pass1 ? 'ok' : 'err') + '"><strong>1 — Off-site</strong><br/>' + (pass1 ? 'มีชุดนอกสถานที่ ✓' : 'ยังอยู่ตึกเดียวกัน ✗') + '</div>' +
        '</div>' +
        advice;
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-w16-tab]');
      if (tabBtn) {
        state.tab = tabBtn.getAttribute('data-w16-tab');
        var tabs = root.querySelectorAll('[data-w16-tab]');
        var panels = root.querySelectorAll('[data-w16-panel]');
        for (var i = 0; i < tabs.length; i++) {
          var active = tabs[i].getAttribute('data-w16-tab') === state.tab;
          tabs[i].classList.toggle('active', active);
          tabs[i].setAttribute('aria-selected', active ? 'true' : 'false');
        }
        for (var j = 0; j < panels.length; j++) {
          panels[j].classList.toggle('active', panels[j].getAttribute('data-w16-panel') === state.tab);
        }
        return;
      }

      var mBtn = e.target.closest('[data-w16-mission]');
      if (mBtn) {
        state.missionIdx = parseInt(mBtn.getAttribute('data-w16-mission'), 10) || 0;
        missionFeedback.innerHTML = '';
        renderSearchLab();
        return;
      }

      if (e.target.closest('[data-w16-clear-q]')) {
        state.query = { keyword: '', exact: '', site: '', filetype: '', exclude: '', orTerm: '' };
        missionFeedback.innerHTML = '';
        syncSearchInputs();
        renderSearchLab();
        return;
      }

      if (e.target.closest('[data-w16-check-mission]')) {
        var curM = MISSIONS[state.missionIdx];
        var filtered = filterDocs();
        var hasTarget = filtered.some(function (d) { return d.id === curM.targetDocId; });
        var hasAd = filtered.some(function (d) { return !d.official; });
        if (curM.validate(state.query) && hasTarget && !hasAd) {
          state.solvedMissions[curM.id] = true;
          missionFeedback.innerHTML = '<div class="w16-alert ok"><strong>ผ่านภารกิจ!</strong> คำสั่งค้นหาของคุณคัดกรองโฆษณาแฝงออกและดึงเอกสารทางการเป้าหมายได้แม่นยำ 100%</div>';
        } else {
          missionFeedback.innerHTML = '<div class="w16-alert danger"><strong>ยังไม่ครบเงื่อนไขภารกิจ:</strong> ตรวจให้แน่ใจว่าใส่ site: / filetype: / -exclude ตามโจทย์และผลลัพธ์ต้องไม่มีเว็บโฆษณาปะปน (' + esc(curM.hint) + ')</div>';
        }
        renderSearchLab();
        return;
      }

      var cModelBtn = e.target.closest('[data-w16-cmodel]');
      if (cModelBtn) {
        state.cloudModel = cModelBtn.getAttribute('data-w16-cmodel');
        renderCloudPanel();
        return;
      }

      var cqBtn = e.target.closest('[data-w16-cq]');
      if (cqBtn) {
        state.cloudAns[cqBtn.getAttribute('data-w16-cq')] = cqBtn.getAttribute('data-w16-cval');
        state.cloudChecked = false;
        renderCloudPanel();
        return;
      }

      if (e.target.closest('[data-w16-check-cquiz]')) {
        state.cloudChecked = true;
        renderCloudPanel();
        return;
      }

      if (e.target.closest('[data-w16-reset-cquiz]')) {
        state.cloudAns = {};
        state.cloudChecked = false;
        renderCloudPanel();
      }
    }

    function onInput(e) {
      var qk = e.target.getAttribute('data-w16-q');
      if (qk) {
        state.query[qk] = e.target.value;
        missionFeedback.innerHTML = '';
        renderSearchLab();
      }
    }

    function onChange(e) {
      var qk = e.target.getAttribute('data-w16-q');
      if (qk) {
        state.query[qk] = e.target.value;
        missionFeedback.innerHTML = '';
        renderSearchLab();
        return;
      }
      var bk = e.target.getAttribute('data-w16-b');
      if (bk) {
        state[bk] = e.target.value;
        render321Validator();
      }
    }

    root.addEventListener('click', onClick);
    root.addEventListener('input', onInput);
    root.addEventListener('change', onChange);

    syncSearchInputs();
    renderSearchLab();
    renderCloudPanel();
    render321Validator();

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

  NetLab.labs.w16 = { mount: mount };
})(window);
