import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};
let server;
let baseUrl;

test.beforeAll(async () => {
  server = http.createServer(async (req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = path.join(root, pathname === '/' ? 'index.html' : pathname);
    try {
      const contents = await fs.readFile(file);
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
      res.end(contents);
    } catch {
      res.writeHead(404);
      res.end();
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  baseUrl = 'http://127.0.0.1:' + server.address().port;
});

test.afterAll(async () => {
  await new Promise(resolve => server.close(resolve));
});

test.beforeEach(async ({ page }) => {
  await page.route('https://fonts.googleapis.com/**', route => route.abort());
  await page.route('https://fonts.gstatic.com/**', route => route.abort());
});

test('resume the last activity and slide after a reload', async ({ page }) => {
  await page.goto(baseUrl + '/#/unit/w01/slides');
  await page.getByTestId('slide-next').click();
  await expect(page.getByTestId('slide-counter')).toContainText('2 /');
  await expect(page.locator('.slide-visit-note')).toContainText('เปิดดูแล้ว 2');
  await page.getByTestId('slide-prev').click();
  await expect(page.locator('.slide-visit-note')).toContainText('เปิดดูแล้ว 2');
  await page.getByTestId('slide-next').click();
  await page.goto(baseUrl + '/#/home');
  const resume = page.getByTestId('continue-learning');
  await expect(resume).toHaveAttribute('href', '#/unit/w01/slides');
  await resume.click();
  await expect(page.getByTestId('slide-counter')).toContainText('2 /');
  await page.reload();
  await expect(page.getByTestId('slide-counter')).toContainText('2 /');
  await page.getByTestId('pillar-tab-study').click();
  await page.getByTestId('pillar-tab-slides').click();
  await expect(page.getByTestId('slide-counter')).toContainText('2 /');
});

test('the last slide links to study and the duplex diagram matches the lesson', async ({ page }) => {
  await page.goto(baseUrl + '/#/unit/w01/slides');
  const outline = page.locator('[data-slide-index]');
  await expect(outline.first()).toBeVisible();
  await outline.last().click();
  await page.getByTestId('slide-finish-study').click();
  await expect(page.getByTestId('study-content')).toBeVisible();
  await expect(page.locator('svg text').filter({ hasText: '1000BASE-T ใช้สาย 4 คู่รับส่ง' })).toBeAttached();
});

test('study shortcuts move focus and opening activities does not complete a lesson', async ({ page }) => {
  await page.goto(baseUrl + '/#/unit/w01/slides');
  await page.getByTestId('pillar-tab-study').click();
  await page.locator('[data-study-target="worksheet-quiz-section"]').click();
  await expect(page.getByTestId('worksheet-quiz')).toBeFocused();
  await page.locator('[data-study-target="study-reading"]').click();
  await expect(page.getByTestId('study-content')).toBeFocused();
  await page.locator('.study-outline summary').click();
  await page.locator('.study-outline-link').first().click();
  await expect(page.locator('#study-section-0')).toBeFocused();
  const state = await page.evaluate(() => window.NetLab.progress.isLessonComplete('w01'));
  expect(state).toBe(false);
  await page.getByTestId('pillar-tab-practice').click();
  const checks = page.locator('[data-practice-step]');
  await expect(checks.first()).toBeVisible();
  const count = await checks.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) await checks.nth(i).check();
  expect(await page.evaluate(() => window.NetLab.progress.isLessonComplete('w01'))).toBe(true);
  await page.getByTestId('practice-reset-btn').click();
  expect(await page.evaluate(() => window.NetLab.progress.isLessonComplete('w01'))).toBe(false);
});

test('a worksheet records completion only after reaching the pass threshold', async ({ page }) => {
  await page.goto(baseUrl + '/#/unit/w01/study');
  await page.getByTestId('check-worksheet-btn').click();
  await expect(page.getByTestId('worksheet-score-banner')).toContainText('0 /');
  expect(await page.evaluate(() => window.NetLab.progress.isLessonComplete('w01'))).toBe(false);
  const items = await page.evaluate(() => window.NetLab.DEMO_UNITS.w01.worksheet.items.map(
    ({ id, type, answer }) => ({ id, type, answer })
  ));
  for (const item of items) {
    if (item.type === 'choice') {
      const choices = page.locator('[data-quiz-choice="' + item.id + '"]');
      for (const choice of await choices.all()) {
        if (await choice.inputValue() === item.answer) await choice.check();
      }
    } else {
      await page.locator('[data-quiz-input="' + item.id + '"]').fill(item.answer);
    }
  }
  await page.getByTestId('check-worksheet-btn').click();
  await expect(page.getByTestId('worksheet-score-banner')).toContainText('ผ่านเกณฑ์');
  expect(await page.evaluate(() => window.NetLab.progress.isLessonComplete('w01'))).toBe(true);
  await page.reload();
  expect(await page.evaluate(() => window.NetLab.progress.isLessonComplete('w01'))).toBe(true);
});

test('keep the active lab state while visiting the same lesson study', async ({ page }) => {
  await page.goto(baseUrl + '/#/unit/w01/lab');
  await page.locator('[data-w01-tab="duplex"]').click();
  await page.locator('[data-w01-mode="full"]').click();
  await page.locator('[data-w01-send="both"]').click();
  await page.getByTestId('pillar-tab-study').click();
  await page.getByTestId('return-to-lab').click();
  await expect(page.locator('[data-w01-tab="duplex"]')).toHaveClass(/active/);
  await expect(page.locator('[data-w01-mode="full"]')).toHaveClass(/active/);
  await page.getByTestId('pillar-tab-slides').click();
  await page.locator('.unit-switcher-select').selectOption('w02');
  await page.getByTestId('pillar-tab-lab').click();
  await page.locator('.unit-switcher-select').selectOption('w01');
  await expect(page.locator('[data-w01-tab="components"]')).toHaveClass(/active/);
});

for (const width of [320, 390, 1024, 1440]) {
  test('lesson navigation fits a ' + width + 'px viewport in both themes', async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(baseUrl + '/#/unit/w03/slides');
    for (const theme of ['light', 'dark']) {
      await page.evaluate(value => { document.documentElement.dataset.theme = value; }, theme);
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
      for (const mode of ['slides', 'study', 'lab', 'practice']) {
        const box = await page.getByTestId('pillar-tab-' + mode).boundingBox();
        expect(box.height).toBeGreaterThanOrEqual(48);
      }
    }
  });
}
