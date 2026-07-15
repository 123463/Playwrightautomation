import {test, expect} from '@playwright/test';
test('this is Iframe', async({page})=>{
    await page.goto('https://www.hyrtutorials.com/p/frames-practice.html');
   const iframe = await page.frameLocator('//iframe[@id="frm1"]');
   await page.waitForTimeout(5000);

   await iframe.locator('//select[@id="selectnav1"]').selectOption({index : 5});
await page.waitForTimeout(5000);
 //nestedframes
   const iframe2 = await page.frameLocator('//iframe[@id="frm1"]').frameLocator("frm2");
// how to get all the farmes in frames
//page.farmes==>length
//const spacecount= page.frames().length;


})