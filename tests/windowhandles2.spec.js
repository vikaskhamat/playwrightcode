const { test, expect, chromium } = require('@playwright/test')

test('window handle', async () => {

    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1 = await context.newPage() // this one seprate page
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page1).toHaveTitle("OrangeHRM")

    const pagePromise = context.waitForEvent('page')
    await page1.locator("[href='http://www.orangehrm.com']").click();
    const newPage = await pagePromise;
    await expect(newPage).toHaveTitle("Human Resources Management Software | HRMS | OrangeHRM");
    await page1.waitForTimeout(3000)
    await newPage.waitForTimeout(3000);

    //await page2.waitForTimeout(5000);




})