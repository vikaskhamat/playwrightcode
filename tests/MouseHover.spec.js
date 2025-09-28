const {test, exxpect}= require('@playwright/test')
test('Mouse Hover',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const pointMe = await page.locator(".dropbtn");
    const mobile = await page.locator("//a[text()='Mobiles']");

    //Mouse Hover
  await pointMe.hover();
  await mobile.hover();
  //await mobile.click(); // perform on click action on mobile element
  await page.waitForTimeout(5000);


})