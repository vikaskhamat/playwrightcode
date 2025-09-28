import { test,expect } from "@playwright/test";

test('getByRole',async({page})=>{

page.goto("https://www.booking.com/");

const search = await page.getByLabel('Where are you going?'); // use here lable locators
await search.click();
//await page.getByLabel('Where are you going?').fill('Hyderabad');
const city = await page.getByText('Hyderabad');
await city.click();

await page.waitForTimeout(5000)
//await page.getByRole('button', { name: 'Sign in' }).click();
})

//aria-label="Where are you going?"await page.getByLabel('User Name').fill('John');