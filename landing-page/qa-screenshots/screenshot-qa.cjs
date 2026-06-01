const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const viewports = [
  { name: 'desktop', width: 1920, height: 1080 },
  { name: 'laptop', width: 1366, height: 768 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 375, height: 667 }
];

const outputDir = path.join(__dirname);

(async () => {
  const browser = await chromium.launch({
    executablePath: '/Users/joey/Library/Caches/ms-playwright/chromium-1223/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'
  });
  
  for (const vp of viewports) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();
    await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(outputDir, `${vp.name}.png`), fullPage: true });
    console.log(`Screenshot: ${vp.name} (${vp.width}x${vp.height})`);
    await context.close();
  }
  
  await browser.close();
  console.log('All screenshots saved to', outputDir);
})();
