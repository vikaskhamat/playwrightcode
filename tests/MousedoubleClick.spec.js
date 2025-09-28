const{test,expect}=require('@playwright/test')
test ('Mouse Double click',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    // await page.locator("[ondblclick='myFunction1()']").dblclick(); // single line
    const copytext = await page.locator("[ondblclick='myFunction1()']"); // get element and store one variable & then perform action
    await copytext.dblclick();

   const f2 = await page.locator("#field2")
   await expect(f2).toHaveValue("Hello World!"); // verify the value is correct or not 

    await page.waitForTimeout(5000);
})