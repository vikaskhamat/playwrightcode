const { test, expect } = require('@playwright/test');

// Different data sets
const users = [
    { username: "Alice", password: "Alice@123" },
    { username: "Bob", password: "Bob@456" },
    { username: "don", password: "Charlie@789" }
];

for (const user of users) {
    test(`Login test for ${user.username}`, async ({ page }) => {
        await page.goto("https://test-app.aikinz.com/accounts/login/?next=/");

        await page.fill('#id_login', user.username);
        await page.fill('#id_password', user.password);
        await page.click('#Secure login');

        // Assertion example: check if welcome message contains username
        //await expect(page.locator('#welcome')).toContainText(user.username);
    });
}
