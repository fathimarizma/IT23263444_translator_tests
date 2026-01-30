import { test, expect } from '@playwright/test';

const URL = 'https://swifttranslator.com/singlish-to-sinhala';

/* ---------- Common locators (DEFINED ONCE, AT TOP) ---------- */
const inputBox = (page) =>
  page.getByPlaceholder('Input Your Singlish Text Here.');

const translateButton = (page) =>
  page.getByRole('button', { name: /translate/i });

const outputBox = (page) =>
  page.locator('#outputText');

/* ---------- Navigate once per test ---------- */
test.beforeEach(async ({ page }) => {
  await page.goto(URL, { waitUntil: 'networkidle' });
});

/* Pos_Fun_0001 – Simple daily activity sentence */
test('Pos_Fun_0001 – Simple daily activity sentence', async ({ page }) => {
  await inputBox(page).fill('mama gedhara inne');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('මම ගෙදර ඉන්නේ');
});

/* Pos_Fun_0002 – Compound sentence with reason */
test('Pos_Fun_0002 – Compound sentence with reason', async ({ page }) => {
  await inputBox(page).fill('mama gedhara yanavaa, vaessa vahina nisaa');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText(
    'මම ගෙදර යනවා, වැස්ස වැහිනා නිසා'
  );
});

/* Pos_Fun_0003 – Conditional sentence */
test('Pos_Fun_0003 – Conditional sentence', async ({ page }) => {
  await inputBox(page).fill('oyaa enna nam api yamu');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('ඔයා එන්න නම් අපි යමු');
});

/* Pos_Fun_0004 – Interrogative question */
test('Pos_Fun_0004 – Interrogative question', async ({ page }) => {
  await inputBox(page).fill('oyaalaa enavadha?');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('ඔයාලා එනවද?');
});

/* Pos_Fun_0005 – Imperative command */
test('Pos_Fun_0005 – Imperative command', async ({ page }) => {
  await inputBox(page).fill('issarahata yanna');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('ඉස්සරහට යන්න');
});

/* Pos_Fun_0006 – Negative sentence */
test('Pos_Fun_0006 – Negative sentence', async ({ page }) => {
  await inputBox(page).fill('mata eeka epaa');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('මට ඒක එපා');
});

/* Pos_Fun_0007 – Polite request */
test('Pos_Fun_0007 – Polite request', async ({ page }) => {
  await inputBox(page).fill('karuNaakara eeka poddak balanna');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('කරුණාකර ඒක පොඩ්ඩක් බලන්න');
});

/* Pos_Fun_0008 – Informal phrasing */
test('Pos_Fun_0008 – Informal phrasing', async ({ page }) => {
  await inputBox(page).fill('ehema karapan');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('එහෙම කරපන්');
});

/* Pos_Fun_0009 – Repeated words emphasis */
test('Pos_Fun_0009 – Repeated words emphasis', async ({ page }) => {
  await inputBox(page).fill('hari hari hondai');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('හරි හරි හොඳයි');
});

/* Pos_Fun_0010 – Past tense */
test('Pos_Fun_0010 – Past tense', async ({ page }) => {
  await inputBox(page).fill('mama iiyee gedhara giyaa');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('මම ඊයේ ගෙදර ගියා');
});

/* Pos_Fun_0011 – Present tense */
test('Pos_Fun_0011 – Present tense', async ({ page }) => {
  await inputBox(page).fill('mama dhaen vaeda karanavaa');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('මම දැන් වැඩ කරනවා');
});

/* Pos_Fun_0012 – Future tense */
test('Pos_Fun_0012 – Future tense', async ({ page }) => {
  await inputBox(page).fill('api iiLaGa sathiyee gedhara yamu');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('අපි ඉදිරි සතියේ ගෙදර යමු');
});

/* Pos_Fun_0013 – Joined words */
test('Pos_Fun_0013 – Joined words', async ({ page }) => {
  await inputBox(page).fill('mamagedharayanavaa');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('මම ගෙදර යනවා');
});

/* Pos_Fun_0014 – Mixed Singlish + English */
test('Pos_Fun_0014 – Mixed Singlish + English', async ({ page }) => {
  await inputBox(page).fill('mama office yanna kalin email ekak yawannam');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText(
    'මම office යන්න කලින් email එකක් යවන්නම්'
  );
});

/* Pos_Fun_0015 – Place name */
test('Pos_Fun_0015 – Place name', async ({ page }) => {
  await inputBox(page).fill('api Kandy valata trip ekak yamu');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('අපි Kandy වලට trip එකක් යමු');
});

/* Pos_Fun_0016 – Abbreviation */
test('Pos_Fun_0016 – Abbreviation', async ({ page }) => {
  await inputBox(page).fill('mage ID eka denna');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('මගේ ID එක දෙන්න');
});

/* Pos_Fun_0017 – Punctuation */
test('Pos_Fun_0017 – Punctuation', async ({ page }) => {
  await inputBox(page).fill('hari hondai!');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('හරි හොඳයි!');
});

/* Pos_Fun_0018 – Currency */
test('Pos_Fun_0018 – Currency', async ({ page }) => {
  await inputBox(page).fill('Rs. 2500 thiyenavaa');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('Rs. 2500 තියෙනවා');
});

/* Pos_Fun_0019 – Time format */
test('Pos_Fun_0019 – Time format', async ({ page }) => {
  await inputBox(page).fill('mama 7.30 AM enavaa');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('මම 7.30 AM එනවා');
});

/* Pos_Fun_0020 – Multiple spaces */
test('Pos_Fun_0020 – Multiple spaces', async ({ page }) => {
  await inputBox(page).fill('mama    gedhara    yanavaa');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('මම ගෙදර යනවා');
});

/* Pos_Fun_0021 – Multi-line input */
test('Pos_Fun_0021 – Multi-line input', async ({ page }) => {
  await inputBox(page).fill('mama gedhara yanavaa\napi passe kathaa karamu');
  await translateButton(page).click();
  await expect(outputBox(page)).toContainText('මම ගෙදර යනවා');
});

/* Pos_Fun_0022 – Slang expression */
test('Pos_Fun_0022 – Slang expression', async ({ page }) => {
  await inputBox(page).fill('ela wadak');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('එළ වැඩක්');
});

/* Pos_Fun_0023 – Plural pronoun */
test('Pos_Fun_0023 – Plural pronoun', async ({ page }) => {
  await inputBox(page).fill('eyaalaa enavaa');
  await translateButton(page).click();
  await expect(outputBox(page)).toHaveText('එයාලා එනවා');
});
