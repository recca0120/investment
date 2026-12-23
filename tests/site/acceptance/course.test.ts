// 投資學習地圖：使用者從首頁一路學到最後一站
import { afterAll, beforeAll, expect, test } from 'vitest';
import type { Page } from 'playwright';
import { openSite } from '../support/site';

let site: Awaited<ReturnType<typeof openSite>>;
beforeAll(async () => { site = await openSite(); });
afterAll(async () => { await site?.close(); });

/** 換到另一頁，等新的內容畫好才繼續（網站換頁後會把焦點移到 main，所以先移開焦點） */
const go = async (page: Page, hash: string) => {
  await page.evaluate((h) => { (document.activeElement as HTMLElement).blur(); location.hash = h; }, hash);
  await page.waitForFunction((h) => location.hash === `#${h}` && document.activeElement?.id === 'main', hash);
};
/** 路線圖上的所有站，依學習順序 */
const stations = (page: Page) =>
  page.locator('#map a').evaluateAll((links) => links.map((a) => a.getAttribute('href')!.slice(1)));
/** 每一條路線頁列出的站 */
const lineStations = (page: Page) =>
  page.locator('.plan a').evaluateAll((links) => links.map((a) => a.getAttribute('href')!.slice(1)));

async function allLessons(page: Page) {
  const ids = new Set(await stations(page));
  for (const line of ['etf', 'tw', 'us', 'algo']) {
    await go(page, line);
    for (const id of await lineStations(page)) ids.add(id);
  }
  return [...ids];
}
const answer = async (page: Page) => {
  for (const q of [0, 1, 2]) await page.locator(`fieldset[data-q="${q}"] .opt`).first().click();
};

test('從首頁開始第一站，完成三題測驗後可以接著下一站，重新整理後進度還在', async () => {
  const { page, errors } = await site.open();
  await page.getByRole('link', { name: '開始：先存安全墊' }).click();
  await page.getByRole('heading', { level: 1, name: '先存安全墊' }).waitFor();
  await answer(page);
  await page.getByText(/答對 \d 題，這一站完成/).waitFor();
  await page.getByRole('link', { name: /^下一站：/ }).click();
  await page.getByRole('heading', { level: 1, name: '認識通膨' }).waitFor();

  await go(page, 'map-home');
  await page.reload();
  expect(await page.locator('.intro').textContent()).toContain('你已完成 1 站');
  expect(errors).toEqual([]);
});

test('29 站都能打開，每站有課文、試算和三題測驗；全部作答後首頁顯示全部完成', async () => {
  const { page, errors } = await site.open();
  const ids = await allLessons(page);
  expect(ids).toHaveLength(29);
  for (const id of ids) {
    await go(page, id);
    expect(await page.locator('.txt h3').count(), `${id} 課文`).toBeGreaterThanOrEqual(3);
    expect((await page.locator('#res .big').textContent())!.trim(), `${id} 試算結果`).not.toMatch(/^$|NaN|undefined|Infinity/);
    expect(await page.locator('fieldset').count(), `${id} 測驗`).toBe(3);
    await answer(page);
    expect(await page.locator('.opt.ok').count(), `${id} 標出正確答案`).toBe(3);
  }
  await go(page, 'map-home');
  expect(await page.locator('.intro').textContent()).toContain('29 站全部完成');
  expect(errors).toEqual([]);
});

test('調整試算的數字，結果會跟著改', async () => {
  const { page } = await site.open('#compound');
  const result = page.locator('#res .big');
  const before = await result.textContent();
  await page.locator('.calc input[type=range]').first().press('End');
  expect(await result.textContent()).not.toBe(before);
});

test('稅費速查的每一列都有內容和 https 來源', async () => {
  const { page, errors } = await site.open('#numbers');
  const rows = await page.locator('tbody tr').evaluateAll((trs) =>
    trs.map((tr) => ({ text: tr.textContent, cells: [...tr.children].map((td) => td.textContent!.trim()), href: tr.querySelector('a')?.href })));
  expect(rows.length).toBeGreaterThan(40);
  const bad = rows.filter((r) => r.cells.length !== 3 || r.cells.some((c) => !c || c.includes('undefined')) || !r.href?.startsWith('https://'));
  expect(bad).toEqual([]);
  expect(errors).toEqual([]);
});

test.each([
  ['手機 日間', 375, 'light'],
  ['電腦 夜間', 1280, 'dark'],
] as const)('%s：每一頁都不用左右滑', async (_name, width, colorScheme) => {
  const { page } = await site.open('', { viewport: { width, height: 800 }, colorScheme });
  const pages = ['map-home', 'etf', 'tw', 'us', 'algo', 'numbers', ...(await allLessons(page))];
  const overflow: string[] = [];
  for (const id of pages) {
    await go(page, id);
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (extra > 0) overflow.push(`${id} 超出 ${extra}px`);
  }
  expect(overflow.join('\n')).toBe('');
});

test('舊網站的文章網址會說明內容已更換，並能回到新首頁', async () => {
  const { page } = await site.open('knowledge/01-getting-started/');
  await page.getByRole('heading', { level: 1 }).waitFor();
  await page.getByRole('link', { name: '到投資學習地圖' }).click();
  await page.getByRole('heading', { level: 1, name: '從第一站開始學投資' }).waitFor();
});
