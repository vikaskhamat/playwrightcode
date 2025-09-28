const { test, expect, chromium } = require('@playwright/test')

test('window handle', async () => {

    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1 = await context.newPage() // this one seprate page
    const page2 = await context.newPage()// this one is seprate page
    const allPages = context.pages()

    console.log("no of pages are created" + allPages.length)

    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page1).toHaveTitle("OrangeHRM")

    await page2.goto("https://www.orangehrm.com/")
    await expect(page2).toHaveTitle("Human Resources Management Software | HRMS | OrangeHRM");


    //await page2.waitForTimeout(5000);




})