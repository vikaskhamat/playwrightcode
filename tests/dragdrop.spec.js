const{test,expect}=require('@playwright/test')
test('Drag & Drop',async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

const sourseEle = await page.locator("#draggable") // source path element
const destinationEle = await page.locator("#droppable") //destination element path

await sourseEle.hover()
await page.mouse.down()

await destinationEle.hover();
await page.mouse.up();

await page.waitForTimeout(5000);



})