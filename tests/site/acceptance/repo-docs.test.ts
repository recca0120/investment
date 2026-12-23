// repo 本身的文件（#29）：GitHub 上的相對連結、決策索引
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { expect, test } from 'vitest';

const SKIP_DIRS = new Set(['node_modules', '.venv', '.git', 'data', 'private', '.pytest_cache']);

function markdownFiles(dir = '.'): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name);
    if (e.isDirectory()) return SKIP_DIRS.has(e.name) || e.name.endsWith('-workspace') ? [] : markdownFiles(path);
    return /\.mdx?$/.test(e.name) ? [path] : [];
  });
}

/** 去掉程式碼區塊與行內程式碼，避免把範例裡的連結當真 */
const withoutCode = (text: string) => text.replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]*`/g, '');

test('[#29-1] repo 裡 Markdown 的相對連結都指向存在的檔案（GitHub 上點得到）', () => {
  const files = markdownFiles();
  expect(files.length, '有找到 Markdown 檔').toBeGreaterThan(10);
  const broken = files.flatMap((file) =>
    [...withoutCode(readFileSync(file, 'utf8')).matchAll(/\]\(([^)\s]+)\)/g)]
      .map(([, href]) => href)
      .filter((href) => !/^([a-z]+:|#|\/)/i.test(href))
      .map((href) => decodeURIComponent(href.split('#')[0].split('?')[0]))
      .filter((target) => target && !existsSync(join(dirname(file), target)))
      .map((target) => `${relative('.', file)} → ${target}`),
  );
  expect(broken).toEqual([]);
});

test('[#29-2] 決策索引列出每一份決策', () => {
  const index = readFileSync('docs/decisions/README.md', 'utf8');
  const missing = readdirSync('docs/decisions')
    .filter((f) => /^\d{4}-.+\.mdx?$/.test(f))
    .filter((f) => !index.includes(`](${f})`));
  expect(missing).toEqual([]);
});
