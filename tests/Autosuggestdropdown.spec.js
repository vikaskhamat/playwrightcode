const{test,expect}=require('@playwright/test')
test('Auto Suggest drop down',async({page})=>{

    await page.goto("https://www.redbus.in/");
   await page.locator("(//div[@role='button'])[1]").click();
    await page.locator("#srcDest").fill('Pu');
 await page.waitForTimeout(5000)
    await page.waitForSelector("//div[@class='listHeader___40b031']");

    const cityFrom = await page.$$("//div[@class='listHeader___40b031']")
    for(let option of cityFrom)
    {
        const value = await option .textContent();
        console.log(value);

        if(value.includes('Puducherry'))
        {
            await option.click();
            break;
        }
    }
// allow pasting - on console in dom
    //setTimeout(() => { debugger }, 9000)
////div[@class="listHeader___40b031"]

    await page.waitForTimeout(9000);

})