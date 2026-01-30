import { test, expect } from '@playwright/test';

const URL = 'https://swifttranslator.com/singlish-to-sinhala';

// Single beforeEach hook
test.beforeEach(async ({ page }) => {
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForSelector('#inputText'); // wait for input box to be ready
});

test('Neg_Fun_0001 – Excessive joined words', async ({ page }) => {
  await page.fill('#inputText', 'matapodinudhavvakpuluvandha');
  await page.click('#translateBtn');
  await expect(page.locator('#outputText')).not.toBeEmpty();
});

test('Neg_Fun_0002 – Heavy slang', async ({ page }) => {
  await page.fill('#inputText', 'ela machan supiri wadak');
  await page.click('#translateBtn');
  await expect(page.locator('#outputText')).not.toContainText('එළ');
});

test('Neg_Fun_0003 – Symbols in text', async ({ page }) => {
  await page.fill('#inputText', 'mama @@ gedhara ## yanavaa');
  await page.click('#translateBtn');
  await expect(page.locator('#outputText')).not.toContainText('ගෙදර');
});

test('Neg_Fun_0004 – Random casing', async ({ page }) => {
  await page.fill('#inputText', 'MaMa GeDhArA YaNaVaA');
  await page.click('#translateBtn');
  await expect(page.locator('#outputText')).not.toBeEmpty();
});

test('Neg_Fun_0005 – Incomplete sentence', async ({ page }) => {
  await page.fill('#inputText', 'mama gedhara');
  await page.click('#translateBtn');
  await expect(page.locator('#outputText')).not.toContainText('යනවා');
});

test('Neg_Fun_0006 – Numbers in words', async ({ page }) => {
  await page.fill('#inputText', 'mama 2n gedhara yanavaa');
  await page.click('#translateBtn');
  await expect(page.locator('#outputText')).not.toContainText('ගෙදර');
});

test('Neg_Fun_0007 – Noisy long input', async ({ page }) => {
  await page.fill('#inputText', 'ela @@ machan ### gedhara yanavaa ???');
  await page.click('#translateBtn');
  await expect(page.locator('#outputText')).not.toBeEmpty();
});

test('Neg_Fun_0008 – Excess punctuation', async ({ page }) => {
  await page.fill('#inputText', 'mama gedhara yanavaa???!!!');
  await page.click('#translateBtn');
  await expect(page.locator('#outputText')).not.toBeEmpty();
});

test('Neg_Fun_0009 – Excess spacing', async ({ page }) => {
  await page.fill('#inputText', 'mama      gedhara      yanavaa');
  await page.click('#translateBtn');
  await expect(page.locator('#outputText')).not.toBeEmpty();
});

test('Neg_Fun_0010 – Line breaks', async ({ page }) => {
  await page.fill('#inputText', 'mama gedhara\nyanavaa');
  await page.click('#translateBtn');
  await expect(page.locator('#outputText')).not.toBeEmpty();
});
