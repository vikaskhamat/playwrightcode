
const { test, expect } = require('@playwright/test')

test('HRM Test Login', async function ({ page }) {  // main function

    await login(page, "Admin", "admin123")
})

async function login(page, usernamre, password) {  // create one login function 
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    const usern = await page.getByPlaceholder('Username');
    await usern.fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')

    await page.locator("[type='submit']").click();

    const dashboard = await page.getByText('sowjanya gari');
    await expect(dashboard).toHaveText('sowjanya gar');

    await page.waitForTimeout(5000);

}