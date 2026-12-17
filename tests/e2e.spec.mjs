import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const DEMO_UNITS = ['w01', 'w02', 'w03', 'w04', 'w05', 'w06', 'w07', 'w08', 'w09', 'w10', 'w11', 'w12', 'w13', 'w14', 'w15', 'w16', 'w17'];
const PILLAR_MODES = ['slides', 'study', 'lab'];
const STANDALONE_LABS = [
  { file: 'labs/w08-binary-subnet.html', unitId: 'w08' },
  { file: 'labs/w09-ipv6-cli-lab.html', unitId: 'w09' },
  { file: 'labs/w13-dhcp-dns.html', unitId: 'w13' },
  { file: 'labs/w15-firewall-phishing.html', unitId: 'w15' },
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

let server;
let baseUrl;

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const srv = http.createServer(async (req, res) => {
      try {
        const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
        let relPath = decodeURIComponent(reqUrl.pathname);
        if (relPath === '/' || relPath === '') {
          relPath = '/index.html';
        }
        const safeRel = relPath.replace(/^\/+/, '');
        const fullPath = path.resolve(ROOT_DIR, safeRel);
        if (!fullPath.startsWith(ROOT_DIR)) {
          res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Forbidden');
          return;
        }

        let stat;
        try {
          stat = await fs.stat(fullPath);
        } catch {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Not Found');
          return;
        }

        const targetFile = stat.isDirectory()
          ? path.join(fullPath, 'index.html')
          : fullPath;
        const data = await fs.readFile(targetFile);
        const ext = path.extname(targetFile).toLowerCase();
        res.writeHead(200, {
          'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
          'Cache-Control': 'no-store',
        });
        res.end(data);
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`Server error: ${err.message}`);
      }
    });

    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      resolve({ srv, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function attachGuards(page) {
  const errors = {
    consoleErrors: [],
    pageErrors: [],
    failedLocalResponses: [],
    failedLocalRequests: [],
    dialogs: [],
  };

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.consoleErrors.push(msg.text());
    }
  });
  page.on('pageerror', (err) => {
    errors.pageErrors.push(err.message || String(err));
  });
  page.on('response', (res) => {
    const url = res.url();
    if (url.startsWith(baseUrl) && res.status() >= 400) {
      errors.failedLocalResponses.push(`${res.status()} ${url}`);
    }
  });
  page.on('requestfailed', (req) => {
    const url = req.url();
    if (url.startsWith(baseUrl)) {
      errors.failedLocalRequests.push(`${req.failure()?.errorText || 'failed'} ${url}`);
    }
  });
  page.on('dialog', async (dialog) => {
    errors.dialogs.push(`${dialog.type()}: ${dialog.message()}`);
    await dialog.dismiss();
  });

  return errors;
}

function assertCleanGuards(errors, contextLabel = '') {
  expect(errors.consoleErrors, `${contextLabel} console.error`).toEqual([]);
  expect(errors.pageErrors, `${contextLabel} pageerror`).toEqual([]);
  expect(errors.failedLocalResponses, `${contextLabel} local >=400`).toEqual([]);
  expect(errors.failedLocalRequests, `${contextLabel} failed local requests`).toEqual([]);
  expect(errors.dialogs, `${contextLabel} unexpected window.alert/confirm`).toEqual([]);
}

async function assertNoHorizontalOverflow(page, label) {
  const metrics = await page.evaluate(() => {
    const innerWidth = window.innerWidth;
    const docScrollWidth = document.documentElement.scrollWidth;
    const bodyScrollWidth = document.body ? document.body.scrollWidth : 0;

    const selectors = [
      '.card',
      '.study-content',
      '.study-section',
      '.worksheet-quiz',
      '.badge',
      '.lab-panel',
    ];
    const offendingBoxes = [];
    document.querySelectorAll(selectors.join(', ')).forEach((el) => {
      if (el.closest('[hidden]')) return;
      const cs = window.getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      if (rect.right > innerWidth + 1 || rect.left < -1) {
        offendingBoxes.push({
          tag: el.tagName.toLowerCase(),
          className: el.className,
          left: Math.round(rect.left * 10) / 10,
          right: Math.round(rect.right * 10) / 10,
          innerWidth,
          text: (el.textContent || '').trim().slice(0, 40),
        });
      }
    });

    return { docScrollWidth, bodyScrollWidth, innerWidth, offendingBoxes };
  });

  expect(
    metrics.docScrollWidth,
    `${label}: documentElement.scrollWidth (${metrics.docScrollWidth}) > innerWidth (${metrics.innerWidth})`
  ).toBeLessThanOrEqual(metrics.innerWidth);
  expect(
    metrics.bodyScrollWidth,
    `${label}: document.body.scrollWidth (${metrics.bodyScrollWidth}) > innerWidth (${metrics.innerWidth})`
  ).toBeLessThanOrEqual(metrics.innerWidth);
  expect(
    metrics.offendingBoxes,
    `${label}: bounding box overflow (> ${metrics.innerWidth + 1}px)`
  ).toEqual([]);
}

