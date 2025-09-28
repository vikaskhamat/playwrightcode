const { test, expect } = require('@playwright/test');
const excel = require('xlsx');

// Read Excel file
const workbook = excel.readFile('D:\\playwright\\testData\\testData.xlsx');
const worksheet = workbook.Sheets['Sheet1'];

// Convert Excel data to JSON
const users = excel.utils.sheet_to_json(worksheet);

for (const user of users) {
  test(`Login test for ${user.index}`, async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    await page.fill('#username', user.username);
    await page.fill('#password', user.password);
    await page.click('button[type="submit"]');

    if (user.username === 'tomsmith' && user.password === 'SuperSecretPassword!') {
      await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
    } else {
      await expect(page.locator('#flash')).toContainText('Your username is invalid!' /* or invalid password */);
    }
  });
}
