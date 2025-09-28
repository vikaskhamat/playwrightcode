const{test,expect}=require('@playwright/test')

test('Soft Assertion',async({page})=>{

    await page.goto("https://demo.nopcommerce.com/register")
 // hard assert
    // await expect(page).toHaveTitle('nopCommerce demo store. Register')
    // await expect(page).toHaveURL('https://demo.nopcommerce.com/register')
    // await expect(page.locator("[class='page-title'] h1")).toBeVisible()

// soft Assert
    await expect.soft(page).toHaveTitle('nopCommerce demo store. Register')
    await expect.soft(page).toHaveURL('https://demo.nopcommerce.com/register')
    await expect.soft(page.locator("[class='page-title'] h1")).toBeVisible()



})