async function gotoHash(page, hash) {
  const currentUrl = page.url();
  if (currentUrl.startsWith(`${baseUrl}/index.html`)) {
    await page.evaluate((h) => {
      window.location.hash = h;
    }, hash);
    await page.waitForTimeout(80);
  } else {
    await page.goto(`${baseUrl}/index.html${hash}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(150);
  }
}

test.beforeAll(async () => {
  const started = await startStaticServer();
  server = started.srv;
  baseUrl = started.url;
});

test.afterAll(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

test.describe('21900-1005 E-Learning Demo v2.0 Acceptance Suite', () => {
  test('1. Desktop (1440x900) & Mobile (390x844) layout integrity, zero errors, theme toggle, drawer, and fallback routes', async ({
    page,
  }) => {
    const errors = attachGuards(page);

    // Desktop 1440x900 pass across all routes
    await page.setViewportSize({ width: 1440, height: 900 });
    await gotoHash(page, '#/home');

    // Default theme = light, toggle -> dark, reload persists, toggle -> light
    const htmlEl = page.locator('html');
    await expect(htmlEl).toHaveAttribute('data-theme', 'light');
    const themeToggle = page
      .locator(
        '[data-theme-toggle], [data-testid="theme-toggle"], button[aria-label*="โหมด"], button[aria-label*="ธีม"], button[aria-label*="theme" i], #theme-toggle'
      )
      .first();
    await expect(themeToggle).toBeVisible();
    await themeToggle.click();
    await expect(htmlEl).toHaveAttribute('data-theme', 'dark');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(htmlEl).toHaveAttribute('data-theme', 'dark');
    await page
      .locator(
        '[data-theme-toggle], [data-testid="theme-toggle"], button[aria-label*="โหมด"], button[aria-label*="ธีม"], button[aria-label*="theme" i], #theme-toggle'
      )
      .first()
      .click();
    await expect(htmlEl).toHaveAttribute('data-theme', 'light');

    // Check core SPA views at 1440x900
    await assertNoHorizontalOverflow(page, 'Desktop #/home');

    await gotoHash(page, '#/roadmap');
    await expect(page.getByTestId('roadmap-list')).toBeVisible();
    await assertNoHorizontalOverflow(page, 'Desktop #/roadmap');

    // Verify roadmap renders all 17 weeks
    const roadmapText = await page.getByTestId('roadmap-list').innerText();
    expect(roadmapText).toMatch(/\b1\s+สัปดาห์/);
    expect(roadmapText).toMatch(/\b17\s+สัปดาห์/);

    await gotoHash(page, '#/demo-guide');
    await expect(page.getByTestId('demo-guide-view')).toBeVisible();
    await assertNoHorizontalOverflow(page, 'Desktop #/demo-guide');

    for (const unitId of DEMO_UNITS) {
      for (const mode of PILLAR_MODES) {
        const hash = `#/unit/${unitId}/${mode}`;
        await gotoHash(page, hash);
        await assertNoHorizontalOverflow(page, `Desktop ${hash}`);
      }
    }

    // Planned unit & unknown route fallbacks
    await gotoHash(page, '#/unit/w18/lab');
    await expect(page.getByTestId('planned-unit-fallback')).toBeVisible();
    await expect(
      page.getByTestId('planned-unit-fallback').locator('a[href*="#/roadmap"], a[href*="#/home"]').first()
    ).toBeVisible();
    await assertNoHorizontalOverflow(page, 'Desktop #/unit/w18/lab fallback');

    await gotoHash(page, '#/unknown-route-check');
    await expect(page.getByTestId('planned-unit-fallback')).toBeVisible();

    // Mobile 390x844 pass + hamburger drawer toggle
    await page.setViewportSize({ width: 390, height: 844 });
    await gotoHash(page, '#/home');
    await assertNoHorizontalOverflow(page, 'Mobile #/home');

    const mobileMenuBtn = page
      .locator(
        '[data-testid="mobile-menu-toggle"], header button[aria-controls], header button[aria-expanded], button[aria-label*="เมนู"], button[aria-label*="menu" i]'
      )
      .first();
    await expect(mobileMenuBtn).toBeVisible();
    await mobileMenuBtn.click();
    const expandedAfterOpen = await mobileMenuBtn.getAttribute('aria-expanded');
    expect(expandedAfterOpen).toBe('true');
    // Close drawer cleanly via drawer close button (note: "เปิดเมนู" contains substring "ปิดเมนู", so anchor start ^)
    const drawerCloseBtn = page.locator('#drawer-close-btn, button[aria-label^="ปิดเมนู"]').first();
    if ((await drawerCloseBtn.count()) > 0 && (await drawerCloseBtn.isVisible())) {
      await drawerCloseBtn.click();
    } else {
      await mobileMenuBtn.click();
    }
    const expandedAfterClose = await mobileMenuBtn.getAttribute('aria-expanded');
    expect(expandedAfterClose).toBe('false');

    await gotoHash(page, '#/roadmap');
    await assertNoHorizontalOverflow(page, 'Mobile #/roadmap');

    await gotoHash(page, '#/demo-guide');
    await assertNoHorizontalOverflow(page, 'Mobile #/demo-guide');

    for (const unitId of DEMO_UNITS) {
      for (const mode of PILLAR_MODES) {
        const hash = `#/unit/${unitId}/${mode}`;
        await gotoHash(page, hash);
        await assertNoHorizontalOverflow(page, `Mobile ${hash}`);
      }
    }

    assertCleanGuards(errors, 'Layout & navigation suite');
  });

  test('2. Attribution (ชนกันต์ แสงขัติย์) & non-login scope notice + topbar button', async ({ page }) => {
    const errors = attachGuards(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await gotoHash(page, '#/home');

    // Footer attribution
    const footer = page.locator('footer');
    await expect(footer).toContainText('ชนกันต์ แสงขัติย์');

    // Future plan inline notice visible without login blocker
    const notice = page.getByTestId('future-plan-notice');
    await expect(notice).toBeVisible();

    // Topbar button "ระบบผู้เรียน (แผนเฟส 2)"
    const futureBtn = page.getByRole('button', { name: /ระบบผู้เรียน.*แผนเฟส 2/i });
    await expect(futureBtn).toBeVisible();
    await futureBtn.click();

    // Either a dialog opens (which must close on Escape) or it scrolls to future-plan-notice
    const modal = page.locator('[aria-modal="true"]');
    if ((await modal.count()) > 0 && (await modal.first().isVisible())) {
      await expect(modal.first()).toContainText(/ล็อกอิน|เฟส 2|อนาคต/);
      await page.keyboard.press('Escape');
      await expect(modal.first()).toBeHidden();
    } else {
      await expect(notice).toBeInViewport();
    }

    // Direct lab access works with zero login gate
    await gotoHash(page, '#/unit/w08/lab');
    await expect(page.getByTestId('lab-container')).toBeVisible();

    assertCleanGuards(errors, 'Attribution & non-login suite');
  });

  test('3. Interactive Lab w04: OSI 7-Layer & Media Advisor interaction + feedback', async ({ page }) => {
    const errors = attachGuards(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await gotoHash(page, '#/unit/w04/lab');

    const lab = page.getByTestId('lab-container');
    await expect(lab).toBeVisible();
    const initialText = await lab.innerText();

    // Interact with OSI layer selector/button or builder controls + verify/check
    const clickableLayer = lab
      .locator('button, [role="button"]')
      .filter({ hasText: /Layer|Application|Transport|Network|Data Link|Physical|UTP|Fiber/i })
      .first();
    await expect(clickableLayer).toBeVisible();
    await clickableLayer.click();

    // If there are select inputs in media advisor / OSI builder, interact with first select if present
    const selects = lab.locator('select');
    if ((await selects.count()) > 0) {
      const firstSelect = selects.first();
      const optionValues = await firstSelect.locator('option').evaluateAll((opts) =>
        opts.map((o) => o.value).filter(Boolean)
      );
      if (optionValues.length > 1) {
        await firstSelect.selectOption(optionValues[1]);
      }
    }

    // Trigger check/verify/recommend action
    const verifyBtn = lab
      .locator('button')
      .filter({ hasText: /ตรวจ|วิเคราะห์|แนะนำ|ยืนยัน|Check|Verify/i })
      .first();
    if ((await verifyBtn.count()) > 0) {
      await verifyBtn.click();
    }

    await page.waitForTimeout(150);
    const updatedText = await lab.innerText();
    expect(updatedText).not.toEqual(initialText);

    assertCleanGuards(errors, 'Lab w04');
  });

  test('4. Interactive Lab w08: Binary 128+64 -> 192 / 11000000, /26 -> 4 subnets, Picker + Timer', async ({
    page,
  }) => {
    const errors = attachGuards(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await gotoHash(page, '#/unit/w08/lab');

    const lab = page.getByTestId('lab-container');
    await expect(lab).toBeVisible();

    // Reset bits first if a reset/clear button exists so we start at 0
    const resetBitsBtn = lab.locator('button').filter({ hasText: /รีเซ็ต|ล้าง|Reset|Clear/i }).first();
    if ((await resetBitsBtn.count()) > 0) {
      await resetBitsBtn.click();
    }

    // Toggle 128 and 64 bit switches (Tab 1)
    const bit128 = lab.locator('button[data-weight="128"], .w08-sw-col:has-text("128") button').first();
    const bit64 = lab.locator('button[data-weight="64"], .w08-sw-col:has-text("64") button').first();
    await expect(bit128).toBeVisible();
    await expect(bit64).toBeVisible();

    const is128Active = await bit128.getAttribute('aria-pressed');
    if (is128Active !== 'true') await bit128.click();
    const is64Active = await bit64.getAttribute('aria-pressed');
    if (is64Active !== 'true') await bit64.click();

    await expect(lab).toContainText('192');
    await expect(lab).toContainText('11000000');

    // Switch to Tab 2: IP & Subnet Splitter, select /26 and assert 4 subnet rooms render
    const subnetTab = lab.getByRole('tab', { name: /Subnet|แยกวง/i });
    if ((await subnetTab.count()) > 0) {
      await subnetTab.click();
    }

    const cidrBtn26 = lab.locator('button').filter({ hasText: /^\/26\b/ }).first();
    if ((await cidrBtn26.count()) > 0) {
      await cidrBtn26.click();
    } else {
      const cidrSelect = lab.locator('select').filter({ hasText: /\/26/ }).first();
      await cidrSelect.selectOption('26');
    }

    // Verify 4 subnets / rooms appear (.0, .64, .128, .192)
    await expect(lab).toContainText(/\.64/);
    await expect(lab).toContainText(/\.128/);
    await expect(lab).toContainText(/\.192/);
    await expect(lab.locator('.w08-sub-room')).toHaveCount(4);

    // Switch to Tab 3: Student Picker + Countdown Timer
    const pickerTab = lab.getByRole('tab', { name: /สุ่มเลขที่|จับเวลา/i });
    if ((await pickerTab.count()) > 0) {
      await pickerTab.click();
    }

    const pickerBtn = lab.locator('button').filter({ hasText: /สุ่มเลขที่|เลือกนักเรียน|Pick/i }).first();
    await expect(pickerBtn).toBeVisible();
    await pickerBtn.click();
    await page.waitForTimeout(350);

    const timerBtn = lab.locator('button').filter({ hasText: /เริ่ม 15|เริ่ม 30|จับเวลา|Start/i }).first();
    await expect(timerBtn).toBeVisible();
    await timerBtn.click();
    await page.waitForTimeout(200);

    assertCleanGuards(errors, 'Lab w08');
  });

  test('5. Interactive Lab w09: IPv6 compression, Break-Fix PC-LAB-04, ncpa.cpl IPv4 repair, CLI ipconfig/ping', async ({
    page,
  }) => {
    const errors = attachGuards(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await gotoHash(page, '#/unit/w09/lab');

    const lab = page.getByTestId('lab-container');
    await expect(lab).toBeVisible();

    // 1. IPv6 compression
    const ipv6Input = lab.locator('[data-testid="w09-ipv6-input"], input[type="text"], input:not([type])').first();
    await expect(ipv6Input).toBeVisible();
    await ipv6Input.fill('2001:0db8:0000:0000:0000:0000:0000:0001');
    const ipv6Action = lab
      .locator('[data-testid="w09-ipv6-compress-btn"], button')
      .filter({ hasText: /ย่อรูป|ย่อ|แปลง|Compress|Convert/i })
      .first();
    await ipv6Action.click();
    await expect(lab).toContainText('2001:db8::1');

    // 2. Break-Fix PC-LAB-04: load mission and verify it initially reports error before fixing
    const breakfixTab = lab.getByRole('tab', { name: /Break-Fix|PC-LAB-04|กู้เน็ต/i }).first();
    await expect(breakfixTab).toBeVisible();
    await breakfixTab.click();

    const loadMissionBtn = lab.locator('[data-testid="w09-load-mission"], button:has-text("โหลดเคสนี้เข้าเครื่อง")').first();
    await expect(loadMissionBtn).toBeVisible();
    await loadMissionBtn.click();
    await expect(lab).toContainText('PC-LAB-04');

    const verifyMissionBtn = lab.locator('[data-testid="w09-verify-mission"], button:has-text("ตรวจผลการกู้เน็ต")').first();
    await verifyMissionBtn.click();
    await expect(lab).toContainText(/ยังไม่ผ่าน|ยัง|ผิด|Subnet|Gateway/i);

    // 3. ncpa.cpl IPv4 properties: inspect broken PC-LAB-04 settings, repair Mask & Gateway, and save
    const ncpaTab = lab.getByRole('tab', { name: /ncpa\.cpl|TCP\/IPv4/i }).first();
    await expect(ncpaTab).toBeVisible();
    await ncpaTab.click();

    const maskInput = lab.locator('[data-testid="w09-in-mask"], #w09InMask').first();
    const gwInput = lab.locator('[data-testid="w09-in-gw"], #w09InGw').first();
    await expect(maskInput).toHaveValue('255.255.0.0');
    await expect(gwInput).toHaveValue('192.168.100.1');

    await maskInput.fill('255.255.255.0');
    await gwInput.fill('192.168.10.1');
    const saveNicBtn = lab.locator('[data-testid="w09-save-nic"], button:has-text("บันทึกค่าลงการ์ดแลน")').first();
    await saveNicBtn.click();
    await expect(lab).toContainText(/ออนไลน์|Online|พร้อม|ผ่าน/i);

    // 4. Return to Break-Fix and verify PC-LAB-04 passes
    await breakfixTab.click();
    await verifyMissionBtn.click();
    await expect(lab).toContainText(/ผ่าน|สำเร็จ|กู้เน็ต.*PC-LAB-04|ออนไลน์/i);

    // 5. Switch to CLI tab and run ipconfig /all and ping 8.8.8.8
    const cliTab = lab.getByRole('tab', { name: /CLI|Terminal|คำสั่ง/i }).first();
    await cliTab.click();
    const cliInput = lab
      .locator('[data-testid="w09-term-input"], input[placeholder*="ipconfig" i], input[placeholder*="ping" i]')
      .first();
    await expect(cliInput).toBeVisible();
    await cliInput.fill('ipconfig /all');
    await cliInput.press('Enter');
    await expect(lab).toContainText('192.168.10.45');
    await expect(lab).toContainText('255.255.255.0');

    await cliInput.fill('ping 8.8.8.8');
    await cliInput.press('Enter');
    await expect(lab).toContainText(/Reply from 8\.8\.8\.8|TTL=|Packets:/i);

    assertCleanGuards(errors, 'Lab w09');
  });

  test('6. Interactive Lab w13: DORA step-through (D->O->R->A lease row), DNS nslookup, Picker + Timer', async ({
    page,
  }) => {
    const errors = attachGuards(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await gotoHash(page, '#/unit/w13/lab');

    const lab = page.getByTestId('lab-container');
    await expect(lab).toBeVisible();

    // Spawn client / start DORA and step through D -> O -> R -> A
    const spawnOrStartBtn = lab
      .locator('button:not([role="tab"])')
      .filter({ hasText: /เพิ่มเครื่อง|Spawn|New Client/i })
      .first();
    await expect(spawnOrStartBtn).toBeVisible();
    await spawnOrStartBtn.click();

    const stepBtn = lab
      .locator('button:not([role="tab"])')
      .filter({ hasText: /ก้าวถัดไป|ขั้นถัดไป|Step|D → O → R → A|ส่งแพ็กเก็ต/i })
      .first();
    await expect(stepBtn).toBeEnabled();
    for (let i = 0; i < 4; i++) {
      if (await stepBtn.isEnabled()) {
        await stepBtn.click();
        await page.waitForTimeout(100);
      }
    }

    // Assert lease row added (e.g. IP address 192.168.x.x in lease table)
    const leaseTable = lab.locator('table').first();
    await expect(leaseTable).toContainText(/192\.168\.\d+\.\d+/);

    // Switch to DNS tab and run nslookup lannapoly.ac.th
    const dnsTab = lab.getByRole('tab', { name: /DNS|nslookup/i }).first();
    if ((await dnsTab.count()) > 0) {
      await dnsTab.click();
    }
    const dnsInput = lab
      .locator('input[placeholder*="lannapoly" i], input[placeholder*="domain" i], input[placeholder*="โดเมน"], input[placeholder*="nslookup" i]')
      .first();
    await expect(dnsInput).toBeVisible();
    await dnsInput.fill('lannapoly.ac.th');
    const lookupBtn = lab.locator('button').filter({ hasText: /nslookup|ค้นหา|Query|Resolve/i }).first();
    if ((await lookupBtn.count()) > 0) {
      await lookupBtn.click();
    } else {
      await dnsInput.press('Enter');
    }
    await expect(lab).toContainText(/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/);

    // Switch to Picker & Timer tab
    const pickerTab13 = lab.getByRole('tab', { name: /สุ่มเลขที่|จับเวลา/i }).first();
    if ((await pickerTab13.count()) > 0) {
      await pickerTab13.click();
    }
    const pickerBtn = lab.locator('button').filter({ hasText: /สุ่มเลขที่|เลือกนักเรียน|Pick/i }).first();
    await expect(pickerBtn).toBeVisible();
    await pickerBtn.click();

    const timerBtn = lab.locator('button').filter({ hasText: /เริ่ม 15|เริ่ม 30|จับเวลา|Start/i }).first();
    await expect(timerBtn).toBeVisible();
    await timerBtn.click();

    assertCleanGuards(errors, 'Lab w13');
  });

  test('7. Interactive Lab w15: Firewall packet verdict, Phishing Case 1 vote + explanation, Picker + Timer', async ({
    page,
  }) => {
    const errors = attachGuards(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await gotoHash(page, '#/unit/w15/lab');

    const lab = page.getByTestId('lab-container');
    await expect(lab).toBeVisible();

    // Fire test packet (Port 23 Telnet or Port 443 HTTPS)
    const telnetChip = lab.locator('button').filter({ hasText: /Telnet|23/i }).first();
    await expect(telnetChip).toBeVisible();
    await telnetChip.click();

    const fireBtn = lab.locator('button').filter({ hasText: /ยิงแพ็กเก็ตทดสอบ|ส่งแพ็กเก็ต|Evaluate/i }).first();
    await expect(fireBtn).toBeVisible();
    await fireBtn.click();

    await expect(lab).toContainText(/ALLOW|BLOCK|DENY|DROP/i);

    // Switch to Phishing tab & vote Case 1
    const phishTab = lab.getByRole('tab', { name: /Phishing|ฟิชชิง/i }).first();
    await phishTab.click();
    const voteBtn = lab
      .locator('.w15-panel.active button, [role="tabpanel"]:not([hidden]) button')
      .filter({ hasText: /ปลอม|Phishing|ปลอดภัย|เว็บจริง/i })
      .first();
    await expect(voteBtn).toBeVisible();
    await voteBtn.click();
    await expect(lab).toContainText(/kbank-verify-login\.xyz|ปลอม|Phishing|เหตุผล|คำอธิบาย/);

    // Switch to Student Picker + Timer tab
    const pickerTab15 = lab.getByRole('tab', { name: /สุ่มเลขที่|จับเวลา/i }).first();
    await pickerTab15.click();
    const pickerBtn = lab
      .locator('.w15-panel.active button')
      .filter({ hasText: /สุ่มเลขที่|เลือกนักเรียน|Pick/i })
      .first();
    await expect(pickerBtn).toBeVisible();
    await pickerBtn.click();

    const timerBtn = lab
      .locator('.w15-panel.active button')
      .filter({ hasText: /เริ่ม 15|เริ่ม 30|จับเวลา|Start/i })
      .first();
    await expect(timerBtn).toBeVisible();
    await timerBtn.click();

    assertCleanGuards(errors, 'Lab w15');
  });

  test('8. Bidirectional Contextual Review Bridge, Slide Viewer & Worksheet Self-Check across all units', async ({
    page,
  }) => {
    test.setTimeout(120_000);
    const errors = attachGuards(page);
    await page.setViewportSize({ width: 1440, height: 900 });

    for (const unitId of DEMO_UNITS) {
      // Start in Lab mode -> assert review bridge exists
      await gotoHash(page, `#/unit/${unitId}/lab`);
      const bridge = page.getByTestId('lab-review-bridge');
      await expect(bridge).toBeVisible();
      await expect(page.getByTestId('jump-to-slides')).toBeVisible();
      await expect(page.getByTestId('jump-to-study')).toBeVisible();

      // Jump to Slides from lab bridge
      await page.getByTestId('jump-to-slides').click();
      await expect(page).toHaveURL(new RegExp(`#/unit/${unitId}/slides$`));
      await expect(page.getByTestId('slide-viewer')).toBeVisible();

      const counter = page.getByTestId('slide-counter');
      await expect(counter).toContainText(/(?:^|\D)1\s*\/\s*\d+/);
      await page.getByTestId('slide-next').click();
      await expect(counter).toContainText(/(?:^|\D)2\s*\/\s*\d+/);
      await page.getByTestId('slide-prev').click();
      await expect(counter).toContainText(/(?:^|\D)1\s*\/\s*\d+/);

      // Reverse CTA jump-to-lab from slides
      await expect(page.getByTestId('jump-to-lab')).toBeVisible();

      // Jump directly to Study from lab bridge on next visit
      await gotoHash(page, `#/unit/${unitId}/lab`);
      await page.getByTestId('jump-to-study').click();
      await expect(page).toHaveURL(new RegExp(`#/unit/${unitId}/study$`));

      await expect(page.getByTestId('study-content')).toBeVisible();
      const studyText = await page.getByTestId('study-content').innerText();
      expect(studyText.trim().length).toBeGreaterThan(50);

      const quiz = page.getByTestId('worksheet-quiz');
      await expect(quiz).toBeVisible();

      // Answer choice radios & text inputs inside worksheet-quiz
      const radioGroups = await quiz
        .locator('input[type="radio"]')
        .evaluateAll((els) => [...new Set(els.map((el) => el.name))]);
      for (const groupName of radioGroups) {
        await quiz.locator(`input[type="radio"][name="${groupName}"]`).first().check();
      }
      const textInputs = quiz.locator('input[type="text"], input:not([type])');
      const inputCount = await textInputs.count();
      for (let i = 0; i < inputCount; i++) {
        await textInputs.nth(i).fill('test');
      }

      // Check worksheet -> expect graded score & explanation
      await page.getByTestId('check-worksheet-btn').click();
      await expect(quiz).toContainText(/คะแนน|เฉลย|\/10|\/14/);

      // Reset worksheet -> cleared state
      await page.getByTestId('reset-worksheet-btn').click();
      for (const groupName of radioGroups) {
        const checkedCount = await quiz
          .locator(`input[type="radio"][name="${groupName}"]:checked`)
          .count();
        expect(checkedCount).toBe(0);
      }
      for (let i = 0; i < inputCount; i++) {
        await expect(textInputs.nth(i)).toHaveValue('');
      }

      // Reverse CTA jump-to-lab from study
      await page.getByTestId('jump-to-lab').click();
      await expect(page).toHaveURL(new RegExp(`#/unit/${unitId}/lab$`));
      await expect(page.getByTestId('lab-container')).toBeVisible();
    }

    assertCleanGuards(errors, 'Bidirectional bridge, slides & worksheet suite');
  });

  test('9. Backward-compatible standalone labs/*.html pages (zero errors, zero mobile overflow, SPA links)', async ({
    page,
  }) => {
    const errors = attachGuards(page);

    for (const item of STANDALONE_LABS) {
      // Desktop check
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`${baseUrl}/${item.file}`, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(150);

      await expect(page.getByTestId('lab-container')).toBeVisible();
      await expect(page.getByTestId('lab-review-bridge')).toBeVisible();
      await expect(page.locator('footer')).toContainText('ชนกันต์ แสงขัติย์');

      const slidesLink = page.getByTestId('jump-to-slides');
      const studyLink = page.getByTestId('jump-to-study');
      await expect(slidesLink).toHaveAttribute('href', new RegExp(`\\.\\./index\\.html#/unit/${item.unitId}/slides`));
      await expect(studyLink).toHaveAttribute('href', new RegExp(`\\.\\./index\\.html#/unit/${item.unitId}/study`));

      // Mobile overflow check
      await page.setViewportSize({ width: 390, height: 844 });
      await assertNoHorizontalOverflow(page, `Mobile ${item.file}`);

      // Verify link actually navigates cleanly to SPA slides
      await slidesLink.click();
      await expect(page).toHaveURL(new RegExp(`/index\\.html#/unit/${item.unitId}/slides$`));
      await expect(page.getByTestId('slide-viewer')).toBeVisible();
    }

    assertCleanGuards(errors, 'Standalone labs/*.html suite');
  });

  test('10. Interactive Labs Units 1-2 (w01, w02, w03, w05, w06) interaction & feedback', async ({ page }) => {
    const errors = attachGuards(page);
    await page.setViewportSize({ width: 1440, height: 900 });

    for (const unitId of ['w01', 'w02', 'w03', 'w05', 'w06']) {
      await gotoHash(page, `#/unit/${unitId}/lab`);
      const lab = page.getByTestId('lab-container');
      await expect(lab).toBeVisible();
      const firstBtn = lab.locator('button:not([role="tab"])').first();
      await expect(firstBtn).toBeVisible();
      await firstBtn.click();
      const tabs = lab.locator('[role="tab"]');
      if ((await tabs.count()) > 1) {
        await tabs.nth(1).click();
      }
      await page.waitForTimeout(80);
    }

    assertCleanGuards(errors, 'Units 1-2 interactive labs');
  });

  test('11. Interactive Labs Units 3-4 (w07, w10, w11, w12) interaction & feedback', async ({ page }) => {
    const errors = attachGuards(page);
    await page.setViewportSize({ width: 1440, height: 900 });

    for (const unitId of ['w07', 'w10', 'w11', 'w12']) {
      await gotoHash(page, `#/unit/${unitId}/lab`);
      const lab = page.getByTestId('lab-container');
      await expect(lab).toBeVisible();
      const firstBtn = lab.locator('button:not([role="tab"])').first();
      await expect(firstBtn).toBeVisible();
      await firstBtn.click();
      const tabs = lab.locator('[role="tab"]');
      if ((await tabs.count()) > 1) {
        await tabs.nth(1).click();
      }
      await page.waitForTimeout(80);
    }

    assertCleanGuards(errors, 'Units 3-4 interactive labs');
  });

  test('12. Interactive Labs Units 5-6 (w14, w16, w17) interaction & feedback', async ({ page }) => {
    const errors = attachGuards(page);
    await page.setViewportSize({ width: 1440, height: 900 });

    for (const unitId of ['w14', 'w16', 'w17']) {
      await gotoHash(page, `#/unit/${unitId}/lab`);
      const lab = page.getByTestId('lab-container');
      await expect(lab).toBeVisible();
      const firstBtn = lab.locator('button:not([role="tab"])').first();
      await expect(firstBtn).toBeVisible();
      await firstBtn.click();
      const tabs = lab.locator('[role="tab"]');
      if ((await tabs.count()) > 1) {
        await tabs.nth(1).click();
      }
      await page.waitForTimeout(80);
    }

    assertCleanGuards(errors, 'Units 5-6 interactive labs');
  });
});
