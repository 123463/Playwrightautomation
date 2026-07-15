import {test, expect} from'@playwright/test';
test('this is  alerts handlers',async({page})=>
{
    await page.goto('https://www.selenium.dev/selenium/web/alerts.html#');
                await page.waitForTimeout(5000);


    await page.on('dialog', async (dialog) =>
    {

        console.log(dialog.message());
       // console.log(dialog.type());
       await dialog.accept();
                              //     await page.waitForTimeout(5000);

    })

            await page.locator("//a[@id='alert']").click();

            


});
test.skip('this is  alerts  confirm handlers',async({page})=>
{
    await page.goto('https://www.selenium.dev/selenium/web/alerts.html#');
                await page.waitForTimeout(5000);


    await page.on('dialog', async (dialogconf) =>
    {

        console.log(dialogconf.message());
       // console.log(dialog.type());
       await dialogconf.dismiss();
                              //     await page.waitForTimeout(5000);

    })

            await page.locator("//a[@id='confirm']").click();

            


});

test.only('this is  alerts  prompt handlers',async({page})=>
{
    await page.goto('https://www.selenium.dev/selenium/web/alerts.html#');
                await page.waitForTimeout(5000);


    await page.on('dialog', async (dialogconf) =>
    {

        console.log(dialogconf.message());
       // console.log(dialog.type());
       await dialogconf.accept("this is alert text");
                              //     await page.waitForTimeout(5000);

    })

            await page.locator("//a[@id='prompt']").click();

            


});
