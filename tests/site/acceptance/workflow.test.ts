// CI 設定：網站測試在部署前執行，失敗就不會部署
import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

test('PR 和 push 到 main 都會先跑測試，通過才上傳 public/ 部署', () => {
  const workflow = readFileSync('.github/workflows/site.yml', 'utf8');
  expect(workflow).toMatch(/^\s+pull_request:/m);
  expect(workflow).toMatch(/push:\s+branches: \[main\]/);
  for (const path of ["- 'public/**'", "- 'tests/site/**'", "- 'vitest.config.ts'"]) expect(workflow).toContain(path);
  const tests = workflow.indexOf('run: npm test');
  const upload = workflow.indexOf('actions/upload-pages-artifact');
  expect(tests).toBeGreaterThan(-1);
  expect(upload).toBeGreaterThan(tests);
  expect(workflow).toMatch(/upload-pages-artifact[\s\S]*?path: public\n/);
  expect(workflow).toMatch(/deploy:[\s\S]*needs: build/);
});
