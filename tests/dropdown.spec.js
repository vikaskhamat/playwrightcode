const { test, expect } = require('@playwright/test')
test('DropDown', async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    // await page.locator("#country").selectOption({label:'India'});  //lable visible text
    await page.locator('#country').selectOption('India') // visible text
    await page.locator('#country').selectOption({ value: 'uk' })  // by using value
    await page.locator('#country').selectOption({ index: 1 }) // by using index

    await page.selectOption("#country", 'India') // by text

    // Assrtion 
    // check number of option in dropdown

    //  const options = await page.locator('#country option')
    //  await expect(options).toHaveCount(10)

    // check number of option in dropdown

    const options = await page.$$('#country option')
    //console.log("Number of options:",options.length) // print in console only number 10
    await expect(options.length).toBe(10);


    //3 check preseence of value in the dropdown - approch 1 
    const content = await page.locator('#country').textContent();
    await expect(content.includes('India')).toBeTruthy();

    //4 check preseence of value in the dropdown - approch 2 using looping statement

    const options1 = await page.$$('#country option')
    let status = false;
    for (const option of options1) {
        //console.log(await option.textContent())
        let value = await option.textContent();
        if (value.includes('France')) {
            status = true;
            break;
        }
    }

    expect(status).toBeTruthy();

    await page.waitForTimeout(5000);
})