const{test,expect}=require('@playwright/test')

test('input box',async({page})=>{
await page.goto("https://demo.nopcommerce.com/register");
await expect (await page.locator("//input[@id='FirstName']")).toBeVisible();
await expect(await page.locator('#FirstName')).toBeEmpty();
await expect(await page.locator('#FirstName')).toBeEditable();
await expect(await page.locator('#FirstName')).toBeEnabled();

await page.locator('#FirstName').fill('vikas')
 //await page.fill("//input[@id='FirstName']",'vikas');//second approch
await page.waitForTimeout(5000);// pausing script 5 seconde



})