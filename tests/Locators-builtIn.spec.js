import { test,expect } from "@playwright/test"

test('BuiltIn-locators',async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

     const logo = await page.getByAltText('company-branding') // page.getByAltText() - To locate an element usualy image ,by its text alternative
     await expect(logo).toBeVisible();
     
     //page.getByPlaceholder() - To locate an input by placeholder
     await page.getByPlaceholder('Username').fill('Admin')
     await page.getByPlaceholder('Password').fill('admin123')

     //page.getByRole
     await page.getByRole('button',{type: 'submit'}).click();
    
     const name = await page.locator('//p[@class="oxd-userdropdown-name"]').textContent() // store text in  name variable 
    //page.getByText
     await expect(await page.getByText(name)).toBeVisible(); // pass name here 

})