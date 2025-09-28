import{test,expect} from '@playwright/test'
test('locatores',async({page})=>{

    await page.goto('https://www.demoblaze.com/index.html')

    //Click on login button
   // await page.locator('id=login2').click()

    await page.click('id=login2')

    //Provide locatores CSS

   // await page.locator('id=loginusername').fill('pavanol')
    //await page.fill('id=loginusername','pavanol')
    await page.type('#loginusername','pavanol')

    // provide a password

   // await page.locator("input[id='loginpassword']").fill('test@123') // one approch
    await page.fill("input[id='loginpassword']",'test@123')

    // click on login button

    await page.click("button[onclick='logIn()']")

     const logoutlink = await page.locator('a[id="logout2"]')
     await expect(logoutlink).toBeVisible();

     await page.close()
})