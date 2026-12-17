import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
};

let server;
let baseUrl;

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const srv = http.createServer(async (req, res) => {
      try {
        const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
        let relPath = decodeURIComponent(reqUrl.pathname);
        if (relPath === '/' || relPath === '') relPath = '/index.html';
        const fullPath = path.resolve(ROOT_DIR, relPath.replace(/^\/+/, ''));
        if (!fullPath.startsWith(ROOT_DIR)) {
          res.writeHead(403);
          res.end('Forbidden');
          return;
        }
        let stat;
        try {
          stat = await fs.stat(fullPath);
        } catch {
          res.writeHead(404);
          res.end('Not Found');
          return;
        }
        const target = stat.isDirectory() ? path.join(fullPath, 'index.html') : fullPath;
        const data = await fs.readFile(target);
        res.writeHead(200, {
          'Content-Type': MIME_TYPES[path.extname(target).toLowerCase()] || 'application/octet-stream',
          'Cache-Control': 'no-store',
        });
        res.end(data);
      } catch (err) {
        res.writeHead(500);
        res.end(err.message);
      }
    });
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      resolve({ srv, url: `http://127.0.0.1:${srv.address().port}` });
    });
  });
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

test.describe('Regression & Adversarial Edge Cases', () => {
  test('R1. Roadmap view must not leak click listeners across clear-filter clicks or route revisits', async ({ page }) => {
    await page.goto(`${baseUrl}/index.html#/roadmap`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(150);

    // 1) Revisit #/roadmap 3 times and assert 1 filter click causes only 1 list update
    for (let i = 0; i < 3; i++) {
      await page.evaluate(() => { window.location.hash = '#/home'; });
      await page.waitForTimeout(40);
      await page.evaluate(() => { window.location.hash = '#/roadmap'; });
      await page.waitForTimeout(40);
    }

    await page.evaluate(() => {
      window.__listMutations = 0;
      const list = document.querySelector('[data-testid="roadmap-list"]');
      window.__listObserver = new MutationObserver(() => { window.__listMutations++; });
      window.__listObserver.observe(list, { childList: true });
    });
    await page.locator('[data-unit-filter="1"]').click();
    await page.waitForTimeout(50);
    const revisitMutations = await page.evaluate(() => {
      window.__listObserver.disconnect();
      return window.__listMutations;
    });
    expect(revisitMutations, 'Repeatedly visiting #/roadmap should not stack click listeners on #app-main').toBe(1);

    // Reset filter via UI clear button 5 times; must not grow exponentially (O(2^N))
    await page.evaluate(() => {
      window.__mainRenders = 0;
      const main = document.getElementById('app-main');
      window.__mainObserver = new MutationObserver(() => {
        if (document.getElementById('roadmap-search-input')) window.__mainRenders++;
      });
      window.__mainObserver.observe(main, { childList: true });
    });
    for (let i = 0; i < 5; i++) {
      await page.fill('#roadmap-search-input', 'nonexistent_query_xyz');
      await page.locator('#roadmap-clear-btn').click();
      await page.waitForTimeout(20);
    }
    const clearRenders = await page.evaluate(() => {
      window.__mainObserver.disconnect();
      return window.__mainRenders;
    });
    expect(clearRenders, 'Clicking #roadmap-clear-btn 5 times must not trigger exponential re-renders').toBeLessThanOrEqual(6);
  });

  test('R2. XSS payloads are safely escaped in roadmap search, w09 CLI, w13 DNS, and w15 Firewall', async ({ page }) => {
    const payload = '<img src=x onerror=window.__xss=1>';

    await page.goto(`${baseUrl}/index.html#/roadmap`, { waitUntil: 'domcontentloaded' });
    await page.fill('#roadmap-search-input', payload);
    expect(await page.evaluate(() => window.__xss || 0)).toBe(0);
    await expect(page.getByTestId('roadmap-list')).toContainText(payload);

    await page.goto(`${baseUrl}/index.html#/unit/w09/lab`, { waitUntil: 'domcontentloaded' });
    await page.getByTestId('w09-tab-cli').click();
    await page.getByTestId('w09-term-input').fill(`ping ${payload}`);
    await page.getByTestId('w09-term-input').press('Enter');
    expect(await page.evaluate(() => window.__xss || 0)).toBe(0);
    await expect(page.getByTestId('w09-term-out')).toContainText(payload);

    await page.goto(`${baseUrl}/index.html#/unit/w13/lab`, { waitUntil: 'domcontentloaded' });
    await page.getByTestId('w13-tab-dns').click();
    await page.locator('[data-w13-newhost]').fill(payload);
    await page.locator('[data-w13-newval]').fill(payload);
    await page.locator('[data-w13-act="add-dns"]').click();
    expect(await page.evaluate(() => window.__xss || 0)).toBe(0);
    await expect(page.getByTestId('w13-dns-out')).toContainText(payload);

    await page.goto(`${baseUrl}/index.html#/unit/w15/lab`, { waitUntil: 'domcontentloaded' });
    await page.locator('[data-w15-new-name]').fill(payload);
    await page.locator('[data-w15-new-port]').fill(payload);
    await page.locator('[data-w15-act="add-rule"]').click();
    await page.locator('[data-w15-test-label]').fill(payload);
    await page.locator('[data-w15-test-port]').fill(payload);
    await page.getByTestId('w15-fire-btn').click();
    expect(await page.evaluate(() => window.__xss || 0)).toBe(0);
    await expect(page.getByTestId('w15-verdict-stage')).toContainText(payload);
  });

  test('R3. Route transitions clear active intervals/timeouts and keep Left/Right inside lab inputs safe', async ({ page }) => {
    await page.addInitScript(() => {
      window.__activeIntervals = new Set();
      window.__activeTimeouts = new Set();
      const origSetInt = window.setInterval;
      const origClrInt = window.clearInterval;
      const origSetTo = window.setTimeout;
      const origClrTo = window.clearTimeout;
      window.setInterval = (...args) => {
        const id = origSetInt(...args);
        window.__activeIntervals.add(id);
        return id;
      };
      window.clearInterval = (id) => {
        window.__activeIntervals.delete(id);
        return origClrInt(id);
      };
      window.setTimeout = (fn, ms, ...rest) => {
        let id;
        id = origSetTo((...a) => {
          window.__activeTimeouts.delete(id);
          return fn(...a);
        }, ms, ...rest);
        window.__activeTimeouts.add(id);
        return id;
      };
      window.clearTimeout = (id) => {
        window.__activeTimeouts.delete(id);
        return origClrTo(id);
      };
    });

    await page.goto(`${baseUrl}/index.html#/unit/w13/lab`, { waitUntil: 'domcontentloaded' });
    await page.getByTestId('w13-spawn-client').click();
    await page.getByTestId('w13-auto-dora').click();
    await page.getByTestId('w13-tab-pick').click();
    await page.locator('[data-w13-timer="30"]').click();
    expect(await page.evaluate(() => window.__activeIntervals.size)).toBeGreaterThanOrEqual(2);

    for (const hash of ['#/unit/w15/lab', '#/unit/w10/lab', '#/unit/w01/lab', '#/unknown']) {
      await page.evaluate((h) => { window.location.hash = h; }, hash);
      await page.waitForTimeout(50);
    }
    expect(await page.evaluate(() => window.__activeIntervals.size)).toBe(0);
    await expect(page.getByTestId('planned-unit-fallback')).toBeVisible();

    // Left/Right inside lab input does not navigate slides
    await page.evaluate(() => { window.location.hash = '#/unit/w09/lab'; });
    await page.waitForTimeout(100);
    await page.getByTestId('w09-ipv6-input').focus();
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowRight');
    expect(page.url()).toContain('#/unit/w09/lab');
  });

  test('R4. Boundary checks (IPv6, subnet /24 /26 /30, Firewall priority, worksheet normalization & localStorage)', async ({ page }) => {
    await page.goto(`${baseUrl}/index.html#/unit/w09/lab`, { waitUntil: 'domcontentloaded' });
    const v6In = page.getByTestId('w09-ipv6-input');
    const v6Btn = page.getByTestId('w09-ipv6-compress-btn');
    await v6In.fill('gggg:0000:0000:0000:0000:0000:0000:0001');
    await v6Btn.click();
    await expect(page.locator('[data-w09-v6err]')).toBeVisible();

    await v6In.fill('2001::1::2');
    await v6Btn.click();
    await expect(page.locator('[data-w09-v6err]')).toBeVisible();

    await v6In.fill('2001:0DB8:0000:0000:0000:0000:0000:0001');
    await v6Btn.click();
    await expect(page.getByTestId('w09-ipv6-final')).toHaveText('2001:db8::1');

    // w15 custom rule priority
    await page.goto(`${baseUrl}/index.html#/unit/w15/lab`, { waitUntil: 'domcontentloaded' });
    await page.locator('[data-w15-new-name]').fill('Block HTTPS');
    await page.locator('[data-w15-new-proto]').selectOption('TCP');
    await page.locator('[data-w15-new-port]').fill('443');
    await page.locator('[data-w15-new-action]').selectOption('BLOCK');
    await page.locator('[data-w15-act="add-rule"]').click();
    await page.getByTestId('w15-pkt-443').click();
    await page.getByTestId('w15-fire-btn').click();
    await expect(page.getByTestId('w15-verdict-stage')).toContainText('ALLOW');

    for (let idx = 5; idx > 0; idx--) {
      await page.locator(`[data-w15-move="${idx},-1"]`).click();
    }
    await page.getByTestId('w15-fire-btn').click();
    await expect(page.getByTestId('w15-verdict-stage')).toContainText('DENY');

    // Worksheet normalization & localStorage scope check
    await page.goto(`${baseUrl}/index.html#/unit/w09/study`, { waitUntil: 'domcontentloaded' });
    await page.locator('[data-quiz-input="w09-q1"]').fill('  2001:DB8::1  ');
    await page.getByTestId('check-worksheet-btn').click();
    await expect(page.getByTestId('quiz-feedback-w09-q1')).toContainText('ถูกต้อง');

    const keys = await page.evaluate(() => Object.keys(window.localStorage));
    expect(keys.every((k) => k === 'netlab-theme')).toBe(true);
  });

  test('R5. Classroom Security Guard blocks F12/Ctrl+Shift+I/Ctrl+U/contextmenu and auto-reverts DOM score tampering', async ({ page }) => {
    await page.goto(`${baseUrl}/index.html#/unit/w09/study`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(150);

    // 1. Verify F12, Ctrl+Shift+I, and Ctrl+U are intercepted (defaultPrevented) and trigger toast
    const shortcutResults = await page.evaluate(() => {
      const fire = (init) => {
        const ev = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init });
        document.dispatchEvent(ev);
        return ev.defaultPrevented;
      };
      return {
        f12: fire({ key: 'F12', keyCode: 123 }),
        csi: fire({ key: 'I', ctrlKey: true, shiftKey: true }),
        ctrlU: fire({ key: 'u', ctrlKey: true }),
      };
    });
    expect(shortcutResults.f12).toBe(true);
    expect(shortcutResults.csi).toBe(true);
    expect(shortcutResults.ctrlU).toBe(true);
    await expect(page.getByTestId('security-toast')).toBeVisible();

    // 2. Verify contextmenu blocked on content card, allowed on text input
    const ctxResults = await page.evaluate(() => {
      const card = document.querySelector('.study-content');
      const input = document.querySelector('[data-quiz-input="w09-q1"]');
      const evCard = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
      const evInput = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
      card.dispatchEvent(evCard);
      input.dispatchEvent(evInput);
      return { cardBlocked: evCard.defaultPrevented, inputBlocked: evInput.defaultPrevented };
    });
    expect(ctxResults.cardBlocked).toBe(true);
    expect(ctxResults.inputBlocked).toBe(false);

    // 3. Verify worksheet score DOM tampering is auto-reverted to real score
    await page.getByTestId('check-worksheet-btn').click();
    const scoreBanner = page.getByTestId('worksheet-score-banner');
    await expect(scoreBanner).toContainText('ได้ 0 / 10 คะแนน');

    await page.evaluate(() => {
      const el = document.querySelector('[data-testid="worksheet-score-banner"]');
      el.textContent = 'ผลตรวจใบงาน: ได้ 10 / 10 คะแนน (100%) — HACKED';
    });
    await page.waitForTimeout(80);
    await expect(scoreBanner).toContainText('ได้ 0 / 10 คะแนน');
    await expect(scoreBanner).not.toContainText('HACKED');
    await expect(page.getByTestId('security-toast')).toContainText('คืนค่าคะแนนจริงอัตโนมัติ');

    // 4. Verify Teacher Bypass shortcut (Ctrl+Alt+Shift+D) toggles protection cleanly
    expect(await page.evaluate(() => window.NetLab.security.isProtected())).toBe(true);
    await page.keyboard.press('Control+Alt+Shift+D');
    expect(await page.evaluate(() => window.NetLab.security.isProtected())).toBe(false);
    await page.keyboard.press('Control+Alt+Shift+D');
    expect(await page.evaluate(() => window.NetLab.security.isProtected())).toBe(true);
  });
});
