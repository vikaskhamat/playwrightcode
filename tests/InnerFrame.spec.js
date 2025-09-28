const{test,expect}=require('@playwright/test')

test('InnerFrame',async({page})=>{

await page.goto('https://ui.vision/demo/webtest/frames/');

const allafram = page.frames();
console.log("number of frames : ",allafram.length);

const framm3 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})
framm3.locator("[name='mytext3']").fill('Welcome');

//insted frame or child frame

const childframe = await framm3.childFrames();
await childframe[0].locator("div[id='i6']").check()

await page.waitForTimeout(5000);

framm3.locator("[name='mytext3']").clear(); //return to parent frame and clear the input box


await page.waitForTimeout(5000);

})