
const { test, expect } = require('@playwright/test')
test('Login and wait for dashboard', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  // Wait until flash message is visible
  await page.locator('#flash').waitFor({ state: 'visible', timeout: 10000 }); // use wait for single element
await page.waitForTimeout(5000)
});
test.only('Login with extended timeout', async ({ page }) => {
  test.setTimeout(60000); // 60s timeout only for this test

  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');

  await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
});
