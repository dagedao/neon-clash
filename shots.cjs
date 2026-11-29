const { chromium } = require('/home/hatch/workspace/makefun/household-budget/node_modules/playwright-core');
const path = require('path');
const fs = require('fs');

(async () => {
  const outDir = path.join(__dirname, 'screenshots');
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({
    executablePath: '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux/chrome',
    args: ['--no-sandbox'],
  });
  const page = await browser.newPage({ viewport: { width: 960, height: 640 } });
  for (const shot of ['menu', 'fight', 'ko']) {
    const url = 'file://' + path.join(__dirname, 'index.html') + '?shot=' + shot;
    await page.goto(url);
    await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
    await page.waitForTimeout(150);
    await page.locator('#game').screenshot({ path: path.join(outDir, shot + '.png') });
    console.log('shot:', shot, 'ok');
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
