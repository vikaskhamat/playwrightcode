const {test,expect}=require('@playwright/test');
test('LocateMultipleElement',async({page})=>{
    await page.goto('https://www.demoblaze.com/index.html')
    
    /*const links = await page.$$('a'); // get alllink text

    for(const link of links)
    {
        const linktext = await link.textContent();
        console.log(linktext);
    }*/
 
        // get all product 

        await page.waitForSelector("//div[@id='tbodyid']//div//h4/a"); // its optional statement if element is not get 
        const products = await page.$$("//div[@id='tbodyid']//div//h4/a")
        for(const product of products)
        {
         const productName = await product.textContent();
            console.log("Dispalayed product = " + productName)
        }

})