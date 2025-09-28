const { test, expect } = require("@playwright/test")

test('Alert with OK', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    //Enabling alert handle 
    /*   page.on('dialog', async dialog => {
           expect(dialog.type()).toContain('alert')
           expect(dialog.message()).toContain("I am an alert box!")
           await page.waitForTimeout(5000)
           await dialog.accept();
       })
   
       await page.click('#alertBtn')
       
       await page.waitForTimeout(9000);
   
   */
    //handle cancel enevnt using dismiss()

    /*
    page.on('dialog',async dialog => {
        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('Press a button!');
        await page.waitForTimeout(3000);
        await dialog.dismiss();

    })

    await page.click('#confirmBtn');
    await page.waitForTimeout(5000);

    */

    //Enabling dialog window handler  // there is an Input field 


    page.on('dialog', async dialog => {

        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('Please enter your name:');
        expect(dialog.defaultValue()).toContain('Harry Potter')
            await page.waitForTimeout(5000)

        await dialog.accept('John')
                    await page.waitForTimeout(5000)

    })

    await page.click('#promptBtn');
    await expect (page.locator('#demo')).toHaveText('Hello John! How are you today?');

    await page.waitForTimeout(5000)


})