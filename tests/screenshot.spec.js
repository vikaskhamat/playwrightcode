import { test, expect } from '@playwright/test'

test('Screen Shot full page',async function({page}){

    await page.goto('https://booking.com')
    //await page.screenshot({path:'loginpage.png',fullPage:true}); // capture full page 

    await page.screenshot({path:'D:/playwright/tests/ScreenShot/login2.png'})
})