const { test, expect } = require('@playwright/test')

    const LoginData = Array(10).fill({ Username: 'Test', password: 'password' });

    for (let i = 0; i < LoginData.length; i++) {
        test(`Login Attempt #${i + 1}`, async ({ page }) => {
            await page.goto("https://test-app.aikinz.com/accounts/login/?next=/");
            await page.fill('#id_login', LoginData[i].Username);
            await page.fill('#id_password', LoginData[i].password);
            await page.locator("//button[@type='submit']").click();

        });
    }
