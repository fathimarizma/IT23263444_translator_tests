test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:3000');
});



import { test, expect } from '@playwright/test';

test('Pos_UI_0001 – Output clears when input is cleared', async ({ page }) => {
  await page.goto('https://swifttranslator.com/singlish-to-sinhala');

  await page.fill('#inputText', 'api heta gedhara yamu');
  await page.click('#translateBtn');

  await page.fill('#inputText', '');
  await expect(page.locator('#outputText')).toHaveText('');
});
