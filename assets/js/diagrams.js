/* ==========================================================================
   NetLab 21900-1005 — Educational SVG Diagrams Library (9 Core Diagrams)
   Theme-aware (Light & Dark Mode via CSS Custom Properties), Responsive & XSS-safe
   Author & Owner: คุณ ชนกันต์ แสงขัติย์ (Chanakan)
   สาขาวิชาเทคโนโลยีสารสนเทศ วิทยาลัยเทคโนโลยีโปลิเทคนิคลานนา เชียงใหม่
   ========================================================================== */
(function (global) {
  'use strict';

  var NetLab = global.NetLab = global.NetLab || {};

  function esc(str) {
    if (typeof NetLab.escapeHtml === 'function') {
      return NetLab.escapeHtml(str);
    }
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function svgOpen(viewBox, ariaLabel) {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + esc(viewBox) + '" ' +
      'width="100%" style="max-width: 100%; height: auto; display: block;" ' +
      'role="img" aria-label="' + esc(ariaLabel) + '">'
    );
  }

  /* Reusable arrowhead markers scoped per SVG id prefix */
  function markerDefs(prefix) {
    var p = esc(prefix);
    return (
      '<defs>' +
      '  <marker id="' + p + '-arr-primary" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
      '    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--primary)"/>' +
      '  </marker>' +
      '  <marker id="' + p + '-arr-accent" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
      '    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent)"/>' +
      '  </marker>' +
      '  <marker id="' + p + '-arr-amber" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
      '    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--amber)"/>' +
      '  </marker>' +
      '  <marker id="' + p + '-arr-success" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
      '    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--success)"/>' +
      '  </marker>' +
      '  <marker id="' + p + '-arr-danger" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
      '    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--danger)"/>' +
      '  </marker>' +
      '</defs>'
    );
  }

  /* 1. comm-duplex: ทิศทางการสื่อสาร 3 รูปแบบ (w01) */
  function renderCommDuplex() {
    var rows = [
      {
        y: 22,
        badge: '1. SIMPLEX (ทางเดียว)',
        badgeFill: 'var(--accent-soft)',
        badgeInk: 'var(--accent-ink)',
        stroke: 'var(--accent)',
        leftTitle: 'ผู้ส่ง (Sender)',
        leftSub: 'เช่น เครื่องอาจารย์ / สถานีวิทยุ',
        rightTitle: 'ผู้รับ (Receiver)',
        rightSub: 'เช่น จอโปรเจกเตอร์ / โทรทัศน์',
        lane: 'single',
        note: 'ส่งได้ทางเดียวตลอดเวลา ตอบกลับไม่ได้'
      },
      {
        y: 132,
        badge: '2. HALF-DUPLEX (กึ่งสองทาง)',
        badgeFill: 'var(--amber-soft)',
        badgeInk: 'var(--amber-ink)',
        stroke: 'var(--amber)',
        leftTitle: 'อุปกรณ์ A (Tx / Rx)',
        leftSub: 'เช่น วิทยุสื่อสาร / Hub LAN',
        rightTitle: 'อุปกรณ์ B (Tx / Rx)',
        rightSub: 'สลับกันส่งคนละเวลา (T1 → / T2 ←)',
        lane: 'half',
        note: 'ผลัดกันส่งทีละฝั่ง หากส่งพร้อมกันจะชนกัน'
      },
      {
        y: 242,
        badge: '3. FULL-DUPLEX (สองทางพร้อมกัน)',
        badgeFill: 'var(--primary-soft)',
        badgeInk: 'var(--primary-ink)',
        stroke: 'var(--primary)',
        leftTitle: 'อุปกรณ์ A (Tx + Rx)',
        leftSub: 'เช่น PC + Gigabit Switch',
        rightTitle: 'อุปกรณ์ B (Tx + Rx)',
        rightSub: 'แยกคู่สายส่ง (Tx) และรับ (Rx)',
        lane: 'full',
        note: 'ส่งและรับสวนทางพร้อมกันได้ทันที ไม่ชนกัน'
      }
    ];

    var body = markerDefs('duplex');
    body += '<rect x="8" y="8" width="704" height="344" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>';

    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      body += '<rect x="22" y="' + r.y + '" width="676" height="96" rx="10" fill="var(--surface-muted)" stroke="var(--border-strong)" stroke-width="1"/>';
      body += '<rect x="34" y="' + (r.y + 10) + '" width="230" height="22" rx="6" fill="' + r.badgeFill + '"/>';
      body += '<text x="44" y="' + (r.y + 25) + '" font-size="11.5" font-weight="700" fill="' + r.badgeInk + '">' + esc(r.badge) + '</text>';
      body += '<text x="684" y="' + (r.y + 25) + '" text-anchor="end" font-size="11.5" font-weight="600" fill="var(--ink-muted)">' + esc(r.note) + '</text>';

      /* Left Node */
      body += '<rect x="34" y="' + (r.y + 40) + '" width="178" height="44" rx="8" fill="var(--surface)" stroke="' + r.stroke + '" stroke-width="1.5"/>';
      body += '<text x="123" y="' + (r.y + 59) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">' + esc(r.leftTitle) + '</text>';
      body += '<text x="123" y="' + (r.y + 76) + '" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">' + esc(r.leftSub) + '</text>';

      /* Right Node */
      body += '<rect x="508" y="' + (r.y + 40) + '" width="178" height="44" rx="8" fill="var(--surface)" stroke="' + r.stroke + '" stroke-width="1.5"/>';
      body += '<text x="597" y="' + (r.y + 59) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">' + esc(r.rightTitle) + '</text>';
      body += '<text x="597" y="' + (r.y + 76) + '" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">' + esc(r.rightSub) + '</text>';

      if (r.lane === 'single') {
        body += '<line x1="220" y1="' + (r.y + 62) + '" x2="496" y2="' + (r.y + 62) + '" stroke="var(--accent)" stroke-width="3" marker-end="url(#duplex-arr-accent)"/>';
        body += '<rect x="292" y="' + (r.y + 44) + '" width="136" height="18" rx="4" fill="var(--surface)"/>';
        body += '<text x="360" y="' + (r.y + 56) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-ink)">ทางเดียว (Tx Only)</text>';
      } else if (r.lane === 'half') {
        body += '<line x1="220" y1="' + (r.y + 54) + '" x2="496" y2="' + (r.y + 54) + '" stroke="var(--amber)" stroke-width="2.5" marker-end="url(#duplex-arr-amber)"/>';
        body += '<line x1="500" y1="' + (r.y + 72) + '" x2="224" y2="' + (r.y + 72) + '" stroke="var(--amber)" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#duplex-arr-amber)"/>';
        body += '<text x="360" y="' + (r.y + 49) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--amber-ink)">เวลา T1: A ส่ง → B</text>';
        body += '<text x="360" y="' + (r.y + 87) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--amber-ink)">เวลา T2: B สลับส่ง → A</text>';
      } else {
        body += '<line x1="220" y1="' + (r.y + 53) + '" x2="496" y2="' + (r.y + 53) + '" stroke="var(--primary)" stroke-width="2.75" marker-end="url(#duplex-arr-primary)"/>';
        body += '<line x1="500" y1="' + (r.y + 72) + '" x2="224" y2="' + (r.y + 72) + '" stroke="var(--success)" stroke-width="2.75" marker-end="url(#duplex-arr-success)"/>';
        body += '<text x="360" y="' + (r.y + 48) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--primary-ink)">ช่องส่ง Tx (พร้อมกัน)</text>';
        body += '<text x="360" y="' + (r.y + 87) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--success-ink)">ช่องรับ Rx (พร้อมกัน)</text>';
      }
    }

    return svgOpen('0 0 720 360', 'แผนภาพทิศทางการสื่อสาร 3 รูปแบบ Simplex Half-Duplex และ Full-Duplex') + body + '</svg>';
  }

  /* 2. network-scope: ขอบเขตเครือข่าย PAN -> LAN -> MAN -> WAN (w02) */
  function renderNetworkScope() {
    var body = '';
    body += '<rect x="8" y="8" width="704" height="334" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>';

    /* Concentric Scope Rings on Left */
    var cx = 215;
    var cy = 175;
    /* WAN */
    body += '<circle cx="' + cx + '" cy="' + cy + '" r="146" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>';
    body += '<text x="' + cx + '" y="49" text-anchor="middle" font-size="13" font-weight="700" fill="var(--amber-ink)">WAN (ระดับโลก / ไม่จำกัด)</text>';
    /* MAN */
    body += '<circle cx="' + cx + '" cy="' + (cy + 14) + '" r="112" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>';
    body += '<text x="' + cx + '" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent-ink)">MAN (ระดับเมือง 10–50 กม.)</text>';
    /* LAN */
    body += '<circle cx="' + cx + '" cy="' + (cy + 28) + '" r="78" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/>';
    body += '<text x="' + cx + '" y="144" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--primary-ink)">LAN (อาคาร 10 ม.–1 กม.)</text>';
    /* PAN */
    body += '<circle cx="' + cx + '" cy="' + (cy + 44) + '" r="42" fill="var(--surface)" stroke="var(--success)" stroke-width="2.2"/>';
    body += '<text x="' + cx + '" y="' + (cy + 41) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--success-ink)">PAN</text>';
    body += '<text x="' + cx + '" y="' + (cy + 56) + '" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink-muted)">1–10 ม.</text>';

    /* Legend Cards on Right */
    var items = [
      {
        y: 26,
        code: 'PAN',
        title: 'Personal Area Network (1 – 10 ม.)',
        desc: 'Bluetooth, USB, NFC • หูฟังไร้สาย / Smartwatch',
        fill: 'var(--success-soft)',
        stroke: 'var(--success)',
        ink: 'var(--success-ink)'
      },
      {
        y: 102,
        code: 'LAN',
        title: 'Local Area Network (10 ม. – 1 กม.)',
        desc: 'สาย UTP (802.3), Wi-Fi (802.11) • ห้องแล็บ / อาคาร',
        fill: 'var(--primary-soft)',
        stroke: 'var(--primary)',
        ink: 'var(--primary-ink)'
      },
      {
        y: 178,
        code: 'MAN',
        title: 'Metropolitan Area Network (10 – 50 กม.)',
        desc: 'Fiber Optic, ไมโครเวฟ • CCTV เมือง / ข้ามวิทยาเขต',
        fill: 'var(--accent-soft)',
        stroke: 'var(--accent)',
        ink: 'var(--accent-ink)'
      },
      {
        y: 254,
        code: 'WAN',
        title: 'Wide Area Network (ประเทศ / ทั่วโลก)',
        desc: 'โครงข่าย ISP, เคเบิลใต้น้ำ, ดาวเทียม • อินเทอร์เน็ต',
        fill: 'var(--amber-soft)',
        stroke: 'var(--amber)',
        ink: 'var(--amber-ink)'
      }
    ];

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      body += '<rect x="386" y="' + it.y + '" width="308" height="64" rx="10" fill="var(--surface-muted)" stroke="' + it.stroke + '" stroke-width="1.3"/>';
      body += '<rect x="398" y="' + (it.y + 11) + '" width="50" height="24" rx="6" fill="' + it.fill + '"/>';
      body += '<text x="423" y="' + (it.y + 27) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + it.ink + '">' + esc(it.code) + '</text>';
      body += '<text x="458" y="' + (it.y + 27) + '" font-size="12.5" font-weight="700" fill="var(--ink)">' + esc(it.title) + '</text>';
      body += '<text x="398" y="' + (it.y + 50) + '" font-size="11.5" fill="var(--ink-muted)">' + esc(it.desc) + '</text>';
    }

    return svgOpen('0 0 720 350', 'แผนภาพวงซ้อนแสดงขอบเขตเครือข่าย PAN LAN MAN และ WAN') + body + '</svg>';
  }

  /* 3. topology-types: 4 โทโพโลยีหลัก Bus, Star, Ring, Mesh (w04) */
  function renderTopologyTypes() {
    var body = '';
    body += '<rect x="8" y="8" width="704" height="364" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>';

    /* Panel 1: Bus (top-left) */
    body += '<rect x="22" y="22" width="330" height="160" rx="10" fill="var(--surface-muted)" stroke="var(--border-strong)" stroke-width="1"/>';
    body += '<text x="36" y="44" font-size="13" font-weight="700" fill="var(--ink)">1. Bus Topology (แบบบัส)</text>';
    body += '<text x="36" y="166" font-size="11" fill="var(--ink-muted)">ใช้สายแกนหลักร่วมกัน • ขาด 1 จุดล่มทั้งวง</text>';
    body += '<line x1="62" y1="98" x2="312" y2="98" stroke="var(--amber)" stroke-width="4"/>';
    body += '<rect x="52" y="90" width="10" height="16" rx="2" fill="var(--danger)"/>';
    body += '<rect x="312" y="90" width="10" height="16" rx="2" fill="var(--danger)"/>';
    var busXs = [95, 160, 215, 280];
    for (var b = 0; b < busXs.length; b++) {
      var bx = busXs[b];
      var up = b % 2 === 0;
      body += '<line x1="' + bx + '" y1="98" x2="' + bx + '" y2="' + (up ? 74 : 122) + '" stroke="var(--border-strong)" stroke-width="2"/>';
      body += '<rect x="' + (bx - 18) + '" y="' + (up ? 54 : 122) + '" width="36" height="20" rx="5" fill="var(--surface)" stroke="var(--amber)" stroke-width="1.5"/>';
      body += '<text x="' + bx + '" y="' + (up ? 68 : 136) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">PC' + (b + 1) + '</text>';
    }

    /* Panel 2: Star (top-right) */
    body += '<rect x="368" y="22" width="330" height="160" rx="10" fill="var(--surface-muted)" stroke="var(--primary)" stroke-width="1.4"/>';
    body += '<text x="382" y="44" font-size="13" font-weight="700" fill="var(--primary-ink)">2. Star Topology (แบบดาว ★ นิยมสุด)</text>';
    body += '<text x="382" y="166" font-size="11" fill="var(--ink-muted)">รวมที่ Switch กลาง • สายขาดเครื่องเดียวไม่กระทบอื่น</text>';
    var starCoords = [
      { x: 432, y: 74, label: 'PC1' },
      { x: 634, y: 74, label: 'PC2' },
      { x: 432, y: 128, label: 'PC3' },
      { x: 634, y: 128, label: 'PC4' }
    ];
    for (var s = 0; s < starCoords.length; s++) {
      body += '<line x1="533" y1="101" x2="' + starCoords[s].x + '" y2="' + starCoords[s].y + '" stroke="var(--primary)" stroke-width="2"/>';
      body += '<rect x="' + (starCoords[s].x - 20) + '" y="' + (starCoords[s].y - 12) + '" width="40" height="24" rx="5" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.5"/>';
      body += '<text x="' + starCoords[s].x + '" y="' + (starCoords[s].y + 4) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">' + starCoords[s].label + '</text>';
    }
    body += '<rect x="500" y="85" width="66" height="32" rx="7" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2"/>';
    body += '<text x="533" y="105" text-anchor="middle" font-size="11" font-weight="700" fill="var(--primary-ink)">Switch</text>';

    /* Panel 3: Ring (bottom-left) */
    body += '<rect x="22" y="196" width="330" height="162" rx="10" fill="var(--surface-muted)" stroke="var(--border-strong)" stroke-width="1"/>';
    body += '<text x="36" y="218" font-size="13" font-weight="700" fill="var(--ink)">3. Ring Topology (แบบวงแหวน)</text>';
    body += '<text x="36" y="342" font-size="11" fill="var(--ink-muted)">ส่งต่อเป็นวงปิดด้วย Token • ขาด 1 จุดวงล่ม</text>';
    body += '<circle cx="187" cy="276" r="42" fill="none" stroke="var(--accent)" stroke-width="2.5"/>';
    var ringNodes = [
      { x: 187, y: 234, label: 'N1' },
      { x: 236, y: 276, label: 'N2' },
      { x: 187, y: 318, label: 'N3' },
      { x: 138, y: 276, label: 'N4' }
    ];
    for (var rn = 0; rn < ringNodes.length; rn++) {
      var n = ringNodes[rn];
      body += '<circle cx="' + n.x + '" cy="' + n.y + '" r="14" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>';
      body += '<text x="' + n.x + '" y="' + (n.y + 4) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">' + n.label + '</text>';
    }

    /* Panel 4: Mesh (bottom-right) */
    body += '<rect x="368" y="196" width="330" height="162" rx="10" fill="var(--surface-muted)" stroke="var(--border-strong)" stroke-width="1"/>';
    body += '<text x="382" y="218" font-size="13" font-weight="700" fill="var(--ink)">4. Mesh Topology (แบบตาข่าย)</text>';
    body += '<text x="382" y="342" font-size="11" fill="var(--ink-muted)">โยงถึงกันทุกจุด • เส้นทางสำรองสูงสุด ต้นทุนสูง</text>';
    var meshPts = [
      { x: 472, y: 244, label: 'R1' },
      { x: 594, y: 244, label: 'R2' },
      { x: 472, y: 310, label: 'R3' },
      { x: 594, y: 310, label: 'R4' }
    ];
    for (var i1 = 0; i1 < meshPts.length; i1++) {
      for (var i2 = i1 + 1; i2 < meshPts.length; i2++) {
        body += '<line x1="' + meshPts[i1].x + '" y1="' + meshPts[i1].y + '" x2="' + meshPts[i2].x + '" y2="' + meshPts[i2].y + '" stroke="var(--success)" stroke-width="1.8"/>';
      }
    }
    for (var m = 0; m < meshPts.length; m++) {
      var mp = meshPts[m];
      body += '<circle cx="' + mp.x + '" cy="' + mp.y + '" r="15" fill="var(--surface)" stroke="var(--success)" stroke-width="1.8"/>';
      body += '<text x="' + mp.x + '" y="' + (mp.y + 4) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">' + mp.label + '</text>';
    }

    return svgOpen('0 0 720 380', 'แผนภาพโครงสร้างโทโพโลยีเครือข่าย 4 รูปแบบ Bus Star Ring และ Mesh') + body + '</svg>';
  }

  /* 4. osi-7-layers: แบบจำลอง OSI 7 Layers + PDU + อุปกรณ์ (w04) */
  function renderOsi7Layers() {
    var layers = [
      { num: 'L7', name: 'Application', role: 'ติดต่อโปรแกรมผู้ใช้ (HTTP, DNS, DHCP)', pdu: 'Data', fill: 'var(--accent-soft)', stroke: 'var(--accent)', ink: 'var(--accent-ink)' },
      { num: 'L6', name: 'Presentation', role: 'แปลงรหัส เข้ารหัส TLS/SSL และบีบอัด', pdu: 'Data', fill: 'var(--accent-soft)', stroke: 'var(--accent)', ink: 'var(--accent-ink)' },
      { num: 'L5', name: 'Session', role: 'เปิด ควบคุม และปิดช่วงการสื่อสาร', pdu: 'Data', fill: 'var(--accent-soft)', stroke: 'var(--accent)', ink: 'var(--accent-ink)' },
      { num: 'L4', name: 'Transport', role: 'แบ่งข้อมูล ระบุพอร์ต (TCP / UDP)', pdu: 'Segment', fill: 'var(--amber-soft)', stroke: 'var(--amber)', ink: 'var(--amber-ink)' },
      { num: 'L3', name: 'Network', role: 'กำหนด IP Address & หาเส้นทาง (Router)', pdu: 'Packet', fill: 'var(--primary-soft)', stroke: 'var(--primary)', ink: 'var(--primary-ink)' },
      { num: 'L2', name: 'Data Link', role: 'เฟรมข้อมูล & MAC Address (Switch / NIC)', pdu: 'Frame', fill: 'var(--success-soft)', stroke: 'var(--success)', ink: 'var(--success-ink)' },
      { num: 'L1', name: 'Physical', role: 'ส่งบิต 0/1 ผ่านสาย UTP, Fiber, Wi-Fi', pdu: 'Bits', fill: 'var(--surface-muted)', stroke: 'var(--border-strong)', ink: 'var(--ink)' }
    ];

    var body = markerDefs('osi');
    body += '<rect x="8" y="8" width="704" height="364" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>';

    /* Column Headers */
    body += '<text x="120" y="30" font-size="11.5" font-weight="700" fill="var(--ink-muted)">ชั้นสื่อสาร (OSI L7 → L1)</text>';
    body += '<text x="530" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink-muted)">หน่วยข้อมูล (PDU)</text>';

    /* Left Sender Arrow (Top -> Down) */
    body += '<line x1="42" y1="54" x2="42" y2="338" stroke="var(--primary)" stroke-width="2.5" marker-end="url(#osi-arr-primary)"/>';
    body += '<text x="34" y="196" text-anchor="middle" transform="rotate(-90 34 196)" font-size="11" font-weight="700" fill="var(--primary-ink)">ฝั่งส่ง Encapsulation (L7 → L1)</text>';

    /* Right Receiver Arrow (Bottom -> Up) */
    body += '<line x1="676" y1="338" x2="676" y2="54" stroke="var(--accent)" stroke-width="2.5" marker-end="url(#osi-arr-accent)"/>';
    body += '<text x="692" y="196" text-anchor="middle" transform="rotate(-90 692 196)" font-size="11" font-weight="700" fill="var(--accent-ink)">ฝั่งรับ De-encapsulation (L1 → L7)</text>';

    for (var i = 0; i < layers.length; i++) {
      var l = layers[i];
      var y = 42 + i * 44;
      body += '<rect x="66" y="' + y + '" width="400" height="36" rx="8" fill="' + l.fill + '" stroke="' + l.stroke + '" stroke-width="1.4"/>';
      body += '<text x="82" y="' + (y + 22) + '" font-size="12.5" font-weight="700" fill="' + l.ink + '">' + esc(l.num + '  ' + l.name) + '</text>';
      body += '<text x="206" y="' + (y + 22) + '" font-size="11.5" fill="var(--ink)">' + esc(l.role) + '</text>';

      /* PDU Pill */
      body += '<rect x="478" y="' + y + '" width="106" height="36" rx="8" fill="var(--surface-muted)" stroke="' + l.stroke + '" stroke-width="1.2"/>';
      body += '<text x="531" y="' + (y + 22) + '" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">' + esc(l.pdu) + '</text>';

      /* Group Braces / Labels */
      if (i === 1) {
        body += '<text x="626" y="' + (y + 22) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-ink)">Software Layers</text>';
      } else if (i === 5) {
        body += '<text x="626" y="' + (y + 22) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--success-ink)">Hardware Layers</text>';
      }
    }

    return svgOpen('0 0 720 380', 'แผนภาพแบบจำลอง OSI 7 Layers หน่วยข้อมูล PDU และทิศทางการห่อหุ้มข้อมูล') + body + '</svg>';
  }

  /* 5. t568ab-pinout: มาตรฐานสาย UTP RJ-45 T568A & T568B (w05) */
  function renderT568abPinout() {
    var t568a = [
      { pin: 1, name: 'ขาว-เขียว (W/G)', color: '#22C55E', striped: true, role: 'TX+' },
      { pin: 2, name: 'เขียว (G)', color: '#22C55E', striped: false, role: 'TX-' },
      { pin: 3, name: 'ขาว-ส้ม (W/O)', color: '#F97316', striped: true, role: 'RX+' },
      { pin: 4, name: 'น้ำเงิน (B)', color: '#3B82F6', striped: false, role: 'BI_D3+' },
      { pin: 5, name: 'ขาว-น้ำเงิน (W/B)', color: '#3B82F6', striped: true, role: 'BI_D3-' },
      { pin: 6, name: 'ส้ม (O)', color: '#F97316', striped: false, role: 'RX-' },
      { pin: 7, name: 'ขาว-น้ำตาล (W/Br)', color: '#92400E', striped: true, role: 'BI_D4+' },
      { pin: 8, name: 'น้ำตาล (Br)', color: '#92400E', striped: false, role: 'BI_D4-' }
    ];
    var t568b = [
      { pin: 1, name: 'ขาว-ส้ม (W/O)', color: '#F97316', striped: true, role: 'TX+' },
      { pin: 2, name: 'ส้ม (O)', color: '#F97316', striped: false, role: 'TX-' },
      { pin: 3, name: 'ขาว-เขียว (W/G)', color: '#22C55E', striped: true, role: 'RX+' },
      { pin: 4, name: 'น้ำเงิน (B)', color: '#3B82F6', striped: false, role: 'BI_D3+' },
      { pin: 5, name: 'ขาว-น้ำเงิน (W/B)', color: '#3B82F6', striped: true, role: 'BI_D3-' },
      { pin: 6, name: 'เขียว (G)', color: '#22C55E', striped: false, role: 'RX-' },
      { pin: 7, name: 'ขาว-น้ำตาล (W/Br)', color: '#92400E', striped: true, role: 'BI_D4+' },
      { pin: 8, name: 'น้ำตาล (Br)', color: '#92400E', striped: false, role: 'BI_D4-' }
    ];

    function drawStandardCard(x, title, subtitle, pins, accentStroke, badgeFill, badgeInk) {
      var out = '<rect x="' + x + '" y="18" width="328" height="302" rx="12" fill="var(--surface-muted)" stroke="' + accentStroke + '" stroke-width="1.5"/>';
      out += '<rect x="' + (x + 14) + '" y="28" width="300" height="28" rx="6" fill="' + badgeFill + '"/>';
      out += '<text x="' + (x + 164) + '" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="' + badgeInk + '">' + esc(title) + '</text>';
      out += '<text x="' + (x + 164) + '" y="70" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">' + esc(subtitle) + '</text>';

      for (var i = 0; i < pins.length; i++) {
        var p = pins[i];
        var y = 80 + i * 28;
        out += '<rect x="' + (x + 14) + '" y="' + y + '" width="300" height="24" rx="5" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="0.9"/>';
        out += '<text x="' + (x + 26) + '" y="' + (y + 16) + '" font-size="11" font-weight="700" fill="var(--ink)">P' + p.pin + '</text>';

        /* Wire swatch */
        var swX = x + 52;
        var swY = y + 5;
        if (p.striped) {
          out += '<rect x="' + swX + '" y="' + swY + '" width="44" height="14" rx="3" fill="#FFFFFF" stroke="var(--ink-muted)" stroke-width="1"/>';
          out += '<rect x="' + swX + '" y="' + (swY + 4) + '" width="44" height="6" fill="' + p.color + '"/>';
        } else {
          out += '<rect x="' + swX + '" y="' + swY + '" width="44" height="14" rx="3" fill="' + p.color + '" stroke="var(--ink-muted)" stroke-width="1"/>';
        }

        out += '<text x="' + (x + 106) + '" y="' + (y + 16) + '" font-size="11.5" font-weight="600" fill="var(--ink)">' + esc(p.name) + '</text>';
        out += '<text x="' + (x + 304) + '" y="' + (y + 16) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--ink-muted)">' + esc(p.role) + '</text>';
      }
      return out;
    }

    var body = '';
    body += '<rect x="8" y="8" width="704" height="364" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>';
    body += drawStandardCard(22, 'มาตรฐาน TIA/EIA-568A', 'คู่เขียวอยู่พิน 1–2 • คู่ส้มอยู่พิน 3–6', t568a, 'var(--accent)', 'var(--accent-soft)', 'var(--accent-ink)');
    body += drawStandardCard(370, 'มาตรฐาน TIA/EIA-568B (นิยมหลัก)', 'คู่ส้มอยู่พิน 1–2 • คู่เขียวอยู่พิน 3–6', t568b, 'var(--primary)', 'var(--primary-soft)', 'var(--primary-ink)');

    /* Bottom Legend Strip */
    body += '<rect x="22" y="330" width="676" height="32" rx="8" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.1"/>';
    body += '<text x="360" y="350" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--amber-ink)">สายตรง (Straight): B–B หรือ A–A (PC ↔ Switch)  |  สายไขว้ (Crossover): A–B สลับคู่ 1,2 ↔ 3,6 (PC ↔ PC)</text>';

    return svgOpen('0 0 720 380', 'แผนภาพมาตรฐานรหัสสีสาย UTP RJ-45 ทั้ง 8 พินของ T568A และ T568B') + body + '</svg>';
  }

  /* 6. tcpip-encapsulation: การห่อหุ้มข้อมูล TCP/IP 4 ชั้น (w07) */
  function renderTcpipEncapsulation() {
    var body = markerDefs('encap');
    body += '<rect x="8" y="8" width="704" height="354" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>';

    var steps = [
      {
        y: 24,
        layer: '4. Application',
        pdu: 'Data',
        boxes: [{ w: 170, label: 'Data (HTTPS GET)', fill: 'var(--accent-soft)', stroke: 'var(--accent)', ink: 'var(--accent-ink)' }],
        note: 'ข้อมูลจากแอปพลิเคชัน'
      },
      {
        y: 92,
        layer: '3. Transport',
        pdu: 'Segment',
        boxes: [
          { w: 108, label: 'TCP Header (:443)', fill: 'var(--amber-soft)', stroke: 'var(--amber)', ink: 'var(--amber-ink)' },
          { w: 162, label: 'Data', fill: 'var(--accent-soft)', stroke: 'var(--accent)', ink: 'var(--accent-ink)' }
        ],
        note: 'แนบ Port ต้นทาง/ปลายทาง'
      },
      {
        y: 160,
        layer: '2. Internet',
        pdu: 'Packet',
        boxes: [
          { w: 104, label: 'IP Header (Src/Dst)', fill: 'var(--primary-soft)', stroke: 'var(--primary)', ink: 'var(--primary-ink)' },
          { w: 86, label: 'TCP Hdr', fill: 'var(--amber-soft)', stroke: 'var(--amber)', ink: 'var(--amber-ink)' },
          { w: 132, label: 'Data', fill: 'var(--accent-soft)', stroke: 'var(--accent)', ink: 'var(--accent-ink)' }
        ],
        note: 'แนบ IP หาเส้นทาง'
      },
      {
        y: 228,
        layer: '1. Network Access (L2)',
        pdu: 'Frame',
        boxes: [
          { w: 92, label: 'MAC Header', fill: 'var(--success-soft)', stroke: 'var(--success)', ink: 'var(--success-ink)' },
          { w: 72, label: 'IP Hdr', fill: 'var(--primary-soft)', stroke: 'var(--primary)', ink: 'var(--primary-ink)' },
          { w: 66, label: 'TCP', fill: 'var(--amber-soft)', stroke: 'var(--amber)', ink: 'var(--amber-ink)' },
          { w: 102, label: 'Data', fill: 'var(--accent-soft)', stroke: 'var(--accent)', ink: 'var(--accent-ink)' },
          { w: 58, label: 'FCS', fill: 'var(--danger-soft)', stroke: 'var(--danger)', ink: 'var(--danger-ink)' }
        ],
        note: 'แนบ MAC + ตรวจผิด FCS'
      }
    ];

    for (var i = 0; i < steps.length; i++) {
      var st = steps[i];
      body += '<rect x="22" y="' + st.y + '" width="154" height="50" rx="8" fill="var(--surface-muted)" stroke="var(--border-strong)" stroke-width="1.1"/>';
      body += '<text x="99" y="' + (st.y + 22) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">' + esc(st.layer) + '</text>';
      body += '<text x="99" y="' + (st.y + 39) + '" text-anchor="middle" font-size="11" font-weight="700" fill="var(--primary-ink)">PDU: ' + esc(st.pdu) + '</text>';

      var curX = 192;
      for (var j = 0; j < st.boxes.length; j++) {
        var bx = st.boxes[j];
        body += '<rect x="' + curX + '" y="' + (st.y + 6) + '" width="' + bx.w + '" height="38" rx="6" fill="' + bx.fill + '" stroke="' + bx.stroke + '" stroke-width="1.3"/>';
        body += '<text x="' + (curX + bx.w / 2) + '" y="' + (st.y + 29) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="' + bx.ink + '">' + esc(bx.label) + '</text>';
        curX += bx.w + 4;
      }

      body += '<text x="694" y="' + (st.y + 29) + '" text-anchor="end" font-size="10.5" fill="var(--ink-muted)">' + esc(st.note) + '</text>';

      if (i < steps.length - 1) {
        body += '<line x1="99" y1="' + (st.y + 52) + '" x2="99" y2="' + (st.y + 66) + '" stroke="var(--primary)" stroke-width="2" marker-end="url(#encap-arr-primary)"/>';
      }
    }

    /* Layer 1 Bits Stream at bottom */
    body += '<line x1="99" y1="280" x2="99" y2="294" stroke="var(--primary)" stroke-width="2" marker-end="url(#encap-arr-primary)"/>';
    body += '<rect x="22" y="298" width="676" height="46" rx="9" fill="var(--surface-muted)" stroke="var(--border-strong)" stroke-width="1.3"/>';
    body += '<text x="36" y="325" font-size="12" font-weight="700" fill="var(--ink)">1. Physical (Bits):</text>';
    body += '<text x="200" y="325" font-size="13" font-weight="700" font-family="var(--font-mono)" fill="var(--primary-ink)">01001101 10110010 00111010 11001011 ...</text>';
    body += '<text x="684" y="325" text-anchor="end" font-size="11" fill="var(--ink-muted)">ส่งออกสาย UTP / Fiber / Wi-Fi</text>';

    return svgOpen('0 0 720 364', 'แผนภาพกระบวนการห่อหุ้มข้อมูล TCP/IP 4 ชั้น Data Segment Packet Frame Bits') + body + '</svg>';
  }

  /* 7. subnet-cidr: แบ่ง 192.168.10.0/24 เป็น 4 วง /26 (w08) */
  function renderSubnetCidr() {
    var body = '';
    body += '<rect x="8" y="8" width="704" height="334" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>';

    /* Top /24 Parent Bar */
    body += '<rect x="24" y="22" width="672" height="46" rx="9" fill="var(--surface-muted)" stroke="var(--border-strong)" stroke-width="1.4"/>';
    body += '<text x="360" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">เครือข่ายต้นทาง: 192.168.10.0/24 (ทั้งหมด 256 IP • Block = 256)</text>';
    body += '<text x="360" y="59" text-anchor="middle" font-size="11" fill="var(--ink-muted)">ยืม 2 บิต (n = 2 → 2² = 4 วง) • เหลือโฮสต์ h = 6 บิต → Block Size = 64 • ใช้งานได้วงละ 2⁶ − 2 = 62 เครื่อง (/26 = 255.255.255.192)</text>';

    /* Ruler Ticks */
    body += '<line x1="24" y1="84" x2="696" y2="84" stroke="var(--border-strong)" stroke-width="2"/>';
    var ticks = [
      { x: 24, label: '.0' },
      { x: 192, label: '.64' },
      { x: 360, label: '.128' },
      { x: 528, label: '.192' },
      { x: 696, label: '.255' }
    ];
    for (var t = 0; t < ticks.length; t++) {
      body += '<line x1="' + ticks[t].x + '" y1="76" x2="' + ticks[t].x + '" y2="94" stroke="var(--ink)" stroke-width="2"/>';
      body += '<text x="' + ticks[t].x + '" y="109" text-anchor="' + (t === 0 ? 'start' : (t === ticks.length - 1 ? 'end' : 'middle')) + '" font-size="11.5" font-weight="700" font-family="var(--font-mono)" fill="var(--ink)">' + ticks[t].label + '</text>';
    }

    var subnets = [
      { x: 24, title: 'วงที่ 1: ห้องแล็บ 1', net: '.0', usable: '.1 – .62', bc: '.63', fill: 'var(--primary-soft)', stroke: 'var(--primary)', ink: 'var(--primary-ink)' },
      { x: 194, title: 'วงที่ 2: ห้องแล็บ 2', net: '.64', usable: '.65 – .126', bc: '.127', fill: 'var(--accent-soft)', stroke: 'var(--accent)', ink: 'var(--accent-ink)' },
      { x: 364, title: 'วงที่ 3: ห้องพักครู', net: '.128', usable: '.129 – .190', bc: '.191', fill: 'var(--amber-soft)', stroke: 'var(--amber)', ink: 'var(--amber-ink)' },
      { x: 534, title: 'วงที่ 4: สำนักงาน', net: '.192', usable: '.193 – .254', bc: '.255', fill: 'var(--success-soft)', stroke: 'var(--success)', ink: 'var(--success-ink)' }
    ];

    for (var i = 0; i < subnets.length; i++) {
      var sn = subnets[i];
      body += '<rect x="' + sn.x + '" y="122" width="162" height="162" rx="10" fill="var(--surface-muted)" stroke="' + sn.stroke + '" stroke-width="1.5"/>';
      body += '<rect x="' + (sn.x + 8) + '" y="130" width="146" height="26" rx="6" fill="' + sn.fill + '"/>';
      body += '<text x="' + (sn.x + 81) + '" y="147" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + sn.ink + '">' + esc(sn.title) + '</text>';

      body += '<text x="' + (sn.x + 12) + '" y="176" font-size="10.5" font-weight="700" fill="var(--danger-ink)">Network ID (สงวน)</text>';
      body += '<text x="' + (sn.x + 12) + '" y="192" font-size="12" font-weight="700" font-family="var(--font-mono)" fill="var(--ink)">192.168.10' + esc(sn.net) + '</text>';

      body += '<text x="' + (sn.x + 12) + '" y="216" font-size="10.5" font-weight="700" fill="var(--success-ink)">Usable (62 เครื่อง)</text>';
      body += '<text x="' + (sn.x + 12) + '" y="232" font-size="12" font-weight="700" font-family="var(--font-mono)" fill="var(--ink)">' + esc(sn.usable) + '</text>';

      body += '<text x="' + (sn.x + 12) + '" y="256" font-size="10.5" font-weight="700" fill="var(--danger-ink)">Broadcast (สงวน)</text>';
      body += '<text x="' + (sn.x + 12) + '" y="272" font-size="12" font-weight="700" font-family="var(--font-mono)" fill="var(--ink)">192.168.10' + esc(sn.bc) + '</text>';
    }

    body += '<rect x="24" y="296" width="672" height="32" rx="8" fill="var(--surface-muted)" stroke="var(--border-strong)" stroke-width="1"/>';
    body += '<text x="360" y="316" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink)">กฎเหล็ก: ห้ามตั้งค่า Network ID และ Broadcast IP ให้เครื่องลูกข่าย (ต้องใช้ช่วง Usable 62 IP ตรงกลางเท่านั้น)</text>';

    return svgOpen('0 0 720 344', 'แผนภาพแบ่งเครือข่ายย่อย 192.168.10.0/24 เป็น 4 วงย่อย /26') + body + '</svg>';
  }

  /* 8. dhcp-dora: กระบวนการ DHCP DORA 4 ขั้นตอน (w13) */
  function renderDhcpDora() {
    var body = markerDefs('dora');
    body += '<rect x="8" y="8" width="704" height="354" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>';

    /* Client & Server Headers + Lifelines */
    body += '<rect x="34" y="22" width="160" height="44" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>';
    body += '<text x="114" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent-ink)">DHCP Client</text>';
    body += '<text x="114" y="58" text-anchor="middle" font-size="10.5" fill="var(--ink)">UDP Port 68 (ยังไม่มี IP)</text>';
    body += '<line x1="114" y1="66" x2="114" y2="310" stroke="var(--accent)" stroke-width="2" stroke-dasharray="5 4"/>';

    body += '<rect x="526" y="22" width="160" height="44" rx="9" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.6"/>';
    body += '<text x="606" y="42" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--primary-ink)">DHCP Server</text>';
    body += '<text x="606" y="58" text-anchor="middle" font-size="10.5" fill="var(--ink)">UDP Port 67 (192.168.10.10)</text>';
    body += '<line x1="606" y1="66" x2="606" y2="310" stroke="var(--primary)" stroke-width="2" stroke-dasharray="5 4"/>';

    var msgs = [
      { y: 102, dir: 'right', code: '1. D — DHCPDISCOVER', detail: 'Broadcast (255.255.255.255) ถามหา DHCP Server ในวง LAN', color: 'var(--accent)', fill: 'var(--accent-soft)', ink: 'var(--accent-ink)' },
      { y: 158, dir: 'left', code: '2. O — DHCPOFFER', detail: 'Server เสนอ IP ว่างจาก Active Pool (เช่น 192.168.10.50/24)', color: 'var(--primary)', fill: 'var(--primary-soft)', ink: 'var(--primary-ink)' },
      { y: 214, dir: 'right', code: '3. R — DHCPREQUEST', detail: 'Broadcast ยืนยันขอรับ IP จาก Server ที่เลือกใช้งาน', color: 'var(--amber)', fill: 'var(--amber-soft)', ink: 'var(--amber-ink)' },
      { y: 270, dir: 'left', code: '4. A — DHCPACK', detail: 'อนุมัติ Lease + Option 003 Gateway & Option 006 DNS', color: 'var(--success)', fill: 'var(--success-soft)', ink: 'var(--success-ink)' }
    ];

    for (var i = 0; i < msgs.length; i++) {
      var m = msgs[i];
      var markerId = m.color === 'var(--accent)' ? 'dora-arr-accent' : (m.color === 'var(--primary)' ? 'dora-arr-primary' : (m.color === 'var(--amber)' ? 'dora-arr-amber' : 'dora-arr-success'));
      if (m.dir === 'right') {
        body += '<line x1="120" y1="' + m.y + '" x2="594" y2="' + m.y + '" stroke="' + m.color + '" stroke-width="2.6" marker-end="url(#' + markerId + ')"/>';
      } else {
        body += '<line x1="600" y1="' + m.y + '" x2="126" y2="' + m.y + '" stroke="' + m.color + '" stroke-width="2.6" marker-end="url(#' + markerId + ')"/>';
      }
      body += '<rect x="175" y="' + (m.y - 31) + '" width="370" height="25" rx="6" fill="' + m.fill + '" stroke="' + m.color + '" stroke-width="1"/>';
      body += '<text x="360" y="' + (m.y - 14) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + m.ink + '">' + esc(m.code) + '</text>';
      body += '<text x="360" y="' + (m.y + 16) + '" text-anchor="middle" font-size="11" fill="var(--ink-muted)">' + esc(m.detail) + '</text>';
    }

    /* Footer Lease Renewal Notice */
    body += '<rect x="24" y="318" width="672" height="32" rx="8" fill="var(--surface-muted)" stroke="var(--border-strong)" stroke-width="1"/>';
    body += '<text x="360" y="338" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">ต่ออายุอัตโนมัติ: Timer T1 (50% ของ Lease) ขอต่อแบบ Unicast • T2 (87.5%) ขอต่อแบบ Broadcast</text>';

    return svgOpen('0 0 720 364', 'แผนภาพลำดับขั้นตอน DHCP DORA ทั้ง 4 ขั้น Discover Offer Request Acknowledge') + body + '</svg>';
  }

  /* 9. firewall-dmz: สถาปัตยกรรม 3 โซน WAN / Firewall / DMZ / LAN (w15) */
  function renderFirewallDmz() {
    var body = markerDefs('fw');
    body += '<rect x="8" y="8" width="704" height="344" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/>';

    /* Zone 1: Untrusted WAN */
    body += '<rect x="22" y="30" width="168" height="260" rx="12" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1.6"/>';
    body += '<text x="106" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="var(--danger-ink)">1. Untrusted WAN</text>';
    body += '<text x="106" y="76" text-anchor="middle" font-size="11" fill="var(--ink)">อินเทอร์เน็ตภายนอก</text>';
    body += '<rect x="38" y="102" width="136" height="58" rx="8" fill="var(--surface)" stroke="var(--danger)" stroke-width="1.2"/>';
    body += '<text x="106" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">ผู้ใช้ทั่วไป / ผู้โจมตี</text>';
    body += '<text x="106" y="145" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">ไม่น่าเชื่อถือ 100%</text>';
    body += '<rect x="38" y="182" width="136" height="84" rx="8" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1"/>';
    body += '<text x="106" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="var(--danger-ink)">Port เสี่ยงที่ต้องบล็อก</text>';
    body += '<text x="106" y="226" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--ink)">TCP 23 (Telnet)</text>';
    body += '<text x="106" y="243" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--ink)">TCP 445 (SMB)</text>';
    body += '<text x="106" y="260" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--ink)">TCP 3389 (RDP)</text>';

    /* Center Firewall */
    body += '<rect x="242" y="30" width="154" height="260" rx="12" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="2"/>';
    body += '<text x="319" y="58" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--amber-ink)">Firewall</text>';
    body += '<text x="319" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">Stateful Inspection</text>';
    body += '<rect x="256" y="96" width="126" height="176" rx="8" fill="var(--surface)" stroke="var(--amber)" stroke-width="1.2"/>';
    body += '<text x="319" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">ตรวจ 5-Tuple &amp; ACL</text>';
    body += '<text x="319" y="138" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">• Source / Dest IP</text>';
    body += '<text x="319" y="155" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">• Source / Dest Port</text>';
    body += '<text x="319" y="172" text-anchor="middle" font-size="10.5" fill="var(--ink-muted)">• Protocol (TCP/UDP)</text>';
    body += '<line x1="268" y1="188" x2="370" y2="188" stroke="var(--border-strong)" stroke-width="1"/>';
    body += '<text x="319" y="208" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--primary-ink)">Top-Down First-Match</text>';
    body += '<text x="319" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--success-ink)">#10 ALLOW → DMZ :443</text>';
    body += '<text x="319" y="244" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--danger-ink)">#40 DENY DMZ → LAN</text>';
    body += '<text x="319" y="262" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--danger-ink)">#99 Implicit DENY</text>';

    /* Zone 2: DMZ (top-right) */
    body += '<rect x="454" y="30" width="244" height="120" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="1.6"/>';
    body += '<text x="576" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="var(--primary-ink)">2. DMZ (เขตกันชนสาธารณะ)</text>';
    body += '<rect x="470" y="72" width="212" height="62" rx="8" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.2"/>';
    body += '<text x="576" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">Web / Mail Server</text>';
    body += '<text x="576" y="116" text-anchor="middle" font-size="10.5" fill="var(--success-ink)">เปิดเฉพาะ TCP 443 (HTTPS) / 80</text>';

    /* Zone 3: Trusted LAN (bottom-right) */
    body += '<rect x="454" y="170" width="244" height="120" rx="12" fill="var(--success-soft)" stroke="var(--success)" stroke-width="1.6"/>';
    body += '<text x="576" y="196" text-anchor="middle" font-size="13" font-weight="700" fill="var(--success-ink)">3. Trusted LAN (เครือข่ายภายใน)</text>';
    body += '<rect x="470" y="212" width="212" height="62" rx="8" fill="var(--surface)" stroke="var(--success)" stroke-width="1.2"/>';
    body += '<text x="576" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">เครื่องพนักงาน &amp; ฐานข้อมูลบัญชี</text>';
    body += '<text x="576" y="256" text-anchor="middle" font-size="10.5" fill="var(--danger-ink)">ห้าม WAN/DMZ เชื่อมเข้าตรง</text>';

    /* Arrows */
    body += '<line x1="190" y1="130" x2="236" y2="130" stroke="var(--danger)" stroke-width="2.5" marker-end="url(#fw-arr-danger)"/>';
    body += '<line x1="396" y1="92" x2="448" y2="92" stroke="var(--success)" stroke-width="2.6" marker-end="url(#fw-arr-success)"/>';
    body += '<text x="425" y="83" text-anchor="middle" font-size="10" font-weight="700" fill="var(--success-ink)">ALLOW :443</text>';
    body += '<line x1="396" y1="230" x2="448" y2="230" stroke="var(--danger)" stroke-width="2.4" stroke-dasharray="4 3" marker-end="url(#fw-arr-danger)"/>';
    body += '<text x="425" y="220" text-anchor="middle" font-size="10" font-weight="700" fill="var(--danger-ink)">DENY</text>';
    /* DMZ to LAN block bar */
    body += '<line x1="576" y1="150" x2="576" y2="168" stroke="var(--danger)" stroke-width="2.5" stroke-dasharray="3 3"/>';
    body += '<rect x="526" y="149" width="100" height="20" rx="5" fill="var(--danger-soft)" stroke="var(--danger)" stroke-width="1"/>';
    body += '<text x="576" y="163" text-anchor="middle" font-size="10" font-weight="700" fill="var(--danger-ink)">DMZ → LAN ✗</text>';

    /* Footer */
    body += '<rect x="22" y="304" width="676" height="32" rx="8" fill="var(--surface-muted)" stroke="var(--border-strong)" stroke-width="1"/>';
    body += '<text x="360" y="324" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">หลักการกันชน DMZ: ผู้ใช้ภายนอกเข้าเว็บที่ DMZ (:443) ได้ แต่เจาะข้ามจาก DMZ เข้าสู่ LAN ภายในไม่ได้</text>';

    return svgOpen('0 0 720 350', 'แผนภาพสถาปัตยกรรมความปลอดภัย 3 โซน WAN Firewall DMZ และ Trusted LAN') + body + '</svg>';
  }

  NetLab.DIAGRAMS = {
    'comm-duplex': {
      id: 'comm-duplex',
      title: 'แผนภาพทิศทางการสื่อสารข้อมูล 3 รูปแบบ (Simplex / Half-Duplex / Full-Duplex)',
      caption: 'เปรียบเทียบช่องทางการไหลของข้อมูลและการแยกคู่สาย Tx/Rx บน Gigabit Switch',
      renderSvg: renderCommDuplex
    },
    'network-scope': {
      id: 'network-scope',
      title: 'แผนภาพวงซ้อนขอบเขตเครือข่าย PAN ⊂ LAN ⊂ MAN ⊂ WAN',
      caption: 'จำแนกตามระยะทางครอบคลุม สื่อกลางหลัก และตัวอย่างการใช้งานจริง',
      renderSvg: renderNetworkScope
    },
    'topology-types': {
      id: 'topology-types',
      title: 'แผนภาพโครงสร้างโทโพโลยีเครือข่าย 4 รูปแบบ (Bus / Star / Ring / Mesh)',
      caption: 'ห้องปฏิบัติการและสำนักงานนิยมแบบ Star ผ่าน Switch กลางเพราะดูแลง่ายและทนต่อสายขาดรายเครื่อง',
      renderSvg: renderTopologyTypes
    },
    'osi-7-layers': {
      id: 'osi-7-layers',
      title: 'แผนภาพแบบจำลอง OSI 7 Layers, หน่วยข้อมูล (PDU) และทิศทาง Encapsulation',
      caption: 'ฝั่งส่งเติม Header ลงจาก L7 → L1 และฝั่งรับแกะข้อมูลขึ้นจาก L1 → L7',
      renderSvg: renderOsi7Layers
    },
    't568ab-pinout': {
      id: 't568ab-pinout',
      title: 'แผนภาพรหัสสีสาย UTP หัว RJ-45 ทั้ง 8 พิน มาตรฐาน T568A และ T568B',
      caption: 'หันเขี้ยวทองแดงขึ้น นับพิน 1 จากซ้ายไปขวา — สลับเฉพาะคู่สีส้ม (1–2) กับคู่สีเขียว (3–6)',
      renderSvg: renderT568abPinout
    },
    'tcpip-encapsulation': {
      id: 'tcpip-encapsulation',
      title: 'แผนภาพการห่อหุ้มข้อมูล TCP/IP 4 ชั้น (Data → Segment → Packet → Frame → Bits)',
      caption: 'ทุกชั้นเติม Header กำกับทั้ง Port ปลายทาง, IP ปลายทาง และ MAC + FCS ก่อนส่งเป็นบิต',
      renderSvg: renderTcpipEncapsulation
    },
    'subnet-cidr': {
      id: 'subnet-cidr',
      title: 'แผนภาพการแบ่งเครือข่ายย่อย 192.168.10.0/24 เป็น 4 วงย่อย (/26)',
      caption: 'Block Size = 64 แบ่งได้ 4 แผนก ใช้ได้จริงวงละ 62 เครื่อง (สงวนเลขหัว Network และเลขท้าย Broadcast)',
      renderSvg: renderSubnetCidr
    },
    'dhcp-dora': {
      id: 'dhcp-dora',
      title: 'แผนภาพลำดับขั้นตอน DHCP DORA (Discover → Offer → Request → ACK)',
      caption: 'ทำงานบน UDP Port 67/68 พร้อมระบบต่ออายุสัญญาเช่า T1 (50%) และ T2 (87.5%)',
      renderSvg: renderDhcpDora
    },
    'firewall-dmz': {
      id: 'firewall-dmz',
      title: 'แผนภาพสถาปัตยกรรมความปลอดภัย 3 โซน (WAN / DMZ / Trusted LAN)',
      caption: 'Firewall ใช้ Stateful Inspection + Top-Down ACL เปิดเฉพาะบริการจำเป็นใน DMZ และกัน DMZ → LAN',
      renderSvg: renderFirewallDmz
    }
  };

  NetLab.renderDiagram = function (id, extraClass) {
    var entry = NetLab.DIAGRAMS && NetLab.DIAGRAMS[id];
    if (!entry || typeof entry.renderSvg !== 'function') {
      return '';
    }
    var safeId = esc(entry.id || id);
    var cls = 'nl-diagram-figure' + (extraClass ? ' ' + esc(extraClass) : '');
    return (
      '<figure class="' + cls + '" data-testid="diagram-' + safeId + '">' +
      '  <div class="nl-diagram-canvas">' + entry.renderSvg() + '</div>' +
      '  <figcaption class="nl-diagram-caption">' +
      '    <strong>' + esc(entry.title) + '</strong>' +
      (entry.caption ? '<span>' + esc(entry.caption) + '</span>' : '') +
      '  </figcaption>' +
      '</figure>'
    );
  };
})(window);
