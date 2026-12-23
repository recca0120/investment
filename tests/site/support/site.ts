// 在 /investment/ 底下提供 public/（和 GitHub Pages 一樣），用本機或 CI 內建的 Chrome 打開
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { chromium, type BrowserContextOptions, type Page } from 'playwright';

const BASE = '/investment/';
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
};

export async function openSite() {
  const server = createServer((req, res) => {
    const path = decodeURIComponent((req.url ?? '').split('?')[0]);
    const file = normalize(join('public', path.slice(BASE.length) || 'index.html'));
    const found = path.startsWith(BASE) && file.startsWith('public') && extname(file) in TYPES && existsSync(file);
    // 找不到的網址：GitHub Pages 會用 404 狀態回傳 404.html
    res.writeHead(found ? 200 : 404, { 'Content-Type': found ? TYPES[extname(file)] : TYPES['.html'] });
    res.end(readFileSync(found ? file : 'public/404.html'));
  });
  await new Promise<void>((ok) => server.listen(0, '127.0.0.1', ok));
  const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const browser = await chromium.launch({ channel: 'chrome' });

  return {
    /** 開一個全新的瀏覽器環境；errors 收集 JS 錯誤和載入失敗的站內檔案 */
    async open(path = '', options: BrowserContextOptions = {}): Promise<{ page: Page; errors: string[] }> {
      const context = await browser.newContext(options);
      // 測試不連網：站外請求（字體）一律擋掉
      await context.route((url) => url.origin !== origin, (route) => route.abort());
      const page = await context.newPage();
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
      await page.goto(origin + BASE + path);
      return { page, errors };
    },
    async close() {
      await browser.close();
      await new Promise((ok) => server.close(ok));
    },
  };
}
