const{test,expect}=require('@playwright/test')

test('Radio Button',async({page})=>{

    await page.goto("https://demo.nopcommerce.com/register");

await page.locator("#gender-male").check();
//await page.check("#gender-male");//another aproch

await expect(await page.locator("#gender-male")).toBeChecked()
await expect(await page.locator("#gender-male").isChecked()).toBeTruthy(); // button is checked


await expect(await page.locator("#gender-female").isChecked()).toBeFalsy();// its return true becouse the button is not checked


})