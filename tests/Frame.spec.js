const{test,expect}=require('@playwright/test')

test('IFrame',async({page})=>{

await page.goto('https://ui.vision/demo/webtest/frames/');

const allafram = page.frames();
console.log("number of frames : ",allafram.length);

// approch -1 using name or url

//const fr = await page.frame('name'); // if name is present

//const frame1 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
//await frame1.fill("[name='mytext1']",'vikas')


const inputbox = await page.frameLocator("frame[src='frame_1.html']").locator("[name='mytext1']")
inputbox.fill('saniya')

await page.waitForTimeout(5000)

}) 