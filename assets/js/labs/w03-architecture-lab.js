/* ==========================================================================
   Week 3 Interactive Lab: Peer-to-Peer vs Client-Server Architecture Advisor
   + Live Topology Diagram + 4 Organization Case Challenges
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
    if (document.getElementById('w03-lab-style')) return;
    var style = document.createElement('style');
    style.id = 'w03-lab-style';
    style.textContent = [
      '.w03-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); min-width: 0; }',
      '.w03-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w03-tab { min-height: 44px; padding: 10px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-family: var(--font-sans); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; }',
      '.w03-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w03-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w03-panel { display: none; }',
      '.w03-panel.active { display: flex; flex-direction: column; gap: 16px; }',
      '.w03-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w03-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }',
      '.w03-title { margin: 0; font-size: 1.08rem; font-weight: 700; color: var(--ink); }',
      '.w03-sub { margin: 0 0 12px; font-size: 0.92rem; color: var(--ink-muted); line-height: 1.6; }',
      '.w03-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; background: var(--primary-soft); color: var(--primary-ink); border: 1px solid var(--border); }',
      '.w03-badge.accent { background: var(--accent-soft); color: var(--accent-ink); }',
      '.w03-badge.amber { background: var(--amber-soft); color: var(--amber-ink); }',
      '.w03-badge.success { background: var(--success-soft); color: var(--success-ink); }',
      '.w03-badge.danger { background: var(--danger-soft); color: var(--danger-ink); }',
      '.w03-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: start; }',
      '.w03-controls { display: flex; flex-direction: column; gap: 12px; padding: 14px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); min-width: 0; }',
      '.w03-field { display: flex; flex-direction: column; gap: 6px; }',
      '.w03-label { font-size: 0.88rem; font-weight: 700; color: var(--ink); display: flex; justify-content: space-between; gap: 8px; }',
      '.w03-range { width: 100%; accent-color: var(--primary); min-height: 34px; cursor: pointer; }',
      '.w03-select { min-height: 40px; width: 100%; min-width: 0; padding: 7px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; }',
      '.w03-select:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',
      '.w03-diagram { padding: 14px; border-radius: var(--radius-lg); background: var(--surface-muted); border: 1px solid var(--border); display: flex; flex-direction: column; align-items: center; gap: 10px; min-width: 0; }',
      '.w03-svg { width: 100%; max-width: 340px; height: auto; display: block; }',
      '.w03-verdict { width: 100%; padding: 14px; border-radius: var(--radius-lg); border: 1px solid var(--primary); background: var(--primary-soft); color: var(--primary-ink); font-size: 0.92rem; line-height: 1.6; }',
      '.w03-verdict.cs { border-color: var(--accent); background: var(--accent-soft); color: var(--accent-ink); }',
      '.w03-warn { width: 100%; padding: 10px 12px; border-radius: var(--radius-md); border: 1px solid var(--amber); background: var(--amber-soft); color: var(--amber-ink); font-size: 0.84rem; line-height: 1.5; }',
      '.w03-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }',
      '.w03-btn { min-height: 44px; padding: 9px 16px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; }',
      '.w03-btn:hover { border-color: var(--primary); }',
      '.w03-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w03-btn.sm { min-height: 38px; padding: 6px 12px; font-size: 0.85rem; }',
      '.w03-btn.sel { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w03-case-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }',
      '.w03-case { padding: 14px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); display: flex; flex-direction: column; gap: 10px; min-width: 0; }',
      '.w03-case.ok { border-color: var(--success); background: var(--success-soft); }',
      '.w03-case.err { border-color: var(--danger); background: var(--danger-soft); }',
      '.w03-case-title { font-weight: 700; font-size: 0.96rem; color: var(--ink); }',
      '.w03-case-desc { font-size: 0.88rem; color: var(--ink-muted); line-height: 1.55; }',
      '.w03-case-why { font-size: 0.84rem; color: var(--ink); line-height: 1.5; padding-top: 6px; border-top: 1px solid var(--border); }',
      '@media (max-width: 768px) { .w03-grid { grid-template-columns: 1fr; } .w03-case-grid { grid-template-columns: 1fr; } .w03-card { padding: 14px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  var CASES = [
    {
      id: 'org1',
      title: 'เคส 1: ร้านกาแฟลานนาคอฟฟี่ (4 เครื่อง)',
      desc: 'มีเครื่องคอมพิวเตอร์ 4 เครื่อง (แคชเชียร์ + ออฟฟิศเล็ก) ต้องการแชร์เครื่องพิมพ์ใบเสร็จและโฟลเดอร์สูตรเครื่องดื่มร่วมกัน งบประมาณจำกัดและไม่มีพนักงานไอทีประจำ',
      ans: 'Peer-to-Peer',
      why: 'จำนวนเครื่องไม่เกิน 10 เครื่อง (4 เครื่อง) งบจำกัด และไม่มี SysAdmin — สถาปัตยกรรม Peer-to-Peer (Workgroup) ติดตั้งง่ายและคุ้มค่าที่สุด'
    },
    {
      id: 'org2',
      title: 'เคส 2: บริษัทออกแบบกราฟิก (25 เครื่อง)',
      desc: 'มีนักออกแบบ 25 คน ทำงานกับไฟล์กราฟิกขนาดใหญ่ร่วมกันทุกวัน ต้องการพื้นที่จัดเก็บไฟล์กลางและตั้งเวลาสำรองข้อมูลอัตโนมัติทุกคืน',
      ans: 'Client-Server',
      why: 'มีมากกว่า 10 เครื่องและต้องการ File Server ศูนย์กลางสำหรับแชร์ไฟล์และตั้งเวลา Backup จากจุดเดียว ต้องใช้ Client-Server'
    },
    {
      id: 'org3',
      title: 'เคส 3: สำนักงานบัญชีและภาษี (50 เครื่อง)',
      desc: 'เก็บข้อมูลงบการเงินลูกค้าที่เป็นความลับระดับสูง ต้องกำหนดบัญชีผู้ใช้ แยกสิทธิ์โฟลเดอร์ตามแผนกบัญชี/ตรวจสอบ และบันทึกประวัติเข้าใช้งาน',
      ans: 'Client-Server',
      why: 'ต้องการความมั่นคงปลอดภัยระดับสูงและการกำหนดสิทธิ์จากศูนย์กลาง (Centralized Management) เพื่อคุ้มครองข้อมูลความลับลูกค้า'
    },
    {
      id: 'org4',
      title: 'เคส 4: กลุ่มนักศึกษา ปวช.1 ทำโครงงาน (3 เครื่อง)',
      desc: 'นักศึกษา 3 คนเชื่อมโน้ตบุ๊กในวง LAN เดียวกันชั่วคราวเพื่อเปิดแชร์โฟลเดอร์ส่งไฟล์สไลด์และรูปภาพโครงงานให้กันโดยตรง',
      ans: 'Peer-to-Peer',
      why: 'มีเพียง 3 เครื่อง ทำงานเท่าเทียมกันแบบ Workgroup (net share) ไม่จำเป็นต้องตั้งเครื่อง Server กลาง'
    }
  ];

  function renderDiagramSvg(isClientServer) {
    if (!isClientServer) {
      return '<svg class="w03-svg" viewBox="0 0 320 190" role="img" aria-label="แผนผัง Peer-to-Peer">' +
        '<line x1="70" y1="45" x2="250" y2="45" stroke="var(--primary)" stroke-width="2.5"/>' +
        '<line x1="70" y1="145" x2="250" y2="145" stroke="var(--primary)" stroke-width="2.5"/>' +
        '<line x1="70" y1="45" x2="70" y2="145" stroke="var(--primary)" stroke-width="2.5"/>' +
        '<line x1="250" y1="45" x2="250" y2="145" stroke="var(--primary)" stroke-width="2.5"/>' +
        '<line x1="70" y1="45" x2="250" y2="145" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<line x1="250" y1="45" x2="70" y2="145" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<rect x="30" y="22" width="80" height="44" rx="10" fill="var(--surface)" stroke="var(--primary)" stroke-width="2"/>' +
        '<text x="70" y="49" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Peer 1</text>' +
        '<rect x="210" y="22" width="80" height="44" rx="10" fill="var(--surface)" stroke="var(--primary)" stroke-width="2"/>' +
        '<text x="250" y="49" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Peer 2</text>' +
        '<rect x="30" y="124" width="80" height="44" rx="10" fill="var(--surface)" stroke="var(--primary)" stroke-width="2"/>' +
        '<text x="70" y="151" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Peer 3</text>' +
        '<rect x="210" y="124" width="80" height="44" rx="10" fill="var(--surface)" stroke="var(--primary)" stroke-width="2"/>' +
        '<text x="250" y="151" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Peer 4</text>' +
      '</svg>';
    }
    return '<svg class="w03-svg" viewBox="0 0 320 190" role="img" aria-label="แผนผัง Client-Server">' +
      '<line x1="160" y1="68" x2="55" y2="136" stroke="var(--accent)" stroke-width="2.5"/>' +
      '<line x1="160" y1="68" x2="160" y2="136" stroke="var(--accent)" stroke-width="2.5"/>' +
      '<line x1="160" y1="68" x2="265" y2="136" stroke="var(--accent)" stroke-width="2.5"/>' +
      '<rect x="96" y="16" width="128" height="54" rx="12" fill="var(--accent)" stroke="var(--accent)" stroke-width="2"/>' +
      '<text x="160" y="40" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">Central Server</text>' +
      '<text x="160" y="57" text-anchor="middle" fill="#FFFFFF" font-size="10">File / Auth / Backup</text>' +
      '<rect x="18" y="136" width="74" height="38" rx="9" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2"/>' +
      '<text x="55" y="160" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Client 1</text>' +
      '<rect x="123" y="136" width="74" height="38" rx="9" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2"/>' +
      '<text x="160" y="160" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Client 2</text>' +
      '<rect x="228" y="136" width="74" height="38" rx="9" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="2"/>' +
      '<text x="265" y="160" text-anchor="middle" fill="var(--ink)" font-size="11" font-weight="700">Client N</text>' +
    '</svg>';
  }

  function mount(host, ctx) {
    injectStyles();

    var state = {
      tab: 'advisor',
      pcCount: 6,
      budget: 'low',
      security: 'low',
      backup: 'low',
      casePicks: {},
      caseChecked: false
    };

    var root = document.createElement('div');
    root.className = 'w03-lab';
    host.innerHTML = '';
    host.appendChild(root);

    function evaluateAdvisor() {
      var csScore = 0;
      var reasons = [];

      if (state.pcCount > 10) {
        csScore += 3;
        reasons.push('จำนวนเครื่อง ' + state.pcCount + ' เครื่อง เกินเกณฑ์ 10 เครื่องของ P2P');
      } else {
        reasons.push('จำนวนเครื่อง ' + state.pcCount + ' เครื่อง อยู่ในขอบเขต ≤ 10 เครื่อง');
      }

      if (state.security === 'high') {
        csScore += 3;
        reasons.push('ต้องการความปลอดภัยและการกำหนดสิทธิ์จากศูนย์กลางระดับสูง');
      } else if (state.security === 'mid') {
        csScore += 1;
      }

      if (state.backup === 'high') {
        csScore += 2;
        reasons.push('ต้องการสำรองข้อมูลรวมศูนย์ (Centralized Backup) อย่างเป็นระบบ');
      }

      if (state.budget === 'high') {
        csScore += 1;
      } else if (state.budget === 'low' && state.pcCount <= 10 && state.security !== 'high') {
        csScore -= 1;
        reasons.push('งบประมาณจำกัด เน้นประหยัดไม่ต้องลงทุนเครื่อง Server');
      }

      var recommendCS = csScore >= 3;
      return {
        isCS: recommendCS,
        name: recommendCS ? 'Client-Server Architecture' : 'Peer-to-Peer (P2P / Workgroup)',
        reasons: reasons
      };
    }

    function render() {
      var adv = evaluateAdvisor();
      var caseScore = 0;
      if (state.caseChecked) {
        CASES.forEach(function (c) {
          if (state.casePicks[c.id] === c.ans) caseScore++;
        });
      }

      root.innerHTML =
        '<div class="w03-tabs" role="tablist">' +
          '<button type="button" class="w03-tab' + (state.tab === 'advisor' ? ' active' : '') + '" data-w03-tab="advisor">1. ที่ปรึกษาสถาปัตยกรรม (P2P vs Client-Server)</button>' +
          '<button type="button" class="w03-tab' + (state.tab === 'cases' ? ' active' : '') + '" data-w03-tab="cases">2. วิเคราะห์กรณีศึกษา 4 องค์กร</button>' +
        '</div>' +

        /* PANEL 1 */
        '<div class="w03-panel' + (state.tab === 'advisor' ? ' active' : '') + '">' +
          '<div class="w03-card">' +
            '<div class="w03-head">' +
              '<h3 class="w03-title">เครื่องมือวิเคราะห์และแนะนำสถาปัตยกรรมเครือข่าย</h3>' +
              '<span class="w03-badge ' + (adv.isCS ? 'accent' : '') + '">แนะนำ: ' + escapeHtml(adv.name) + '</span>' +
            '</div>' +
            '<p class="w03-sub">ปรับเงื่อนไขขององค์กรด้านซ้ายเพื่อสังเกตการเปลี่ยนแปลงของโครงสร้างเครือข่าย (Live Diagram) และเหตุผลทางวิศวกรรมด้านขวา</p>' +
            '<div class="w03-grid">' +
              '<div class="w03-controls">' +
                '<div class="w03-field">' +
                  '<label class="w03-label" for="w03-pc-range"><span>จำนวนเครื่องคอมพิวเตอร์ในองค์กร</span><span style="color:var(--primary-ink);">' + state.pcCount + ' เครื่อง</span></label>' +
                  '<input id="w03-pc-range" class="w03-range" type="range" min="2" max="100" value="' + state.pcCount + '">' +
                  '<div style="font-size:0.78rem;color:var(--ink-subtle);">เกณฑ์มาตรฐาน: ≤ 10 เครื่องเหมาะกับ P2P • > 10 เครื่องควรใช้ Client-Server</div>' +
                '</div>' +
                '<div class="w03-field">' +
                  '<label class="w03-label" for="w03-budget">งบประมาณการลงทุนและผู้ดูแลระบบ (SysAdmin)</label>' +
                  '<select id="w03-budget" class="w03-select">' +
                    '<option value="low"' + (state.budget === 'low' ? ' selected' : '') + '>ประหยัดมาก — ไม่มีงบซื้อ Server / ไม่มี SysAdmin</option>' +
                    '<option value="mid"' + (state.budget === 'mid' ? ' selected' : '') + '>ปานกลาง — ลงทุน Server ระดับเริ่มต้นได้</option>' +
                    '<option value="high"' + (state.budget === 'high' ? ' selected' : '') + '>สูง — รองรับ Server + NOS + ผู้ดูแลระบบประจำ</option>' +
                  '</select>' +
                '</div>' +
                '<div class="w03-field">' +
                  '<label class="w03-label" for="w03-security">ระดับความปลอดภัยและการจำกัดสิทธิ์ผู้ใช้</label>' +
                  '<select id="w03-security" class="w03-select">' +
                    '<option value="low"' + (state.security === 'low' ? ' selected' : '') + '>พื้นฐาน — แชร์ไฟล์ทั่วไปในกลุ่มงาน (Workgroup)</option>' +
                    '<option value="mid"' + (state.security === 'mid' ? ' selected' : '') + '>ปานกลาง — ต้องการรหัสผ่านแยกโฟลเดอร์บางส่วน</option>' +
                    '<option value="high"' + (state.security === 'high' ? ' selected' : '') + '>สูงมาก — กำหนดบัญชีและสิทธิ์รายแผนกจากศูนย์กลาง</option>' +
                  '</select>' +
                '</div>' +
                '<div class="w03-field">' +
                  '<label class="w03-label" for="w03-backup">ความต้องการสำรองข้อมูลรวมศูนย์ (Central Backup)</label>' +
                  '<select id="w03-backup" class="w03-select">' +
                    '<option value="low"' + (state.backup === 'low' ? ' selected' : '') + '>ไม่จำเป็น — ผู้ใช้ต่างคนต่างเก็บไฟล์บนเครื่องตนเอง</option>' +
                    '<option value="high"' + (state.backup === 'high' ? ' selected' : '') + '>จำเป็นมาก — ต้องรวมไฟล์และตั้งเวลา Backup ทุกคืน</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="w03-diagram">' +
                renderDiagramSvg(adv.isCS) +
                '<div class="w03-verdict' + (adv.isCS ? ' cs' : '') + '">' +
                  '<strong>คำแนะนำระบบ: ' + escapeHtml(adv.name) + '</strong>' +
                  '<ul style="margin:6px 0 0;padding-left:18px;">' +
                    adv.reasons.map(function (r) { return '<li>' + escapeHtml(r) + '</li>'; }).join('') +
                  '</ul>' +
                '</div>' +
                (adv.isCS
                  ? '<div class="w03-warn"><strong>ข้อควรระวัง (Single Point of Failure):</strong> หาก Central Server ล่มและไม่มีระบบสำรอง (UPS / Redundant Server) บริการทั้งองค์กรจะหยุดชะงักทันที</div>'
                  : '<div class="w03-warn"><strong>คำสั่งตรวจสอบในห้องแล็บ:</strong> ใช้ <code>sysdm.cpl</code> ดูชื่อ Workgroup และ <code>net share</code> ตรวจโฟลเดอร์ที่เปิดแชร์แบบ P2P</div>') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        /* PANEL 2 */
        '<div class="w03-panel' + (state.tab === 'cases' ? ' active' : '') + '">' +
          '<div class="w03-card">' +
            '<div class="w03-head">' +
              '<h3 class="w03-title">ภารกิจวิเคราะห์ 4 กรณีศึกษาองค์กรจริง</h3>' +
              '<span class="w03-badge ' + (state.caseChecked && caseScore === 4 ? 'success' : 'amber') + '">' +
                (state.caseChecked ? ('คะแนน: ' + caseScore + '/4') : 'เลือกสถาปัตยกรรมให้ครบ 4 เคส') +
              '</span>' +
            '</div>' +
            '<div class="w03-case-grid">' +
              CASES.map(function (c) {
                var picked = state.casePicks[c.id] || '';
                var cls = state.caseChecked ? (picked === c.ans ? ' ok' : ' err') : '';
                return '<div class="w03-case' + cls + '">' +
                  '<div class="w03-case-title">' + escapeHtml(c.title) + '</div>' +
                  '<div class="w03-case-desc">' + escapeHtml(c.desc) + '</div>' +
                  '<div class="w03-row">' +
                    ['Peer-to-Peer', 'Client-Server'].map(function (opt) {
                      return '<button type="button" class="w03-btn sm' + (picked === opt ? ' sel' : '') + '" data-w03-case="' + escapeHtml(c.id) + '" data-w03-val="' + opt + '">' + opt + '</button>';
                    }).join('') +
                  '</div>' +
                  (state.caseChecked ? '<div class="w03-case-why"><strong>เฉลย: ' + escapeHtml(c.ans) + '</strong> — ' + escapeHtml(c.why) + '</div>' : '') +
                '</div>';
              }).join('') +
            '</div>' +
            '<div class="w03-row" style="margin-top:12px;">' +
              '<button type="button" class="w03-btn primary" data-w03-action="check-cases">ตรวจคำตอบทั้ง 4 องค์กร</button>' +
              '<button type="button" class="w03-btn" data-w03-action="reset-cases">ล้างคำตอบ</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-w03-tab]');
      if (tabBtn) {
        state.tab = tabBtn.getAttribute('data-w03-tab');
        render();
        return;
      }

      var caseBtn = e.target.closest('[data-w03-case]');
      if (caseBtn) {
        state.casePicks[caseBtn.getAttribute('data-w03-case')] = caseBtn.getAttribute('data-w03-val');
        state.caseChecked = false;
        render();
        return;
      }

      var actBtn = e.target.closest('[data-w03-action]');
      if (actBtn) {
        var act = actBtn.getAttribute('data-w03-action');
        if (act === 'check-cases') {
          state.caseChecked = true;
          render();
        } else if (act === 'reset-cases') {
          state.casePicks = {};
          state.caseChecked = false;
          render();
        }
      }
    }

    function onInput(e) {
      if (e.target && e.target.id === 'w03-pc-range') {
        state.pcCount = parseInt(e.target.value, 10) || 2;
        render();
      }
    }

    function onChange(e) {
      if (!e.target) return;
      if (e.target.id === 'w03-budget') {
        state.budget = e.target.value;
        render();
      } else if (e.target.id === 'w03-security') {
        state.security = e.target.value;
        render();
      } else if (e.target.id === 'w03-backup') {
        state.backup = e.target.value;
        render();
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

  NetLab.labs.w03 = { mount: mount };
})(window);
