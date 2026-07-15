import {test, expect} from'@playwright/test';
test('this is file upload or doenload', async({page})=>
{
   await  page.goto('https://thetestdata.com/sample-text-file-download.php');
   await page.waitForTimeout(4000);

    const doaealdpromise= page.waitForEvent('download');
   const filedoenlaod = await page.locator("//a[@download='Thetestdata_Text_5KB.zip']");
  await filedoenlaod.scrollIntoViewIfNeeded();
  await filedoenlaod.click();
    const doenloadfile= await doaealdpromise;
await doenloadfile.saveAs(`download/${doenloadfile.suggestedFilename()}`);
console.log(doenloadfile.suggestedFilename());


})
test('this is file uploadfile or doenloadfile', async({page})=>
{
   await  page.goto('https://thetestdata.com/sample-text-file-download.php');
   await page.waitForTimeout(4000);

  //  const doaealdpromise= page.waitForEvent('download');
  // const filedoenlaod = await page.locator("//a[@download='Thetestdata_Text_5KB.zip']");
 // await filedoenlaod.scrollIntoViewIfNeeded();
  //await filedoenlaod.click();
   // const doenloadfile= await doaealdpromise;
 const [filedownload]= await  Promise.all([
    page.waitForEvent('download'),
    page.locator("//a[@download='Thetestdata_Text_5KB.zip']").click(),


   ])
 await filedownload.saveAs(`download/abc${Date.now()}.zip`);

})
test.only('this is file upload method', async({page})=>
{
   await  page.goto('https://practice.expandtesting.com/upload');
   
await page.locator('//input[@type="file" and @data-testid="file-input"]').setInputFiles("C://Users//sktaj//Downloads//simple.txt");
await page.locator('//input[@data-testid="file-input"]').click();
await page.waitForTimeout(4000);
})