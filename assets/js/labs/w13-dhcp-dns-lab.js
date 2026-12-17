/* ==========================================================================
   Week 13 Interactive Lab: DHCP Scope & DORA Animator + Live DNS nslookup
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
      var rendered = window.NetLab.icons.svg(name, cls || 'nl-icon-sm');
      if (rendered) return rendered;
    }
    return '';
  }

  function injectStyles() {
    if (document.getElementById('netlab-style-w13')) return;
    var style = document.createElement('style');
    style.id = 'netlab-style-w13';
    style.textContent = [
      '.w13-lab { display: flex; flex-direction: column; gap: 16px; color: var(--ink); font-family: var(--font-sans); }',
      '.w13-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.w13-tab { min-height: 44px; padding: 10px 16px; border-radius: var(--radius-pill); border: 1px solid var(--border); background: var(--surface); color: var(--ink-muted); font-weight: 600; font-size: 0.94rem; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: background 200ms, color 200ms, border-color 200ms; }',
      '.w13-tab:hover { border-color: var(--primary); color: var(--ink); }',
      '.w13-tab.active { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w13-panel { display: none; }',
      '.w13-panel.active { display: block; }',
      '.w13-card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; box-shadow: var(--shadow-sm); min-width: 0; }',
      '.w13-card + .w13-card { margin-top: 14px; }',
      '.w13-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }',
      '.w13-between { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; }',
      '.w13-btn { min-height: 44px; padding: 9px 15px; border-radius: var(--radius-lg); border: 1px solid var(--border); background: var(--surface-muted); color: var(--ink); font-family: var(--font-sans); font-size: 0.9rem; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: transform 200ms var(--ease-out-expo), border-color 200ms; }',
      '.w13-btn:hover:not(:disabled) { border-color: var(--primary); transform: translateY(-1px); }',
      '.w13-btn:disabled { opacity: 0.45; cursor: not-allowed; }',
      '.w13-btn.primary { background: var(--primary); color: var(--on-primary); border-color: var(--primary); }',
      '.w13-btn.accent { background: var(--accent); color: #fff; border-color: var(--accent); }',
      '.w13-btn.amber { background: var(--amber); color: #fff; border-color: var(--amber); }',
      '.w13-btn.sm { min-height: 36px; padding: 6px 12px; font-size: 0.84rem; border-radius: var(--radius-pill); }',
      '.w13-input, .w13-select { min-height: 40px; padding: 7px 10px; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: var(--surface-muted); color: var(--ink); font-family: var(--font-mono); font-size: 0.92rem; font-weight: 600; min-width: 0; }',
      '.w13-input:focus, .w13-select:focus { outline: 2px solid var(--focus-ring); outline-offset: 1px; }',
      '.w13-fld { display: flex; flex-direction: column; gap: 4px; font-size: 0.82rem; color: var(--ink-muted); font-weight: 600; min-width: 0; }',
      '.w13-cfg-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }',
      '.w13-badge { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: var(--radius-pill); font-size: 0.8rem; font-weight: 700; border: 1px solid var(--border); }',
      '.w13-badge.ok { background: var(--success-soft); color: var(--success-ink); border-color: var(--success); }',
      '.w13-badge.warn { background: var(--danger-soft); color: var(--danger-ink); border-color: var(--danger); }',
      '.w13-badge.rec { background: var(--accent-soft); color: var(--accent-ink); border-color: var(--accent); font-family: var(--font-mono); }',

      /* DORA */
      '.w13-dora-pills { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 14px 0; }',
      '.w13-dora-pill { background: var(--surface); border: 2px solid var(--border); border-radius: var(--radius-lg); padding: 12px; text-align: center; opacity: 0.6; transition: transform 200ms, opacity 200ms, border-color 200ms; min-width: 0; }',
      '.w13-dora-pill.active { opacity: 1; transform: translateY(-2px); box-shadow: var(--shadow-md); }',
      '.w13-dora-pill.done { opacity: 0.95; border-color: var(--success); background: var(--success-soft); }',
      '.w13-dora-ltr { font-size: 1.5rem; font-weight: 700; font-family: var(--font-mono); }',
      '.w13-dora-nm { font-size: 0.92rem; font-weight: 700; }',
      '.w13-dora-sub { font-size: 0.78rem; color: var(--ink-muted); }',

      '.w13-stage-arena { display: grid; grid-template-columns: 240px minmax(0, 1fr) 240px; gap: 16px; align-items: center; background: var(--surface-muted); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 18px; margin-bottom: 14px; }',
      '.w13-node-box { background: var(--surface); border: 2px solid var(--accent); border-radius: var(--radius-lg); padding: 14px; text-align: center; min-width: 0; }',
      '.w13-node-box.server { border-color: var(--primary); }',
      '.w13-node-box.offline { border-color: var(--danger); opacity: 0.65; }',
      '.w13-node-ip { font-family: var(--font-mono); font-size: 0.95rem; font-weight: 700; color: var(--primary-ink); margin-top: 6px; background: var(--surface-muted); padding: 5px 8px; border-radius: var(--radius-sm); overflow-wrap: anywhere; }',
      '.w13-wire-lane { position: relative; min-height: 130px; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 10px; min-width: 0; }',
      '.w13-wire-track { width: 100%; height: 6px; background: var(--border-strong); border-radius: 99px; position: relative; }',
      '.w13-pkt-fly { position: absolute; top: -22px; left: 50%; transform: translateX(-50%); padding: 6px 14px; border-radius: var(--radius-pill); font-size: 0.84rem; font-weight: 700; white-space: nowrap; max-width: 95%; overflow: hidden; text-overflow: ellipsis; box-shadow: var(--shadow-sm); transition: left 450ms var(--ease-out-expo); }',
      '.w13-pkt-fly.pos-left { left: 22%; }',
      '.w13-pkt-fly.pos-mid { left: 50%; }',
      '.w13-pkt-fly.pos-right { left: 78%; }',
      '.w13-wire-msg { margin-top: 24px; font-size: 0.95rem; font-weight: 600; color: var(--ink); text-align: center; }',
      '.w13-wire-detail { font-family: var(--font-mono); font-size: 0.8rem; color: var(--amber-ink); text-align: center; overflow-wrap: anywhere; }',

      '.w13-tbl-wrap { width: 100%; overflow-x: auto; border: 1px solid var(--border); border-radius: var(--radius-lg); }',
      '.w13-tbl { width: 100%; border-collapse: collapse; font-size: 0.88rem; }',
      '.w13-tbl th { background: var(--surface-muted); color: var(--ink); text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--border); white-space: nowrap; }',
      '.w13-tbl td { padding: 9px 12px; border-bottom: 1px solid var(--border); vertical-align: middle; }',
      '.w13-tbl tr:last-child td { border-bottom: none; }',

      /* DNS */
      '.w13-dns-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 16px; align-items: start; }',
      '.w13-dns-hops { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; gap: 8px; align-items: center; background: var(--surface-muted); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 12px; margin-bottom: 14px; }',
      '.w13-hop-box { background: var(--surface); border: 2px solid var(--border); border-radius: var(--radius-md); padding: 10px; text-align: center; min-width: 0; overflow-wrap: anywhere; }',
      '.w13-hop-box.lit { border-color: var(--success); background: var(--success-soft); }',
      '.w13-hop-arrow { color: var(--ink-muted); font-weight: 700; text-align: center; }',
      '.w13-hop-arrow.lit { color: var(--primary); }',
      '.w13-term { background: var(--terminal-bg); color: var(--terminal-ink); border: 1px solid var(--terminal-border); border-radius: var(--radius-lg); overflow: hidden; }',
      '.w13-term-bar { background: var(--terminal-surface); padding: 8px 14px; font-size: 0.82rem; color: var(--terminal-muted); border-bottom: 1px solid var(--terminal-border); }',
      '.w13-term-body { padding: 14px; font-family: var(--font-mono); font-size: 0.88rem; line-height: 1.6; min-height: 210px; white-space: pre-wrap; word-break: break-word; }',
      '.w13-inline-err { margin-top: 8px; padding: 8px 12px; border-radius: var(--radius-md); background: var(--danger-soft); border: 1px solid var(--danger); color: var(--danger-ink); font-size: 0.85rem; display: none; }',

      /* Picker & Timer */
      '.w13-picker-wrap { display: grid; grid-template-columns: 1.15fr 1fr; gap: 16px; align-items: stretch; }',
      '.w13-panel-box { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); padding: 24px; text-align: center; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }',
      '.w13-wheel-num { font-size: clamp(3rem, 9vw, 5rem); font-weight: 700; color: var(--amber); line-height: 1.1; font-family: var(--font-mono); }',
      '.w13-timer-num { font-size: clamp(3rem, 9vw, 5rem); font-weight: 700; color: var(--primary); line-height: 1.1; font-family: var(--font-mono); }',
      '.w13-timer-num.danger { color: var(--danger); }',

      '@media (max-width: 960px) { .w13-cfg-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .w13-stage-arena, .w13-dns-grid, .w13-picker-wrap { grid-template-columns: 1fr; } .w13-dns-hops { grid-template-columns: 1fr; } }',
      '@media (max-width: 640px) { .w13-dora-pills { grid-template-columns: repeat(2, minmax(0, 1fr)); } .w13-card, .w13-panel-box { padding: 14px; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function mount(container, ctx) {
    injectStyles();

    var state = {
      dhcpOnline: true,
      leases: [],
      clientCounter: 0,
      activeSession: null,
      autoTimer: null,
      dnsTimers: [],
      spinIv: null,
      timerIv: null,
      called: [],
      dnsRecords: [
        { host: 'google.com', type: 'A', val: '142.250.199.46' },
        { host: 'google.com', type: 'AAAA', val: '2404:6800:4001:80e::200e' },
        { host: 'google.com', type: 'MX', val: 'smtp.google.com (priority 10)' },
        { host: 'lannapoly.ac.th', type: 'A', val: '203.154.91.112' },
        { host: 'www.lannapoly.ac.th', type: 'CNAME', val: 'lannapoly.ac.th' },
        { host: 'lannapoly.ac.th', type: 'MX', val: 'mail.lannapoly.ac.th (priority 10)' },
        { host: 'youtube.com', type: 'A', val: '142.250.71.142' },
        { host: 'server.lab302.local', type: 'A', val: '192.168.1.10' }
      ]
    };

    function clearAllTimers() {
      if (state.autoTimer) { window.clearInterval(state.autoTimer); state.autoTimer = null; }
      if (state.spinIv) { window.clearInterval(state.spinIv); state.spinIv = null; }
      if (state.timerIv) { window.clearInterval(state.timerIv); state.timerIv = null; }
      state.dnsTimers.forEach(function (id) { window.clearTimeout(id); });
      state.dnsTimers = [];
    }

    container.innerHTML = [
      '<div class="w13-lab" data-testid="w13-lab-root">',
      '  <div class="w13-tabs" role="tablist" aria-label="กิจกรรมสัปดาห์ที่ 13">',
      '    <button type="button" class="w13-tab active" role="tab" aria-selected="true" data-w13-tab="dhcp" data-testid="w13-tab-dhcp">' + icon('server') + '<span>1. จำลอง DHCP (D-O-R-A)</span></button>',
      '    <button type="button" class="w13-tab" role="tab" aria-selected="false" data-w13-tab="dns" data-testid="w13-tab-dns">' + icon('search') + '<span>2. ทดสอบ DNS &amp; แก้ Record สด</span></button>',
      '    <button type="button" class="w13-tab" role="tab" aria-selected="false" data-w13-tab="pick" data-testid="w13-tab-pick">' + icon('clock') + '<span>3. สุ่มเลขที่ &amp; จับเวลา</span></button>',
      '  </div>',

      '  <section class="w13-panel active" role="tabpanel" data-w13-panel="dhcp">',
      '    <div class="w13-card">',
      '      <div class="w13-between" style="margin-bottom:12px;">',
      '        <strong style="font-size:1.05rem;">ตั้งค่า DHCP Server Scope</strong>',
      '        <div class="w13-row">',
      '          <button type="button" class="w13-btn sm" data-w13-dhcppreset="lab">ห้องแล็บ (.100–.150)</button>',
      '          <button type="button" class="w13-btn sm" data-w13-dhcppreset="office">ออฟฟิศ (.50–.80)</button>',
      '          <button type="button" class="w13-btn sm" data-w13-dhcppreset="small">Pool เต็มเร็ว (.10–.12)</button>',
      '        </div>',
      '      </div>',
      '      <div class="w13-cfg-grid">',
      '        <label class="w13-fld">Network 3 ชุดแรก<input id="w13NetPrefix" class="w13-input" value="192.168.1"></label>',
      '        <label class="w13-fld">Start IP<input id="w13PoolStart" type="number" class="w13-input" value="100" min="2" max="253"></label>',
      '        <label class="w13-fld">End IP<input id="w13PoolEnd" type="number" class="w13-input" value="150" min="2" max="254"></label>',
      '        <label class="w13-fld">Lease (ชม.)<input id="w13LeaseHrs" type="number" class="w13-input" value="8" min="1" max="168"></label>',
      '        <label class="w13-fld">Default Gateway<input id="w13GwIp" class="w13-input" value="192.168.1.1"></label>',
      '        <label class="w13-fld">DNS Server<input id="w13DnsIp" class="w13-input" value="8.8.8.8"></label>',
      '      </div>',
      '      <div class="w13-between" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border);">',
      '        <div class="w13-row">',
      '          <button type="button" class="w13-btn primary" data-testid="w13-spawn-client">เพิ่มเครื่องใหม่ต่อ LAN</button>',
      '          <button type="button" class="w13-btn amber" data-testid="w13-next-dora" disabled>' + icon('play') + '<span>ก้าวถัดไป (D → O → R → A)</span></button>',
      '          <button type="button" class="w13-btn accent" data-testid="w13-auto-dora" disabled>รันครบ 4 ขั้นอัตโนมัติ</button>',
      '          <button type="button" class="w13-btn" data-w13-act="toggle-power">สถานะ Server: เปิดทำงาน</button>',
      '        </div>',
      '        <div class="w13-row">',
      '          <span class="w13-badge ok" data-w13-pool-badge>Pool ว่าง: 51 / 51 IP</span>',
      '          <button type="button" class="w13-btn sm" data-w13-act="clear-leases">ล้างตาราง Lease</button>',
      '        </div>',
      '      </div>',
      '    </div>',

      '    <div class="w13-dora-pills">',
      '      <div class="w13-dora-pill" data-w13-pill="D"><div class="w13-dora-ltr" style="color:var(--amber);">D</div><div class="w13-dora-nm">1. Discover</div><div class="w13-dora-sub">Client หา Server (Broadcast)</div></div>',
      '      <div class="w13-dora-pill" data-w13-pill="O"><div class="w13-dora-ltr" style="color:var(--primary);">O</div><div class="w13-dora-nm">2. Offer</div><div class="w13-dora-sub">Server เสนอเลข IP ที่ว่าง</div></div>',
      '      <div class="w13-dora-pill" data-w13-pill="R"><div class="w13-dora-ltr" style="color:var(--accent);">R</div><div class="w13-dora-nm">3. Request</div><div class="w13-dora-sub">Client ตกลงขอใช้เลขนี้</div></div>',
      '      <div class="w13-dora-pill" data-w13-pill="A"><div class="w13-dora-ltr" style="color:var(--success);">A</div><div class="w13-dora-nm">4. Acknowledge</div><div class="w13-dora-sub">Server อนุมัติครบ 4 ค่า</div></div>',
      '    </div>',

      '    <div class="w13-stage-arena">',
      '      <div class="w13-node-box" data-w13-client-node>',
      '        <div style="font-weight:700;" data-w13-cname>ยังไม่มีเครื่องใหม่</div>',
      '        <div class="w13-node-ip" data-w13-cip>IP: 0.0.0.0</div>',
      '        <div style="font-size:0.82rem;color:var(--ink-muted);margin-top:6px;" data-w13-cmeta>กดปุ่ม เพิ่มเครื่องใหม่ต่อ LAN เพื่อเริ่มจำลอง DORA</div>',
      '      </div>',
      '      <div class="w13-wire-lane">',
      '        <div class="w13-wire-track"><div class="w13-pkt-fly pos-mid" data-w13-pkt style="background:var(--surface);border:1px solid var(--border);color:var(--ink);">พร้อมเริ่มจำลอง DORA</div></div>',
      '        <div class="w13-wire-msg" data-w13-wire-msg>คลิกปุ่ม เพิ่มเครื่องใหม่ต่อ LAN เพื่อดูซองข้อมูลวิ่งทีละขั้น</div>',
      '        <div class="w13-wire-detail" data-w13-wire-detail>UDP Port 68 (Client) &lt;-&gt; UDP Port 67 (Server)</div>',
      '      </div>',
      '      <div class="w13-node-box server" data-w13-server-node>',
      '        <div style="font-weight:700;">DHCP Server</div>',
      '        <div class="w13-node-ip" data-w13-sip>192.168.1.1</div>',
      '        <div style="font-size:0.82rem;color:var(--ink-muted);margin-top:6px;" data-w13-smeta></div>',
      '      </div>',
      '    </div>',

      '    <div class="w13-card">',
      '      <div class="w13-between" style="margin-bottom:10px;">',
      '        <strong style="font-size:1rem;">ตารางการเช่า IP สด (Active DHCP Lease Table)</strong>',
      '        <span style="font-size:0.82rem;color:var(--ink-muted);">กด Release เพื่อจำลองคำสั่ง ipconfig /release</span>',
      '      </div>',
      '      <div class="w13-tbl-wrap">',
      '        <table class="w13-tbl">',
      '          <thead><tr><th>ชื่อเครื่อง</th><th>MAC Address</th><th>IP ที่ได้รับ</th><th>Gateway / DNS</th><th>อายุเช่า (Lease)</th><th>สถานะ</th><th>จัดการ</th></tr></thead>',
      '          <tbody data-testid="w13-lease-body"></tbody>',
      '        </table>',
      '      </div>',
      '    </div>',
      '  </section>',

      '  <section class="w13-panel" role="tabpanel" data-w13-panel="dns">',
      '    <div class="w13-dns-grid">',
      '      <div>',
      '        <div class="w13-card">',
      '          <div style="font-size:1.05rem;font-weight:700;margin-bottom:10px;">ทดสอบแปลชื่อโดเมนสด (Live nslookup)</div>',
      '          <div class="w13-row" style="margin-bottom:10px;">',
      '            <input type="text" class="w13-input" data-testid="w13-dns-query" aria-label="ชื่อโดเมนที่ต้องการค้นหา" value="google.com" placeholder="พิมพ์ชื่อโดเมน เช่น lannapoly.ac.th" style="flex:1;min-width:160px;">',
      '            <select class="w13-select" data-w13-dns-type aria-label="ชนิด DNS Record" style="width:96px;"><option value="ALL">ALL</option><option value="A">A</option><option value="AAAA">AAAA</option><option value="CNAME">CNAME</option><option value="MX">MX</option></select>',
      '            <button type="button" class="w13-btn primary" data-testid="w13-run-nslookup">' + icon('search') + '<span>รัน nslookup</span></button>',
      '          </div>',
      '          <div class="w13-row">',
      '            <span style="font-size:0.84rem;color:var(--ink-muted);">ทดสอบไว:</span>',
      '            <button type="button" class="w13-btn sm" data-w13-quickdns="google.com">google.com</button>',
      '            <button type="button" class="w13-btn sm" data-w13-quickdns="lannapoly.ac.th">lannapoly.ac.th</button>',
      '            <button type="button" class="w13-btn sm" data-w13-quickdns="www.lannapoly.ac.th">www.lannapoly.ac.th</button>',
      '            <button type="button" class="w13-btn sm" data-w13-quickdns="youtube.com">youtube.com</button>',
      '            <button type="button" class="w13-btn sm" data-w13-quickdns="notfound.test">NXDOMAIN</button>',
      '          </div>',
      '        </div>',
      '        <div class="w13-dns-hops">',
      '          <div class="w13-hop-box" data-w13-hop="1"><div style="font-weight:700;color:var(--accent-ink);">1. Client PC</div><div style="font-size:0.82rem;color:var(--ink-muted);" data-w13-hoptxt="1"></div></div>',
      '          <div class="w13-hop-arrow" data-w13-arr="1">--&gt;</div>',
      '          <div class="w13-hop-box" data-w13-hop="2"><div style="font-weight:700;color:var(--amber-ink);">2. DNS Server</div><div style="font-size:0.82rem;color:var(--ink-muted);" data-w13-hoptxt="2"></div></div>',
      '          <div class="w13-hop-arrow" data-w13-arr="2">--&gt;</div>',
      '          <div class="w13-hop-box" data-w13-hop="3"><div style="font-weight:700;color:var(--success-ink);">3. ปลายทาง IP</div><div style="font-size:0.82rem;color:var(--ink-muted);" data-w13-hoptxt="3"></div></div>',
      '        </div>',
      '        <div class="w13-term">',
      '          <div class="w13-term-bar">Command Prompt — nslookup (Live Simulation)</div>',
      '          <div class="w13-term-body" data-testid="w13-dns-out"></div>',
      '        </div>',
      '      </div>',

      '      <div class="w13-card">',
      '        <div style="font-size:1.05rem;font-weight:700;margin-bottom:8px;">เพิ่ม / แก้ไข DNS Record สด</div>',
      '        <p style="font-size:0.86rem;color:var(--ink-muted);margin:0 0 10px;">ลองสร้างโดเมนชื่อห้องเรียนหรือเครื่องในแล็บ แล้วกด nslookup ทดสอบได้ทันที</p>',
      '        <div class="w13-row" style="margin-bottom:8px;">',
      '          <input type="text" class="w13-input" data-w13-newhost placeholder="เช่น lab302.local" style="flex:1;min-width:130px;">',
      '          <select class="w13-select" data-w13-newtype style="width:92px;"><option value="A">A</option><option value="CNAME">CNAME</option><option value="AAAA">AAAA</option><option value="MX">MX</option></select>',
      '          <input type="text" class="w13-input" data-w13-newval placeholder="เช่น 192.168.1.25" style="flex:1;min-width:130px;">',
      '          <button type="button" class="w13-btn amber sm" data-w13-act="add-dns">เพิ่ม Record</button>',
      '        </div>',
      '        <div class="w13-inline-err" data-w13-dns-err></div>',
      '        <div class="w13-tbl-wrap" style="max-height:360px;overflow-y:auto;margin-top:10px;">',
      '          <table class="w13-tbl">',
      '            <thead><tr><th>Domain Name</th><th>Type</th><th>Value (IP / Alias)</th><th></th></tr></thead>',
      '            <tbody data-w13-dns-tbody></tbody>',
      '          </table>',
      '        </div>',
      '      </div>',
      '    </div>',
      '  </section>',

      '  <section class="w13-panel" role="tabpanel" data-w13-panel="pick">',
      '    <div class="w13-picker-wrap">',
      '      <div class="w13-panel-box">',
      '        <div>',
      '          <div style="font-size:1.2rem;font-weight:700;color:var(--amber-ink);">สุ่มเลขที่ผู้โชคดีตอบคำถาม</div>',
      '          <div style="margin-top:10px;color:var(--ink-muted);">จำนวนนักเรียนในห้อง: <input type="number" class="w13-input" data-w13-maxstu value="35" min="1" max="60" style="width:80px;text-align:center;"> คน</div>',
      '        </div>',
      '        <div class="w13-wheel-num" data-testid="w13-picked-num">?</div>',
      '        <div>',
      '          <div class="w13-row" style="justify-content:center;">',
      '            <button type="button" class="w13-btn amber" data-w13-act="spin-student">สุ่มเลขที่เลย</button>',
      '            <button type="button" class="w13-btn" data-w13-act="reset-called">ล้างประวัติ</button>',
      '          </div>',
      '          <div data-w13-called-list style="margin-top:10px;font-size:0.88rem;color:var(--ink-muted);">ยังไม่ได้สุ่ม</div>',
      '        </div>',
      '      </div>',
      '      <div class="w13-panel-box">',
      '        <div style="font-size:1.2rem;font-weight:700;color:var(--primary);">จับเวลาคิดคำตอบ</div>',
      '        <div class="w13-timer-num" data-testid="w13-timer-out">15</div>',
      '        <div class="w13-row" style="justify-content:center;">',
      '          <button type="button" class="w13-btn accent" data-w13-timer="15">เริ่ม 15 วิ</button>',
      '          <button type="button" class="w13-btn primary" data-w13-timer="30">เริ่ม 30 วิ</button>',
      '          <button type="button" class="w13-btn" data-w13-act="stop-timer">หยุด</button>',
      '        </div>',
      '      </div>',
      '    </div>',
      '  </section>',
      '</div>'
    ].join('\n');

    var netPrefixEl = container.querySelector('#w13NetPrefix');
    var poolStartEl = container.querySelector('#w13PoolStart');
    var poolEndEl = container.querySelector('#w13PoolEnd');
    var leaseHrsEl = container.querySelector('#w13LeaseHrs');
    var gwIpEl = container.querySelector('#w13GwIp');
    var dnsIpEl = container.querySelector('#w13DnsIp');
    var btnNextEl = container.querySelector('[data-testid="w13-next-dora"]');
    var btnAutoEl = container.querySelector('[data-testid="w13-auto-dora"]');
    var btnPowerEl = container.querySelector('[data-w13-act="toggle-power"]');
    var poolBadgeEl = container.querySelector('[data-w13-pool-badge]');
    var serverNodeEl = container.querySelector('[data-w13-server-node]');
    var sIpEl = container.querySelector('[data-w13-sip]');
    var sMetaEl = container.querySelector('[data-w13-smeta]');
    var cNameEl = container.querySelector('[data-w13-cname]');
    var cIpEl = container.querySelector('[data-w13-cip]');
    var cMetaEl = container.querySelector('[data-w13-cmeta]');
    var pktEl = container.querySelector('[data-w13-pkt]');
    var wireMsgEl = container.querySelector('[data-w13-wire-msg]');
    var wireDetailEl = container.querySelector('[data-w13-wire-detail]');
    var leaseBodyEl = container.querySelector('[data-testid="w13-lease-body"]');

    var dnsQueryEl = container.querySelector('[data-testid="w13-dns-query"]');
    var dnsTypeEl = container.querySelector('[data-w13-dns-type]');
    var dnsOutEl = container.querySelector('[data-testid="w13-dns-out"]');
    var newHostEl = container.querySelector('[data-w13-newhost]');
    var newTypeEl = container.querySelector('[data-w13-newtype]');
    var newValEl = container.querySelector('[data-w13-newval]');
    var dnsErrEl = container.querySelector('[data-w13-dns-err]');
    var dnsTbodyEl = container.querySelector('[data-w13-dns-tbody]');

    var maxStuEl = container.querySelector('[data-w13-maxstu]');
    var pickedNumEl = container.querySelector('[data-testid="w13-picked-num"]');
    var calledListEl = container.querySelector('[data-w13-called-list]');
    var timerOutEl = container.querySelector('[data-testid="w13-timer-out"]');

    function getCfg() {
      var prefix = (netPrefixEl.value || '192.168.1').trim();
      var s = Math.max(2, Math.min(253, parseInt(poolStartEl.value, 10) || 100));
      var e = Math.max(s, Math.min(254, parseInt(poolEndEl.value, 10) || 150));
      var hrs = Math.max(1, parseInt(leaseHrsEl.value, 10) || 8);
      var gw = (gwIpEl.value || (prefix + '.1')).trim();
      var dns = (dnsIpEl.value || '8.8.8.8').trim();
      return { prefix: prefix, s: s, e: e, hrs: hrs, gw: gw, dns: dns };
    }

    function updatePoolBadge() {
      var c = getCfg();
      var total = Math.max(1, c.e - c.s + 1);
      var used = state.leases.filter(function (l) {
        return l.status === 'Active' && l.ip.indexOf(c.prefix + '.') === 0;
      }).length;
      var free = Math.max(0, total - used);
      poolBadgeEl.textContent = 'Pool ว่าง: ' + free + ' / ' + total + ' IP';
      poolBadgeEl.className = 'w13-badge ' + (free > 0 ? 'ok' : 'warn');
    }

    function syncDhcpConfig() {
      var c = getCfg();
      sIpEl.textContent = c.gw;
      sMetaEl.innerHTML = 'Pool: .' + c.s + ' – .' + c.e + '<br>Lease: ' + c.hrs + ' ชม. • DNS: ' + escapeHtml(c.dns);
      updatePoolBadge();
    }

    function randMac() {
      function hex() { return Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase(); }
      return '00:1A:2B:' + hex() + ':' + hex() + ':' + hex();
    }

    function findNextFreeIp() {
      var c = getCfg();
      var used = new Set(state.leases.filter(function (l) { return l.status === 'Active'; }).map(function (l) { return l.ip; }));
      for (var i = c.s; i <= c.e; i++) {
        var cand = c.prefix + '.' + i;
        if (!used.has(cand)) return cand;
      }
      return null;
    }

    function resetDoraPills() {
      ['D', 'O', 'R', 'A'].forEach(function (k) {
        var el = container.querySelector('[data-w13-pill="' + k + '"]');
        if (el) el.classList.remove('active', 'done');
      });
    }

    function renderLeases() {
      if (!state.leases.length) {
        leaseBodyEl.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--ink-muted);padding:18px;">ยังไม่มีเครื่องที่เช่า IP — กดปุ่ม เพิ่มเครื่องใหม่ต่อ LAN ด้านบน</td></tr>';
        updatePoolBadge();
        return;
      }
      leaseBodyEl.innerHTML = state.leases.map(function (l, idx) {
        return '<tr data-testid="w13-lease-row">' +
          '<td><strong>' + escapeHtml(l.name) + '</strong></td>' +
          '<td style="font-family:var(--font-mono);color:var(--ink-muted);">' + escapeHtml(l.mac) + '</td>' +
          '<td style="font-family:var(--font-mono);font-weight:700;color:var(--primary-ink);">' + escapeHtml(l.ip) + '</td>' +
          '<td style="font-family:var(--font-mono);font-size:0.84rem;">' + escapeHtml(l.gwDns) + '</td>' +
          '<td>' + escapeHtml(l.lease) + '</td>' +
          '<td><span class="w13-badge ' + (l.status === 'Active' ? 'ok' : 'warn') + '">' + (l.status === 'Active' ? 'Active' : 'APIPA') + '</span></td>' +
          '<td><button type="button" class="w13-btn sm" data-w13-release="' + idx + '">Release คืน IP</button></td>' +
        '</tr>';
      }).join('');
      updatePoolBadge();
    }

    function finishSession() {
      if (state.autoTimer) { window.clearInterval(state.autoTimer); state.autoTimer = null; }
      btnNextEl.disabled = true;
      btnAutoEl.disabled = true;
      updatePoolBadge();
    }

    function spawnNewClient() {
      if (state.autoTimer) { window.clearInterval(state.autoTimer); state.autoTimer = null; }
      state.clientCounter++;
      var types = ['PC-Lab', 'Laptop-Student', 'Phone-WiFi', 'Tablet-IT'];
      var name = types[(state.clientCounter - 1) % types.length] + '-' + String(state.clientCounter).padStart(2, '0');
      var mac = randMac();
      state.activeSession = { name: name, mac: mac, offeredIp: null, step: 0, failReason: null };
      resetDoraPills();
      cNameEl.textContent = name;
      cIpEl.textContent = 'IP: 0.0.0.0 (ยังไม่มี IP)';
      cMetaEl.innerHTML = 'MAC: ' + escapeHtml(mac) + '<br>สถานะ: เพิ่งเชื่อมต่อเครือข่าย LAN';
      pktEl.className = 'w13-pkt-fly pos-left';
      pktEl.style.background = 'var(--surface)';
      pktEl.style.color = 'var(--ink)';
      pktEl.textContent = 'พร้อมส่ง DISCOVER';
      wireMsgEl.textContent = name + ' เชื่อมต่อ LAN แล้ว — กด "ก้าวถัดไป" เพื่อเริ่มขั้นที่ 1 (D)';
      wireDetailEl.textContent = 'Src: 0.0.0.0:68  -->  Dst: 255.255.255.255:67';
      btnNextEl.disabled = false;
      btnAutoEl.disabled = false;
    }

    function nextDoraStep() {
      if (!state.activeSession) return;
      var c = getCfg();
      state.activeSession.step++;
      var step = state.activeSession.step;

      var pillD = container.querySelector('[data-w13-pill="D"]');
      var pillO = container.querySelector('[data-w13-pill="O"]');
      var pillR = container.querySelector('[data-w13-pill="R"]');
      var pillA = container.querySelector('[data-w13-pill="A"]');

      if (step === 1) {
        resetDoraPills();
        pillD.classList.add('active');
        pktEl.className = 'w13-pkt-fly pos-right';
        pktEl.style.background = 'var(--amber)';
        pktEl.style.color = '#fff';
        pktEl.textContent = '1. DHCP DISCOVER (Broadcast)';
        wireMsgEl.textContent = state.activeSession.name + ': "มี DHCP Server อยู่ไหม? ขอ IP หน่อย"';
        wireDetailEl.textContent = 'Broadcast 255.255.255.255 (UDP 67) • MAC: ' + state.activeSession.mac;
      } else if (step === 2) {
        pillD.classList.remove('active');
        pillD.classList.add('done');
        var freeIp = state.dhcpOnline ? findNextFreeIp() : null;
        if (!state.dhcpOnline || !freeIp) {
          var apipa = '169.254.' + (Math.floor(Math.random() * 200) + 10) + '.' + (Math.floor(Math.random() * 240) + 5);
          state.activeSession.failReason = !state.dhcpOnline ? 'DHCP Server ปิด/ล่ม!' : 'IP Pool เต็มหมดแล้ว!';
          pktEl.className = 'w13-pkt-fly pos-mid';
          pktEl.style.background = 'var(--danger)';
          pktEl.style.color = '#fff';
          pktEl.textContent = 'ไม่มี Offer (' + state.activeSession.failReason + ')';
          cIpEl.textContent = 'IP: ' + apipa + ' (APIPA)';
          cMetaEl.innerHTML = 'MAC: ' + escapeHtml(state.activeSession.mac) + '<br><span style="color:var(--danger-ink);">ขอ IP ไม่สำเร็จ ได้เลข APIPA 169.254.x.x</span>';
          wireMsgEl.textContent = state.activeSession.failReason + ' — จ่ายเลข APIPA (' + apipa + ') ให้ตัวเอง (ออกเน็ตไม่ได้)';
          wireDetailEl.textContent = 'ทางแก้: เปิด DHCP Server หรือขยาย IP Pool แล้วรัน ipconfig /renew';
          state.leases.unshift({
            name: state.activeSession.name, mac: state.activeSession.mac, ip: apipa,
            gwDns: 'ไม่มี Gateway / DNS', lease: 'APIPA (No Lease)', status: 'APIPA'
          });
          renderLeases();
          finishSession();
          return;
        }
        state.activeSession.offeredIp = freeIp;
        pillO.classList.add('active');
        pktEl.className = 'w13-pkt-fly pos-left';
        pktEl.style.background = 'var(--primary)';
        pktEl.style.color = 'var(--on-primary)';
        pktEl.textContent = '2. DHCP OFFER (' + freeIp + ')';
        wireMsgEl.textContent = 'DHCP Server: "เสนอ IP ' + freeIp + ' (เช่า ' + c.hrs + ' ชม.) รับไหม?"';
        wireDetailEl.textContent = 'Offer IP: ' + freeIp + ' • Mask: 255.255.255.0 • GW: ' + c.gw;
      } else if (step === 3) {
        pillO.classList.remove('active');
        pillO.classList.add('done');
        pillR.classList.add('active');
        pktEl.className = 'w13-pkt-fly pos-right';
        pktEl.style.background = 'var(--accent)';
        pktEl.style.color = '#fff';
        pktEl.textContent = '3. DHCP REQUEST (' + state.activeSession.offeredIp + ')';
        wireMsgEl.textContent = state.activeSession.name + ': "ตกลง ขอจองและใช้งาน ' + state.activeSession.offeredIp + '"';
        wireDetailEl.textContent = 'Requesting IP: ' + state.activeSession.offeredIp + ' from Server ' + c.gw;
      } else if (step === 4) {
        pillR.classList.remove('active');
        pillR.classList.add('done');
        pillA.classList.add('active', 'done');
        pktEl.className = 'w13-pkt-fly pos-left';
        pktEl.style.background = 'var(--success)';
        pktEl.style.color = '#fff';
        pktEl.textContent = '4. DHCP ACK (' + state.activeSession.offeredIp + ')';
        cIpEl.textContent = 'IP: ' + state.activeSession.offeredIp + ' (Active)';
        cMetaEl.innerHTML = 'Mask: 255.255.255.0 | GW: ' + escapeHtml(c.gw) + '<br>DNS: ' + escapeHtml(c.dns) + ' | Lease: ' + c.hrs + ' ชม.';
        wireMsgEl.textContent = 'สำเร็จครบวงจร D-O-R-A — ' + state.activeSession.name + ' ได้รับ IP ' + state.activeSession.offeredIp;
        wireDetailEl.textContent = 'บันทึกเข้า Lease Table เรียบร้อย (ต่ออายุ T1 ที่ ' + (c.hrs / 2).toFixed(1) + ' ชม.)';
        state.leases.unshift({
          name: state.activeSession.name, mac: state.activeSession.mac, ip: state.activeSession.offeredIp,
          gwDns: c.gw + ' / ' + c.dns, lease: c.hrs + ' ชม. (T1: ' + (c.hrs / 2).toFixed(1) + ' ชม.)', status: 'Active'
        });
        renderLeases();
        finishSession();
      }
    }

    function autoRunDora() {
      if (!state.activeSession) return;
      btnAutoEl.disabled = true;
      nextDoraStep();
      state.autoTimer = window.setInterval(function () {
        if (!state.activeSession || state.activeSession.step >= 4 || state.activeSession.failReason) {
          window.clearInterval(state.autoTimer);
          state.autoTimer = null;
          return;
        }
        nextDoraStep();
      }, 650);
    }

    function renderDnsTable() {
      dnsTbodyEl.innerHTML = state.dnsRecords.map(function (r, idx) {
        return '<tr>' +
          '<td><button type="button" class="w13-btn sm" style="font-family:var(--font-mono);color:var(--primary-ink);" data-w13-quickdns="' + escapeHtml(r.host) + '">' + escapeHtml(r.host) + '</button></td>' +
          '<td><span class="w13-badge rec">' + escapeHtml(r.type) + '</span></td>' +
          '<td style="font-family:var(--font-mono);word-break:break-word;">' + escapeHtml(r.val) + '</td>' +
          '<td><button type="button" class="w13-btn sm" data-w13-delrec="' + idx + '">ลบ</button></td>' +
        '</tr>';
      }).join('');
    }

    function runNslookup() {
      var q = (dnsQueryEl.value || '').trim().toLowerCase();
      var tf = dnsTypeEl.value;
      if (!q) return;

      [1, 2, 3].forEach(function (n) {
        container.querySelector('[data-w13-hop="' + n + '"]').classList.remove('lit');
      });
      [1, 2].forEach(function (n) {
        container.querySelector('[data-w13-arr="' + n + '"]').classList.remove('lit');
      });

      container.querySelector('[data-w13-hop="1"]').classList.add('lit');
      container.querySelector('[data-w13-hoptxt="1"]').textContent = 'ถามหา: ' + q;
      container.querySelector('[data-w13-hoptxt="2"]').textContent = 'ค้นหาในตาราง DNS...';

      var matches = state.dnsRecords.filter(function (r) {
        return r.host === q && (tf === 'ALL' || r.type === tf);
      });
      var cnameChain = [];
      var cnameRec = state.dnsRecords.find(function (r) { return r.host === q && r.type === 'CNAME'; });
      if (cnameRec && (tf === 'ALL' || tf === 'A')) {
        cnameChain = state.dnsRecords.filter(function (r) {
          return r.host === cnameRec.val.toLowerCase() && r.type === 'A';
        });
      }

      var dnsSrv = (dnsIpEl.value || '8.8.8.8').trim();
      var lines = [];
      lines.push('C:\\Users\\Student> nslookup ' + (tf !== 'ALL' ? ('-type=' + tf + ' ') : '') + q);
      lines.push('Server:   dns-resolver.local');
      lines.push('Address:  ' + dnsSrv);
      lines.push('');

      if (matches.length === 0) {
        container.querySelector('[data-w13-hop="2"]').classList.add('lit');
        container.querySelector('[data-w13-arr="1"]').classList.add('lit');
        container.querySelector('[data-w13-hoptxt="3"]').textContent = 'ไม่พบโดเมน (NXDOMAIN)';
        lines.push("*** dns-resolver.local can't find " + q + ': Non-existent domain (NXDOMAIN)');
        lines.push('');
        lines.push('[คำแนะนำ] ลองเพิ่มโดเมน "' + q + '" ที่ตารางด้านขวา แล้วกดรัน nslookup ใหม่');
      } else {
        container.querySelector('[data-w13-arr="1"]').classList.add('lit');
        container.querySelector('[data-w13-hop="2"]').classList.add('lit');
        container.querySelector('[data-w13-arr="2"]').classList.add('lit');
        container.querySelector('[data-w13-hop="3"]').classList.add('lit');
        lines.push('Non-authoritative answer:');
        matches.forEach(function (m) {
          lines.push('  [' + m.type.padEnd(5) + ']  ' + m.host + '  -->  ' + m.val);
        });
        cnameChain.forEach(function (c) {
          lines.push('  [A    ]  ' + c.host + ' (ปลายทาง CNAME)  -->  ' + c.val);
        });
        var firstIp = cnameChain.length ? cnameChain[0].val : matches[0].val;
        container.querySelector('[data-w13-hoptxt="3"]').textContent = firstIp;
        lines.push('');
        lines.push('Resolved in 12 ms — Browser พร้อมเชื่อมต่อปลายทางแล้ว');
      }
      dnsOutEl.textContent = lines.join('\n');
    }

    function spinStudent() {
      if (state.spinIv) { window.clearInterval(state.spinIv); state.spinIv = null; }
      var max = Math.max(1, Math.min(60, parseInt(maxStuEl.value, 10) || 35));
      var avail = [];
      for (var i = 1; i <= max; i++) {
        if (state.called.indexOf(i) === -1) avail.push(i);
      }
      if (!avail.length) {
        state.called = [];
        for (var k = 1; k <= max; k++) avail.push(k);
      }
      var ticks = 0;
      state.spinIv = window.setInterval(function () {
        pickedNumEl.textContent = String(Math.floor(Math.random() * max) + 1);
        ticks++;
        if (ticks > 12) {
          window.clearInterval(state.spinIv);
          state.spinIv = null;
          var pick = avail[Math.floor(Math.random() * avail.length)];
          state.called.push(pick);
          pickedNumEl.textContent = 'เลขที่ ' + pick;
          calledListEl.textContent = 'สุ่มไปแล้ว: ' + state.called.join(', ');
        }
      }, 45);
    }

    function startTimer(sec) {
      if (state.timerIv) { window.clearInterval(state.timerIv); state.timerIv = null; }
      var cur = sec;
      timerOutEl.classList.remove('danger');
      timerOutEl.textContent = String(cur);
      state.timerIv = window.setInterval(function () {
        cur--;
        timerOutEl.textContent = String(cur);
        if (cur <= 5) timerOutEl.classList.add('danger');
        if (cur <= 0) {
          window.clearInterval(state.timerIv);
          state.timerIv = null;
          timerOutEl.textContent = 'หมดเวลา!';
        }
      }, 1000);
    }

    function onClick(e) {
      var tabBtn = e.target.closest('[data-w13-tab]');
      if (tabBtn) {
        var target = tabBtn.getAttribute('data-w13-tab');
        container.querySelectorAll('[data-w13-tab]').forEach(function (b) {
          var active = b.getAttribute('data-w13-tab') === target;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        container.querySelectorAll('[data-w13-panel]').forEach(function (p) {
          p.classList.toggle('active', p.getAttribute('data-w13-panel') === target);
        });
        return;
      }

      var presetBtn = e.target.closest('[data-w13-dhcppreset]');
      if (presetBtn) {
        var p = presetBtn.getAttribute('data-w13-dhcppreset');
        var map = {
          lab: ['192.168.1', 100, 150, 8, '192.168.1.1', '8.8.8.8'],
          office: ['192.168.10', 50, 80, 24, '192.168.10.1', '1.1.1.1'],
          small: ['10.0.1', 10, 12, 1, '10.0.1.1', '8.8.8.8']
        };
        var cfg = map[p];
        if (cfg) {
          netPrefixEl.value = cfg[0];
          poolStartEl.value = cfg[1];
          poolEndEl.value = cfg[2];
          leaseHrsEl.value = cfg[3];
          gwIpEl.value = cfg[4];
          dnsIpEl.value = cfg[5];
          state.leases = [];
          state.activeSession = null;
          resetDoraPills();
          renderLeases();
          syncDhcpConfig();
        }
        return;
      }

      if (e.target.closest('[data-testid="w13-spawn-client"]')) {
        spawnNewClient();
        return;
      }
      if (e.target.closest('[data-testid="w13-next-dora"]')) {
        nextDoraStep();
        return;
      }
      if (e.target.closest('[data-testid="w13-auto-dora"]')) {
        autoRunDora();
        return;
      }

      var relBtn = e.target.closest('[data-w13-release]');
      if (relBtn) {
        state.leases.splice(parseInt(relBtn.getAttribute('data-w13-release'), 10), 1);
        renderLeases();
        return;
      }

      if (e.target.closest('[data-testid="w13-run-nslookup"]')) {
        runNslookup();
        return;
      }

      var qDnsBtn = e.target.closest('[data-w13-quickdns]');
      if (qDnsBtn) {
        dnsQueryEl.value = qDnsBtn.getAttribute('data-w13-quickdns');
        runNslookup();
        return;
      }

      var delRecBtn = e.target.closest('[data-w13-delrec]');
      if (delRecBtn) {
        state.dnsRecords.splice(parseInt(delRecBtn.getAttribute('data-w13-delrec'), 10), 1);
        renderDnsTable();
        return;
      }

      var timerBtn = e.target.closest('[data-w13-timer]');
      if (timerBtn) {
        startTimer(parseInt(timerBtn.getAttribute('data-w13-timer'), 10));
        return;
      }

      var actBtn = e.target.closest('[data-w13-act]');
      if (actBtn) {
        var act = actBtn.getAttribute('data-w13-act');
        if (act === 'toggle-power') {
          state.dhcpOnline = !state.dhcpOnline;
          btnPowerEl.textContent = state.dhcpOnline ? 'สถานะ Server: เปิดทำงาน' : 'สถานะ Server: ปิด/ล่ม (ทดสอบ APIPA)';
          serverNodeEl.classList.toggle('offline', !state.dhcpOnline);
        } else if (act === 'clear-leases') {
          if (state.autoTimer) { window.clearInterval(state.autoTimer); state.autoTimer = null; }
          state.leases = [];
          state.activeSession = null;
          resetDoraPills();
          renderLeases();
        } else if (act === 'add-dns') {
          var host = (newHostEl.value || '').trim().toLowerCase();
          var type = newTypeEl.value;
          var val = (newValEl.value || '').trim();
          if (!host || !val) {
            dnsErrEl.style.display = 'block';
            dnsErrEl.textContent = 'กรุณากรอกชื่อ Domain และค่า IP / Alias ให้ครบก่อนเพิ่ม Record';
            return;
          }
          dnsErrEl.style.display = 'none';
          state.dnsRecords.unshift({ host: host, type: type, val: val });
          newHostEl.value = '';
          newValEl.value = '';
          renderDnsTable();
          dnsQueryEl.value = host;
          runNslookup();
        } else if (act === 'spin-student') {
          spinStudent();
        } else if (act === 'reset-called') {
          state.called = [];
          pickedNumEl.textContent = '?';
          calledListEl.textContent = 'ยังไม่ได้สุ่ม';
        } else if (act === 'stop-timer') {
          if (state.timerIv) { window.clearInterval(state.timerIv); state.timerIv = null; }
        }
      }
    }

    function onChange(e) {
      if (e.target.matches('#w13NetPrefix, #w13PoolStart, #w13PoolEnd, #w13LeaseHrs, #w13GwIp, #w13DnsIp')) {
        syncDhcpConfig();
      }
    }

    function onKeyDown(e) {
      if (e.target === dnsQueryEl && e.key === 'Enter') {
        e.preventDefault();
        runNslookup();
      }
    }

    container.addEventListener('click', onClick);
    container.addEventListener('change', onChange);
    container.addEventListener('keydown', onKeyDown);

    syncDhcpConfig();
    renderLeases();
    renderDnsTable();
    runNslookup();

    function unmount() {
      clearAllTimers();
      container.removeEventListener('click', onClick);
      container.removeEventListener('change', onChange);
      container.removeEventListener('keydown', onKeyDown);
    }

    if (ctx && ctx.signal) {
      ctx.signal.addEventListener('abort', unmount, { once: true });
    }
    return unmount;
  }

  window.NetLab.labs.w13 = { mount: mount };
})();
