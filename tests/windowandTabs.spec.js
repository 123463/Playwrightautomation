import {test, expect,browser} from '@playwright/test';
test('this is window handlers and tabs', async({page}) =>
{
   const [response] = await Promise.all([
     await page.goto('https://selectorshub.com/xpath-practice-page/'),
     // await page.locator('//textarea[@title="Search"]').fill('india'),
      //await page.locator('//button//*[local-name()="svg"]').click()
    
    ])

    console.log(response)
});

test.only('this is multiple window handlesrs', async({browser})=>
{
  const whandles= await browser.newContext();
  const page= await whandles.newPage();
  await page.goto('https://demo.automationtesting.in/Windows.html')
//  const scrol= await page.locator("(//button[normalize-space()='click'])[1]");
  // await scrol.click();
  await page.waitForTimeout(2000)

 const [stab]= await Promise.all([

      whandles.waitForEvent('page'),
    page.locator("(//button[normalize-space()='click'])[1]").click(),
          page.waitForTimeout(2000)


     ]);
      await stab.locator('//*[@id="main_navbar"]/ul/li[2]/a/span').click();
             await stab.waitForTimeout(2000)
           // await stab.close();
           await page.bringToFront();
            await page.waitForTimeout(2000)
          await stab.bringToFront(); 
          await page.waitForTimeout(2000)


});