const {test,expect}=require('@playwright/test')
test('Date Picker',async({page})=>{

await page.goto("https://testautomationpractice.blogspot.com/");

//await page.fill('input#datepicker','08/21/2025');  // directly fillthe date

//date picker

const year='2021'
const month='March'
const  day="17"


await page.click('input#datepicker') // opens calender

while(true)
{
   const currentYear = await page.locator(".ui-datepicker-year").textContent();
   const currentMonth = await page.locator(".ui-datepicker-month").textContent();

   if(currentYear==year && currentMonth==month)
   {
    break;
   }

  // await page.locator("[title='Next']").click(); // click on next button 

   await page.locator("[title='Prev']").click(); // click on previus button
}


const dates = await page.$$("//a[@class='ui-state-default']");

//date selection using loop
 //console.log(" print all days ===========================" + dates.length);

/*for(const dt of dates)
{
    if( await dt.textContent()==day)
    {
        await dt.click();
        break;
    }
}  */

// date selecting without loop

//await page.click("//a[@class='ui-state-default'][text()='24']") //put direct text

await page.click(`//a[@class='ui-state-default'][text()='${day}']`) // using varieble to put date


await page.waitForTimeout(5000);

})