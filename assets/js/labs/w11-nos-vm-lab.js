/* ==========================================================================
   Week 11 Interactive Lab: NOS Advisor (Windows vs Linux) & VM Network Mode Simulator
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
      server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
      network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4"/><path d="M5 16v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/>',
      check: '<polyline points="20 6 9 17 4 12"/>'
    };
    return '<svg class="nl-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (map[name] || '<circle cx="12" cy="12" r="9"/>') + '</svg>';
  }

  function injectStyles() {
    if (document.getElementById('w11-lab-style')) return;
    var style = document.createElement('style');
    style.id = 'w11-lab-style';
    style.textContent = [
      '.w11-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); min-width: 0; }',
      '.w11-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w11-tab { min-height: 44px; padding: 10px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-family: var(--font-sans); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }',
      '.w11-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w11-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w11-panel { display: none; min-width: 0; }',
      '.w11-panel.active { display: block; }',
      '.w11-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w11-card-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }',
      '.w11-card-title { margin: 0; font-size: 1.08rem; font-weight: 700; color: var(--ink); display: inline-flex; align-items: center; gap: 8px; }',
      '.w11-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; background: var(--primary-soft); color: var(--primary-ink); border: 1px solid var(--border); }',
      '.w11-badge.accent { background: var(--accent-soft); color: var(--accent-ink); }',
      '.w11-badge.amber { background: var(--amber-soft); color: var(--amber-ink); }',
      '.w11-badge.success { background: var(--success-soft); color: var(--success-ink); }',
      '.w11-badge.danger { background: var(--danger-soft); color: var(--danger-ink); }',
      '.w11-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }',
      '.w11-btn { min-height: 42px; padding: 8px 15px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }',
      '.w11-btn:hover { border-color: var(--primary); }',
      '.w11-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w11-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w11-btn.solved { border-color: var(--success); background: var(--success-soft); color: var(--success-ink); }',
      '.w11-table-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; border: 1px solid var(--border); border-radius: var(--radius-lg); }',
      '.w11-table { width: 100%; border-collapse: collapse; font-size: 0.89rem; min-width: 540px; }',
      '.w11-table th, .w11-table td { padding: 10px 12px; border-bottom: 1px solid var(--border); text-align: left; vertical-align: top; }',
      '.w11-table th { background: var(--surface-muted); color: var(--ink); font-weight: 700; }',
      '.w11-table tr:last-child td { border-bottom: none; }',
      '.w11-mode-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 14px; }',
      '.w11-mode-btn { min-height: 64px; padding: 10px 12px; border-radius: var(--radius-lg); border: 2px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); cursor: pointer; text-align: left; display: flex; flex-direction: column; gap: 2px; }',
      '.w11-mode-btn:hover { border-color: var(--primary); }',
      '.w11-mode-btn.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w11-mode-btn small { font-size: 0.78rem; opacity: 0.88; }',
      '.w11-sim-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 16px; align-items: start; }',
      '.w11-topo-box { padding: 14px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); display: flex; flex-direction: column; gap: 10px; min-width: 0; }',
      '.w11-node-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }',
      '.w11-node { padding: 12px; border-radius: var(--radius-md); background: var(--surface); border: 1px solid var(--border); min-width: 0; }',
      '.w11-node.connected { border-color: var(--success); }',
      '.w11-node.isolated { border-color: var(--danger); opacity: 0.85; }',
      '.w11-node-title { font-weight: 700; font-size: 0.9rem; color: var(--ink); }',
      '.w11-node-ip { font-family: var(--font-mono); font-size: 0.82rem; color: var(--primary-ink); margin-top: 3px; word-break: break-word; }',
      '.w11-matrix { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; min-width: 0; }',
      '.w11-mcell { padding: 12px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); display: flex; flex-direction: column; gap: 4px; min-width: 0; }',
      '.w11-mcell.allow { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w11-mcell.warn { background: var(--amber-soft); border-color: var(--amber); color: var(--amber-ink); }',
      '.w11-mcell.deny { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '.w11-scen-box { margin-top: 14px; padding: 14px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); display: flex; flex-direction: column; gap: 10px; }',
      '.w11-choice-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }',
      '.w11-feedback { padding: 12px 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface); font-size: 0.9rem; line-height: 1.55; color: var(--ink); }',
      '.w11-feedback.ok { background: var(--success-soft); border-color: var(--success); color: var(--success-ink); }',
      '.w11-feedback.err { background: var(--danger-soft); border-color: var(--danger); color: var(--danger-ink); }',
      '@media (max-width: 900px) { .w11-mode-grid { grid-template-columns: repeat(2, 1fr); } .w11-sim-grid { grid-template-columns: 1fr; } }',
      '@media (max-width: 768px) { .w11-mode-grid, .w11-node-grid, .w11-matrix, .w11-choice-grid { grid-template-columns: 1fr; } .w11-card { padding: 14px; } .w11-tab { flex: 1 1 auto; justify-content: center; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var NOS_COMPARE = [
    ['การควบคุม (UI)', 'GUI (Server Manager) + PowerShell', 'CLI ผ่าน SSH (Headless น้ำหนักเบา)'],
    ['ลิขสิทธิ์และต้นทุน', 'Commercial License + CALs ต่อเครื่อง/ผู้ใช้', 'Open Source ฟรี (เลือกซื้อ Support องค์กรได้)'],
    ['ระบบจัดการตัวตน', 'Active Directory (AD DS) + Group Policy (GPO)', 'OpenLDAP, FreeIPA หรือเชื่อม AD ผ่าน Samba'],
    ['การใช้ทรัพยากร', 'RAM ~2–4 GB Idle (โหมด Desktop Experience)', 'RAM ~300–512 MB เสถียรภาพสูง (High Uptime)'],
    ['ความปลอดภัย/อัปเดต', 'Patch Tuesday + Defender/EDR', 'แยกสิทธิ์ root เข้มงวด อัปเดตผ่าน apt/dnf'],
    ['งานที่เหมาะสม', 'สำนักงาน/โรงเรียนมี PC Windows เยอะ, File/Print SMB', 'Web/API (Nginx), Docker, Database, Cloud']
  ];

  var NOS_CASES = [
    {
      id: 'c1',
      label: 'เคส A: Startup เว็บ & Docker',
      title: 'Startup พัฒนาเว็บแอป & API รัน Nginx + Docker บน Cloud 24/7',
      desc: 'งบประมาณจำกัด ต้องการลดค่าลิขสิทธิ์ ใช้ RAM ต่ำ รีโมตบริหารผ่าน SSH และรัน Container จำนวนมากบนเครื่องเซิร์ฟเวอร์ Data Center',
      ansNos: 'Linux Server (Ubuntu / Rocky)',
      ansHyp: 'Type 1 (Bare-Metal: Proxmox / ESXi)',
      explain: 'Linux Server ประหยัด RAM สูง ไม่มีค่า License และเป็นมาตรฐานของ Nginx/Docker ส่วนงาน Production บน Data Center ควรใช้ Hypervisor Type 1 เพื่อประสิทธิภาพสูงสุด'
    },
    {
      id: 'c2',
      label: 'เคส B: โรงเรียน 120 เครื่อง',
      title: 'โรงเรียนมีคอมพิวเตอร์ Windows 120 เครื่อง ต้องการ AD DS & แชร์ไฟล์ SMB',
      desc: 'ต้องการบัญชีล็อกอินกลางให้นักเรียนล็อกอินเครื่องไหนก็ได้ บังคับนโยบายปิด Control Panel ด้วย GPO และรันบนเครื่อง Server ตู้แร็กจริง',
      ansNos: 'Windows Server (2022 / 2025)',
      ansHyp: 'Type 1 (Bare-Metal: Proxmox / ESXi)',
      explain: 'Windows Server มี Active Directory (AD DS) และ GPO ที่ควบคุมเครื่อง PC Windows ทั้งโรงเรียนได้สมบูรณ์ที่สุด และติดตั้งบน Type 1 Hypervisor สำหรับระบบหลัก 24/7'
    },
    {
      id: 'c3',
      label: 'เคส C: โน้ตบุ๊กฝึกแล็บห้องเรียน',
      title: 'นักศึกษา ปวช.1 ฝึกติดตั้ง Ubuntu Server บนโน้ตบุ๊ก Windows 11 (RAM 16 GB)',
      desc: 'ต้องการทดลองรันเว็บเซิร์ฟเวอร์และคำสั่ง Linux บนเครื่องโน้ตบุ๊กส่วนตัวที่มี Windows 11 อยู่แล้ว โดยสามารถกดทำ Snapshot ย้อนกลับได้',
      ansNos: 'Linux Server (Ubuntu / Rocky)',
      ansHyp: 'Type 2 (Hosted: VirtualBox / VMware Workstation)',
      explain: 'บนโน้ตบุ๊กที่มี Host OS (Windows 11) อยู่แล้วต้องใช้ Hypervisor Type 2 (VirtualBox/VMware Workstation) และติดตั้ง Ubuntu Server ฝึกคำสั่ง CLI และ Snapshot'
    },
    {
      id: 'c4',
      label: 'เคส D: ห้องฝึก AD บนพีซีแล็บ',
      title: 'ฝึกสร้างโดเมน Windows Server และแชร์โฟลเดอร์ NTFS ในห้องแล็บ 3 ชม.',
      desc: 'เครื่องพีซีห้องแล็บลง Windows 11 ไว้แล้ว อาจารย์ให้นักศึกษาสร้าง VM จำลอง Windows Server เพื่อฝึกตั้งค่า AD และแชร์ไดรฟ์ Z:',
      ansNos: 'Windows Server (2022 / 2025)',
      ansHyp: 'Type 2 (Hosted: VirtualBox / VMware Workstation)',
      explain: 'งานฝึกปฏิบัติ AD/NTFS บนพีซีห้องแล็บใช้ Windows Server ภายใน Hypervisor Type 2 (VirtualBox / VMware Workstation) ได้สะดวกและไม่กระทบเครื่องจริง'
    }
  ];

  var VM_MODES = {
    bridged: {
      name: 'Bridged Adapter',
      tagline: 'เสมือนเครื่องจริงในวง LAN',
      hostIp: '192.168.1.20/24',
      vm1Ip: '192.168.1.51/24 (รับจากเราเตอร์จริง)',
      vm2Ip: '192.168.1.52/24 (รับจากเราเตอร์จริง)',
      lanIp: '192.168.1.1 (Router ห้องแล็บ)',
      matrix: [
        { k: 'Host ↔ VM', status: 'allow', text: 'เชื่อมต่อได้สองทาง', note: 'อยู่ซับเน็ต 192.168.1.0/24 เดียวกัน' },
        { k: 'VM ↔ VM', status: 'allow', text: 'เชื่อมต่อได้สองทาง', note: 'สื่อสารผ่านสวิตช์เสมือน/จริง' },
        { k: 'VM ↔ LAN จริง', status: 'allow', text: 'เชื่อมต่อได้สองทาง', note: 'เพื่อนในห้องแล็บเข้าเว็บ/SSH ใน VM ได้' },
        { k: 'VM ↔ Internet', status: 'allow', text: 'ออกเน็ตได้ปกติ', note: 'ออกผ่าน Gateway 192.168.1.1' }
      ],
      summary: 'เหมาะสำหรับเปิด Web/File Server ใน VM ให้เครื่องจริงอื่นในห้องแล็บเข้ามาทดสอบ ⚠ ข้อควรระวัง: ห้ามเปิด DHCP Server จำลองในโหมดนี้เพราะจะแจก IP ชนเราเตอร์จริงของวิทยาลัย!'
    },
    nat: {
      name: 'NAT',
      tagline: 'ค่าเริ่มต้น • ออกเน็ตผ่านโฮสต์',
      hostIp: '192.168.1.20/24',
      vm1Ip: '10.0.2.15/24 (วง NAT ส่วนตัว)',
      vm2Ip: '10.0.2.15/24 (แยกวง NAT อิสระ)',
      lanIp: '192.168.1.1 (มองเห็นเฉพาะ IP โฮสต์)',
      matrix: [
        { k: 'Host ↔ VM', status: 'warn', text: 'ต้องตั้ง Port Forwarding', note: 'ปกติโฮสต์เข้าหา VM ตรงๆ ไม่ได้' },
        { k: 'VM ↔ VM', status: 'deny', text: 'คุยกันไม่ได้ (NAT เดี่ยว)', note: 'แต่ละ VM อยู่หลัง NAT แยกกัน (ยกเว้นใช้ NAT Network)' },
        { k: 'VM ↔ LAN จริง', status: 'warn', text: 'ออกทางเดียว (Outbound)', note: 'เครื่องอื่นใน LAN ติดต่อเข้า VM ตรงๆ ไม่ได้' },
        { k: 'VM ↔ Internet', status: 'allow', text: 'ออกเน็ตได้ทันที', note: 'แชร์เน็ตของโฮสต์เพื่อ apt update / โหลดไฟล์' }
      ],
      summary: 'เหมาะสำหรับฝึกใช้งานทั่วไปหรืออัปเดตแพ็กเกจ (apt update) โดยไม่ต้องขอ IP วง LAN จริง และช่วยป้องกันไม่ให้ภายนอกสแกนเข้ามาถึง VM โดยตรง'
    },
    hostonly: {
      name: 'Host-Only Adapter',
      tagline: 'วงปิดปลอดภัย Host ↔ VM',
      hostIp: '192.168.56.1/24 (Virtual NIC)',
      vm1Ip: '192.168.56.101/24',
      vm2Ip: '192.168.56.102/24',
      lanIp: 'ตัดการเชื่อมต่อ (Isolated)',
      matrix: [
        { k: 'Host ↔ VM', status: 'allow', text: 'เชื่อมต่อได้สองทาง', note: 'โฮสต์ SSH / เปิดเว็บใน VM ได้สะดวก' },
        { k: 'VM ↔ VM', status: 'allow', text: 'เชื่อมต่อได้สองทาง', note: 'สื่อสารกันในวง 192.168.56.0/24' },
        { k: 'VM ↔ LAN จริง', status: 'deny', text: 'ตัดขาด 100%', note: 'ไม่รบกวนและไม่ถูกเข้าถึงจากวง LAN จริง' },
        { k: 'VM ↔ Internet', status: 'deny', text: 'ออกเน็ตไม่ได้ 100%', note: 'ปลอดภัยสูงสุดสำหรับแล็บวิเคราะห์มัลแวร์' }
      ],
      summary: 'สร้างเครือข่ายจำลองวงปิดที่โฮสต์สื่อสารและโยนไฟล์เข้า VM ได้ แต่ตัดขาดจาก LAN และอินเทอร์เน็ตโดยสมบูรณ์ เหมาะสำหรับทดสอบมัลแวร์หรือแล็บความมั่นคงปลอดภัย'
    },
    internal: {
      name: 'Internal Network',
      tagline: 'วงปิดเฉพาะ VM ↔ VM ล้วนๆ',
      hostIp: 'ไม่เชื่อมต่อวง Internal',
      vm1Ip: '10.10.10.1/24 (เช่น VM DHCP Server)',
      vm2Ip: '10.10.10.10/24 (เช่น VM Client)',
      lanIp: 'ตัดการเชื่อมต่อ (Isolated)',
      matrix: [
        { k: 'Host ↔ VM', status: 'deny', text: 'ตัดขาดจากโฮสต์', note: 'แม้แต่เครื่องโฮสต์ก็เข้าถึงวงนี้ไม่ได้' },
        { k: 'VM ↔ VM', status: 'allow', text: 'เชื่อมต่อได้เฉพาะ VM', note: 'คุยกันผ่าน Virtual Switch ชื่อวงเดียวกัน' },
        { k: 'VM ↔ LAN จริง', status: 'deny', text: 'ตัดขาด 100%', note: 'ปลอดภัยไม่ปล่อยแพ็กเก็ตออกเครือข่ายวิทยาลัย' },
        { k: 'VM ↔ Internet', status: 'deny', text: 'ออกเน็ตไม่ได้ 100%', note: 'แยกสภาพแวดล้อมฝึกเซิร์ฟเวอร์จำลองอิสระ' }
      ],
      summary: 'เหมาะที่สุดสำหรับฝึกติดตั้ง DHCP Server, Active Directory หรือจำลอง Router ระหว่าง VM1 กับ VM2 โดยมั่นใจ 100% ว่าจะไม่ไปรบกวนทั้งเครื่องโฮสต์และเราเตอร์จริงในวิทยาลัย'
    }
  };

  var VM_CHALLENGES = [
    {
      id: 'vm1',
      label: 'โจทย์ 1: เปิดเว็บให้เพื่อนเข้า',
      prompt: 'นักศึกษาติดตั้ง Web Server ใน VM แล้วต้องการให้เครื่องคอมพิวเตอร์จริงของอาจารย์และเพื่อนในห้องแล็บพิมพ์ IP เข้ามาตรวจงานได้โดยตรง ควรเลือกโหมดใด?',
      ans: 'bridged',
      explain: 'โหมด Bridged Adapter ทำให้ VM ได้รับ IP วงเดียวกับห้องแล็บและรับการเชื่อมต่อขาเข้าจากเครื่องจริงใน LAN ได้โดยตรง'
    },
    {
      id: 'vm2',
      label: 'โจทย์ 2: แล็บทดสอบมัลแวร์',
      prompt: 'ต้องการสร้างห้องทดสอบไวรัส/มัลแวร์บน VM โดยเครื่องโฮสต์ต้องเปิดดูรายงานผลผ่านวงจำลองได้ แต่ห้ามมัลแวร์หลุดออก LAN หรืออินเทอร์เน็ตเด็ดขาด ควรเลือกโหมดใด?',
      ans: 'hostonly',
      explain: 'โหมด Host-Only เปิดให้สื่อสารได้เฉพาะระหว่าง Host กับ VM ในวงปิด และตัดขาดจาก LAN กับอินเทอร์เน็ต 100%'
    },
    {
      id: 'vm3',
      label: 'โจทย์ 3: ฝึกตั้ง DHCP จำลอง',
      prompt: 'ต้องการรัน VM1 เป็น DHCP Server แจก IP ให้ VM2 (Client) เพื่อฝึกแล็บ โดยตัดขาดไม่ให้ยุ่งเกี่ยวกับทั้งเครื่องโฮสต์และเราเตอร์จริงในวิทยาลัย ควรเลือกโหมดใด?',
      ans: 'internal',
      explain: 'โหมด Internal Network ให้คุยกันได้เฉพาะ VM↔VM เท่านั้น ป้องกันไม่ให้ DHCP จำลองไปแจก IP ชนกับเครื่องโฮสต์หรือเครือข่ายจริง'
    },
    {
      id: 'vm4',
      label: 'โจทย์ 4: อัปเดตแพ็กเกจง่ายๆ',
      prompt: 'เพิ่งลง Ubuntu Server เสร็จ ต้องการให้ VM ออกอินเทอร์เน็ตสั่ง sudo apt update ได้ทันทีโดยไม่ต้องขอเลข IP เพิ่มในวง LAN และไม่ให้ภายนอกต่อเข้ามาหา VM ได้ ควรเลือกโหมดใด?',
      ans: 'nat',
      explain: 'โหมด NAT แชร์อินเทอร์เน็ตขาออกจากโฮสต์ให้ VM ทันทีโดยใช้ IP จำลอง 10.0.2.15 และปิดกั้นการเชื่อมต่อขาเข้าจากภายนอกเป็นค่าเริ่มต้น'
    }
  ];

  function mount(host, ctx) {
    injectStyles();

    var state = {
      activeTab: 'nos',
      nosCaseIdx: 0,
      nosPicks: {},
      nosSolved: {},
      vmMode: 'bridged',
      vmChallIdx: 0,
      vmPicks: {},
      vmSolved: {}
    };

    host.innerHTML = [
      '<div class="w11-lab" data-testid="w11-lab">',
      '  <div class="w11-tabs" role="tablist">',
      '    <button type="button" class="w11-tab active" data-tab="nos" role="tab" aria-selected="true">' + icon('server') + ' <span>1. NOS Advisor (Windows vs Linux)</span></button>',
      '    <button type="button" class="w11-tab" data-tab="vm" role="tab" aria-selected="false">' + icon('network') + ' <span>2. จำลองโหมดเครือข่าย VM (4 โหมด)</span></button>',
      '  </div>',
      '  <section class="w11-panel active" data-panel="nos">',
      '    <div class="w11-card">',
      '      <div class="w11-card-head">',
      '        <h3 class="w11-card-title">' + icon('server') + ' <span>ตารางเปรียบเทียบ Windows Server vs Linux Server (6 มิติ)</span></h3>',
      '        <span class="w11-badge">4.1.2 Engineering Matrix</span>',
      '      </div>',
      '      <div class="w11-table-wrap">',
      '        <table class="w11-table">',
      '          <thead><tr><th>มิติการเปรียบเทียบ</th><th>Windows Server (2022/2025)</th><th>Linux Server (Ubuntu / RHEL)</th></tr></thead>',
      '          <tbody>' + NOS_COMPARE.map(function (r) {
        return '<tr><td><strong>' + escapeHtml(r[0]) + '</strong></td><td>' + escapeHtml(r[1]) + '</td><td>' + escapeHtml(r[2]) + '</td></tr>';
      }).join('') + '</tbody>',
      '        </table>',
      '      </div>',
      '    </div>',
      '    <div class="w11-card" style="margin-top:16px;">',
      '      <div class="w11-card-head">',
      '        <h3 class="w11-card-title">Client Spec Pitch: เลือก NOS & Hypervisor ให้ตรงโจทย์องค์กร</h3>',
      '        <span class="w11-badge" data-role="nos-progress">ผ่านแล้ว: 0 / ' + NOS_CASES.length + '</span>',
      '      </div>',
      '      <div class="w11-row" data-role="nos-bar"></div>',
      '      <div class="w11-scen-box" data-role="nos-body"></div>',
      '    </div>',
      '  </section>',
      '  <section class="w11-panel" data-panel="vm">',
      '    <div class="w11-card">',
      '      <div class="w11-card-head">',
      '        <h3 class="w11-card-title">' + icon('network') + ' <span>Virtual Machine Network Mode Simulator</span></h3>',
      '        <span class="w11-badge accent">คลิกเลือกโหมดเพื่อดู IP และตารางการเชื่อมต่อสด</span>',
      '      </div>',
      '      <div class="w11-mode-grid" data-role="mode-grid"></div>',
      '      <div class="w11-sim-grid">',
      '        <div class="w11-topo-box" data-role="topo-box"></div>',
      '        <div class="w11-matrix" data-role="conn-matrix"></div>',
      '      </div>',
      '      <div class="w11-feedback" style="margin-top:12px;" data-role="mode-summary"></div>',
      '    </div>',
      '    <div class="w11-card" style="margin-top:16px;">',
      '      <div class="w11-card-head">',
      '        <h3 class="w11-card-title">ภารกิจเลือกโหมดเครือข่าย VM (4 สถานการณ์จริง)</h3>',
      '        <span class="w11-badge" data-role="vm-progress">ผ่านแล้ว: 0 / ' + VM_CHALLENGES.length + '</span>',
      '      </div>',
      '      <div class="w11-row" data-role="vm-chall-bar"></div>',
      '      <div class="w11-scen-box" data-role="vm-chall-body"></div>',
      '    </div>',
      '  </section>',
      '</div>'
    ].join('\n');

    var container = host.querySelector('.w11-lab');
    var nosBar = container.querySelector('[data-role="nos-bar"]');
    var nosBody = container.querySelector('[data-role="nos-body"]');
    var nosProgress = container.querySelector('[data-role="nos-progress"]');
    var modeGrid = container.querySelector('[data-role="mode-grid"]');
    var topoBox = container.querySelector('[data-role="topo-box"]');
    var connMatrix = container.querySelector('[data-role="conn-matrix"]');
    var modeSummary = container.querySelector('[data-role="mode-summary"]');
    var vmChallBar = container.querySelector('[data-role="vm-chall-bar"]');
    var vmChallBody = container.querySelector('[data-role="vm-chall-body"]');
    var vmProgress = container.querySelector('[data-role="vm-progress"]');

    function renderNosAdvisor() {
      var done = Object.keys(state.nosSolved).length;
      nosProgress.textContent = 'ผ่านแล้ว: ' + done + ' / ' + NOS_CASES.length;
      nosProgress.className = 'w11-badge ' + (done === NOS_CASES.length ? 'success' : '');

      nosBar.innerHTML = NOS_CASES.map(function (c, i) {
        var isDone = !!state.nosSolved[c.id];
        var cls = 'w11-btn' + (i === state.nosCaseIdx ? ' active' : '') + (isDone && i !== state.nosCaseIdx ? ' solved' : '');
        return '<button type="button" class="' + cls + '" data-nos-case="' + i + '">' + (isDone ? '✔ ' : '') + escapeHtml(c.label) + '</button>';
      }).join('');

      var cs = NOS_CASES[state.nosCaseIdx];
      var pk = state.nosPicks[cs.id] || { nos: '', hyp: '', msg: '', ok: false };
      var nosOpts = ['Windows Server (2022 / 2025)', 'Linux Server (Ubuntu / Rocky)'];
      var hypOpts = ['Type 1 (Bare-Metal: Proxmox / ESXi)', 'Type 2 (Hosted: VirtualBox / VMware Workstation)'];

      nosBody.innerHTML = [
        '<h4 style="margin:0;font-size:1rem;color:var(--ink);">' + escapeHtml(cs.title) + '</h4>',
        '<p style="margin:0;font-size:0.9rem;color:var(--ink-muted);line-height:1.55;">' + escapeHtml(cs.desc) + '</p>',
        '<div><strong style="font-size:0.86rem;color:var(--primary-ink);">1. เลือกระบบปฏิบัติการเครือข่าย (NOS):</strong></div>',
        '<div class="w11-choice-grid">' + nosOpts.map(function (o) {
          return '<button type="button" class="w11-btn' + (pk.nos === o ? ' active' : '') + '" data-pick-nos="' + escapeHtml(o) + '">' + escapeHtml(o) + '</button>';
        }).join('') + '</div>',
        '<div><strong style="font-size:0.86rem;color:var(--primary-ink);">2. เลือกประเภท Hypervisor:</strong></div>',
        '<div class="w11-choice-grid">' + hypOpts.map(function (o) {
          return '<button type="button" class="w11-btn' + (pk.hyp === o ? ' active' : '') + '" data-pick-hyp="' + escapeHtml(o) + '">' + escapeHtml(o) + '</button>';
        }).join('') + '</div>',
        '<div class="w11-row"><button type="button" class="w11-btn primary" data-action="check-nos">' + icon('check') + ' <span>ตรวจคำแนะนำ</span></button></div>',
        pk.msg ? '<div class="w11-feedback ' + (pk.ok ? 'ok' : 'err') + '">' + escapeHtml(pk.msg) + '</div>' : ''
      ].join('');
    }

    function renderVmSimulator() {
      var keys = ['bridged', 'nat', 'hostonly', 'internal'];
      modeGrid.innerHTML = keys.map(function (k) {
        var m = VM_MODES[k];
        return '<button type="button" class="w11-mode-btn' + (state.vmMode === k ? ' active' : '') + '" data-vm-mode="' + k + '"><strong>' + escapeHtml(m.name) + '</strong><small>' + escapeHtml(m.tagline) + '</small></button>';
      }).join('');

      var cur = VM_MODES[state.vmMode];
      var lanOk = state.vmMode === 'bridged' || state.vmMode === 'nat';
      var hostOk = state.vmMode !== 'internal';

      topoBox.innerHTML = [
        '<div class="w11-row" style="justify-content:space-between;">',
        '  <strong>แผนผังการจ่าย IP จำลอง: ' + escapeHtml(cur.name) + '</strong>',
        '  <span class="w11-badge">' + escapeHtml(cur.tagline) + '</span>',
        '</div>',
        '<div class="w11-node-grid">',
        '  <div class="w11-node connected"><div class="w11-node-title">VM #1 (Server)</div><div class="w11-node-ip">' + escapeHtml(cur.vm1Ip) + '</div></div>',
        '  <div class="w11-node ' + (state.vmMode === 'nat' ? 'isolated' : 'connected') + '"><div class="w11-node-title">VM #2 (Client)</div><div class="w11-node-ip">' + escapeHtml(cur.vm2Ip) + '</div></div>',
        '  <div class="w11-node ' + (hostOk ? 'connected' : 'isolated') + '"><div class="w11-node-title">เครื่องโฮสต์จริง (Host PC)</div><div class="w11-node-ip">' + escapeHtml(cur.hostIp) + '</div></div>',
        '  <div class="w11-node ' + (lanOk ? 'connected' : 'isolated') + '"><div class="w11-node-title">เราเตอร์ห้องแล็บ & Internet</div><div class="w11-node-ip">' + escapeHtml(cur.lanIp) + '</div></div>',
        '</div>'
      ].join('');

      connMatrix.innerHTML = cur.matrix.map(function (cell) {
        return '<div class="w11-mcell ' + escapeHtml(cell.status) + '"><strong style="font-size:0.86rem;">' + escapeHtml(cell.k) + '</strong><div style="font-weight:700;font-size:0.92rem;">' + escapeHtml(cell.text) + '</div><small style="font-size:0.79rem;opacity:0.9;">' + escapeHtml(cell.note) + '</small></div>';
      }).join('');

      modeSummary.innerHTML = '<strong style="color:var(--primary-ink);">คำแนะนำการใช้งานโหมด ' + escapeHtml(cur.name) + ':</strong> ' + escapeHtml(cur.summary);
    }

    function renderVmChallenges() {
      var done = Object.keys(state.vmSolved).length;
      vmProgress.textContent = 'ผ่านแล้ว: ' + done + ' / ' + VM_CHALLENGES.length;
      vmProgress.className = 'w11-badge ' + (done === VM_CHALLENGES.length ? 'success' : '');

      vmChallBar.innerHTML = VM_CHALLENGES.map(function (c, i) {
        var isDone = !!state.vmSolved[c.id];
        var cls = 'w11-btn' + (i === state.vmChallIdx ? ' active' : '') + (isDone && i !== state.vmChallIdx ? ' solved' : '');
        return '<button type="button" class="' + cls + '" data-vm-chall="' + i + '">' + (isDone ? '✔ ' : '') + escapeHtml(c.label) + '</button>';
      }).join('');

      var ch = VM_CHALLENGES[state.vmChallIdx];
      var pk = state.vmPicks[ch.id] || { pick: '', msg: '', ok: false };
      var opts = [
        { k: 'bridged', label: 'Bridged Adapter' },
        { k: 'nat', label: 'NAT' },
        { k: 'hostonly', label: 'Host-Only Adapter' },
        { k: 'internal', label: 'Internal Network' }
      ];

      vmChallBody.innerHTML = [
        '<p style="margin:0;font-size:0.94rem;color:var(--ink);font-weight:600;line-height:1.55;">' + escapeHtml(ch.prompt) + '</p>',
        '<div class="w11-choice-grid">' + opts.map(function (o) {
          return '<button type="button" class="w11-btn' + (pk.pick === o.k ? ' active' : '') + '" data-pick-vmmode="' + o.k + '">' + escapeHtml(o.label) + '</button>';
        }).join('') + '</div>',
        '<div class="w11-row"><button type="button" class="w11-btn primary" data-action="check-vm-chall">' + icon('check') + ' <span>ตรวจคำตอบ</span></button></div>',
        pk.msg ? '<div class="w11-feedback ' + (pk.ok ? 'ok' : 'err') + '">' + escapeHtml(pk.msg) + '</div>' : ''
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

      var nosCaseBtn = e.target.closest('[data-nos-case]');
      if (nosCaseBtn) {
        state.nosCaseIdx = parseInt(nosCaseBtn.getAttribute('data-nos-case'), 10);
        renderNosAdvisor();
        return;
      }

      var pickNos = e.target.closest('[data-pick-nos]');
      if (pickNos) {
        var cs1 = NOS_CASES[state.nosCaseIdx];
        var pk1 = state.nosPicks[cs1.id] || { nos: '', hyp: '', msg: '', ok: false };
        pk1.nos = pickNos.getAttribute('data-pick-nos');
        state.nosPicks[cs1.id] = pk1;
        renderNosAdvisor();
        return;
      }

      var pickHyp = e.target.closest('[data-pick-hyp]');
      if (pickHyp) {
        var cs2 = NOS_CASES[state.nosCaseIdx];
        var pk2 = state.nosPicks[cs2.id] || { nos: '', hyp: '', msg: '', ok: false };
        pk2.hyp = pickHyp.getAttribute('data-pick-hyp');
        state.nosPicks[cs2.id] = pk2;
        renderNosAdvisor();
        return;
      }

      var vmModeBtn = e.target.closest('[data-vm-mode]');
      if (vmModeBtn) {
        state.vmMode = vmModeBtn.getAttribute('data-vm-mode');
        renderVmSimulator();
        return;
      }

      var vmChallBtn = e.target.closest('[data-vm-chall]');
      if (vmChallBtn) {
        state.vmChallIdx = parseInt(vmChallBtn.getAttribute('data-vm-chall'), 10);
        renderVmChallenges();
        return;
      }

      var pickVmMode = e.target.closest('[data-pick-vmmode]');
      if (pickVmMode) {
        var ch1 = VM_CHALLENGES[state.vmChallIdx];
        var vpk1 = state.vmPicks[ch1.id] || { pick: '', msg: '', ok: false };
        vpk1.pick = pickVmMode.getAttribute('data-pick-vmmode');
        state.vmPicks[ch1.id] = vpk1;
        renderVmChallenges();
        return;
      }

      var actBtn = e.target.closest('[data-action]');
      if (!actBtn) return;
      var act = actBtn.getAttribute('data-action');
      if (act === 'check-nos') {
        var cs = NOS_CASES[state.nosCaseIdx];
        var pk = state.nosPicks[cs.id] || { nos: '', hyp: '', msg: '', ok: false };
        if (!pk.nos || !pk.hyp) {
          pk.ok = false;
          pk.msg = 'กรุณาเลือกทั้ง NOS และประเภท Hypervisor ให้ครบทั้ง 2 ข้อก่อนตรวจ';
        } else if (pk.nos === cs.ansNos && pk.hyp === cs.ansHyp) {
          pk.ok = true;
          pk.msg = '✔ ถูกต้อง! ' + cs.explain;
          state.nosSolved[cs.id] = true;
        } else {
          pk.ok = false;
          pk.msg = 'ยังไม่ตรงจุด — ลองตรวจสอบตารางเทียบด้านบน (ดูว่างานนี้เน้น AD/Windows หรือ Web/Docker และรันบน Server เปล่าหรือบน Windows 11)';
        }
        state.nosPicks[cs.id] = pk;
        renderNosAdvisor();
      } else if (act === 'check-vm-chall') {
        var ch = VM_CHALLENGES[state.vmChallIdx];
        var vpk = state.vmPicks[ch.id] || { pick: '', msg: '', ok: false };
        if (!vpk.pick) {
          vpk.ok = false;
          vpk.msg = 'กรุณาเลือกโหมดเครือข่าย VM ก่อนกดตรวจ';
        } else if (vpk.pick === ch.ans) {
          vpk.ok = true;
          vpk.msg = '✔ ถูกต้อง! ' + ch.explain;
          state.vmSolved[ch.id] = true;
          state.vmMode = ch.ans;
          renderVmSimulator();
        } else {
          vpk.ok = false;
          vpk.msg = 'ยังไม่ใช่โหมดที่เหมาะที่สุด — ลองคลิกดูตารางการเชื่อมต่อด้านบนว่าโหมดใดอนุญาต/ปิดกั้น Host, VM, LAN และ Internet ตรงตามโจทย์';
        }
        state.vmPicks[ch.id] = vpk;
        renderVmChallenges();
      }
    }

    renderNosAdvisor();
    renderVmSimulator();
    renderVmChallenges();

    container.addEventListener('click', onClick);

    function unmount() {
      container.removeEventListener('click', onClick);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  global.NetLab.labs.w11 = { mount: mount };
})(window);
