import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage();
await p.setViewportSize({ width: 430, height: 932 });
await p.goto('http://localhost:3001/spel/swipe-right-to-die', { waitUntil: 'networkidle' });
await p.screenshot({ path: 'C:/Temp/bg1-lockscreen.png' });
console.log('1: lockscreen wallpaper');

for (const d of ['0','5','0','4']) {
  await p.locator('button').filter({ hasText: new RegExp(`^${d}$`) }).first().click();
  await p.waitForTimeout(120);
}
await p.locator('button', { hasText: 'Start het onderzoek' }).click();
await p.waitForTimeout(400);
await p.screenshot({ path: 'C:/Temp/bg2-homescreen.png' });
console.log('2: homescreen wallpaper');

// open Maps (round 2 unlocked, so skip forward)
// Open Recherche first to complete rounds
await p.locator('button').filter({ hasText: /🔍/ }).first().click();
await p.waitForTimeout(500);
await p.screenshot({ path: 'C:/Temp/bg3-recherche-r3.png' });
console.log('3: recherche deelvragen');

await b.close();
