
const{test,expect}=require('@playwright/test')

test('Retry my test', async ({ page }) => {
  
await page.goto("https://facebook.com")

})
