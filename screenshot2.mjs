import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage();
await p.setViewportSize({ width: 430, height: 932 });
await p.goto('http://localhost:3001/spel/swipe-right-to-die', { waitUntil: 'networkidle' });
await p.screenshot({ path: 'C:/Temp/pin1-lockscreen.png' });
console.log('1: lockscreen met PIN pad');

// type PIN 0504 — digit buttons on the keypad
for (const d of ['0','5','0','4']) {
  await p.locator('button').filter({ hasText: new RegExp(`^${d}$`) }).first().click();
  await p.waitForTimeout(150);
}
await p.waitForTimeout(600);
await p.screenshot({ path: 'C:/Temp/pin2-welkom.png' });
console.log('2: welkom scherm (politie briefing)');

await p.locator('button', { hasText: 'Start het onderzoek' }).click();
await p.waitForTimeout(400);
await p.screenshot({ path: 'C:/Temp/pin3-home.png' });
console.log('3: home screen');

await b.close();
