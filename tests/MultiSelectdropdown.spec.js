const{test,expect}=require('@playwright/test')
test('Multi Select drop Down',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.selectOption('#colors',['Blue','Red','Yellow']);

    //Assertion

    const options = await page.locator('#colors option');
    await expect(options).toHaveCount(7);

    //2 check number of option in dropdown using js Array

    const options1= await page.$$('#colors option');
   // await expect (options1).toHaveCount(7); //Error: toHaveCount can be only used with Locator object

    console.log('number of option : ',options1.length);
    await expect(options1.length).toBe(7);


// 3 check presence of value in the dropdown 

const content = await page.locator('#colors').textContent()
await expect(content.includes('Blue')).toBeTruthy();

})