const {test,expect}=require('@playwright/test')
const { TIMEOUT } = require('dns')

test('Assertion test',async({page})=>{
//Open App URl
await page.goto('https://demo.nopcommerce.com/register')
//page has title
await expect(page).toHaveURL('https://demo.nopcommerce.com/register')

// Element is visible

const logoElement = await page.locator('.header-logo')
await expect(logoElement).toBeVisible()
// Element is Enabled

const EleEnabled  = await page.locator('#small-searchterms')
await expect(EleEnabled).toBeEnabled()

// radio button checked

const male = await page.locator('#gender-male')
await male.click()//select radio button
await expect(male).toBeChecked()

// check box arecheck or not
const newsletterChk = await page.locator('#Newsletter')
await expect(newsletterChk).toBeChecked()

// Element has Attribute
const registerBtn= await page.locator('#register-button')
await expect(registerBtn).toHaveAttribute('type','submit')


// Element Matches text 
//1 - ToHaveText
//const text = await page.waitForSelector (locator('#page-title h1',{TIMEOUT:5000}))

/*const title = page.locator('#page-title h1');
await title.waitFor({timeout: 9000}); // Waits for the element to appear
const text = await title.textContent(); // Gets the text of the element

// const text = await page.locator('#page-title h1').waitFor({ timeout: 5000 });
//await expect(text).toHaveText('Register')*/
//2 -toContaintext

//await expect( await page.locator('#page-title h1')).toContainText('Reg')
//await expect(page.locator('#page-title h1')).toContainText('Reg');
//3 ToHaveValue
const email = await page.locator('#Email')
await email.fill('vikas@gmail.com')
await expect(email).toHaveValue('vikas@gmail.com')

// list of element length



})

