import {test, expect} from '@playwright/test';
test('this is keyboard actions', async ({page})=>
{

    await page.goto('http://automationexercise.com')
    await page.locator("//a[@href='/login']").click();
    await page.locator('//input[@placeholder="Name" and @data-qa="signup-name"]').click();

    // await page.locator('//input[@data-qa="signup-email"]').fill('tajniha98@gmail.com')
   // await page.pause();
    await page.keyboard.press('S');
    await page.keyboard.press('T');
    
         await page.waitForTimeout(5000)

     await page.keyboard.press('Control+A');
              await page.waitForTimeout(2000)

     await page.keyboard.press('Backspace');
         await page.keyboard.type('Sk taj niha');
         

    await page.waitForTimeout(5000)
    // await page.keyboard.down('Shift');

})

test( 'this is drag and drop methods', async({page})=>
{
    await page.goto('https://practice.expandtesting.com/drag-and-drop')
    await page.locator('//div[@id="column-a"]').scrollIntoViewIfNeeded();
    await page.locator('//div[@id="column-a"]').dragTo(page.locator('//div[@id="column-b"]'))

    await page.waitForTimeout(5000)


})

test.only( 'this is mouce hover', async({page})=>
{
    await page.goto('https://automationexercise.com/login')
    await page.locator("//a[@href='/products' and contains(normalize-space(.), 'Products')]").hover();

        await page.waitForTimeout(4000)



})