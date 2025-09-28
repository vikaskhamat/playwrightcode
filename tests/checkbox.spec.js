const{test,expect}=require('@playwright/test')

test('check box',async({page})=>{

        await page.goto("https://demo.nopcommerce.com/register");
        await page.locator("#Newsletter").uncheck();


        await page.waitForTimeout(9000)

        await page.locator("#Newsletter").check();
        expect(await page.locator("#Newsletter")).toBeChecked()
                expect(await page.locator("#Newsletter").isChecked()).toBeTruthy() //return true


         await page.waitForTimeout(9000)


})