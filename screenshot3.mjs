import { chromium } from 'playwright';
const b = await chromium.launch();
const p = await b.newPage();
await p.setViewportSize({ width: 430, height: 932 });
await p.goto('http://localhost:3001/spel/swipe-right-to-die', { waitUntil: 'networkidle' });

// unlock with PIN 0504
for (const d of ['0','5','0','4']) {
  await p.locator('button').filter({ hasText: new RegExp(`^${d}$`) }).first().click();
  await p.waitForTimeout(120);
}
await p.waitForTimeout(400);
// skip welkom
await p.locator('button', { hasText: 'Start het onderzoek' }).click();
await p.waitForTimeout(400);

// open Hinge
await p.locator('button').filter({ hasText: /Hinge/ }).first().click();
await p.waitForTimeout(500);
await p.screenshot({ path: 'C:/Temp/v2-hinge.png' });
console.log('1: hinge (Most Compatible badge)');

// go back, open Bumble
await p.locator('button').filter({ hasText: /terug/i }).first().click();
await p.waitForTimeout(300);
await p.locator('button').filter({ hasText: /Bumble/ }).first().click();
await p.waitForTimeout(500);
await p.screenshot({ path: 'C:/Temp/v2-bumble.png' });
console.log('2: bumble (first-move banner)');

await b.close();
