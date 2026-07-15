import {test, expect} from '@playwright/test';

// test('this is new dynamic dropdown', async({page}) =>
// {
//     await page.goto('https://vinothqaacademy.com/drop-down/')
//     await page.locator('//span[text()="Choose an Account"]').click()
//     const options = await page.locator('.select2-results__option').allTextContents();
//    // console.log(options);
//    await page.locator('.select2-results__option').filter({ hasText: '8400143 Bal - $10,453.84' }).click();
//   await page.waitForTimeout(2000);`
    

// });
test('this is getbyrole', async({page}) =>
{
    await page.goto('https://selectorshub.com/xpath-practice-page/')
   // await page.locator('//span[text()="Choose an Account"]').click()
    //const options = await page.locator('.select2-results__option').allTextContents();
  // await page.getByRole('button',{name:"submit"}).click();
    // await page.getByRole('link',{name:"Learning Hub"}).click();
    //  const dynamicdro=  await page.locator('//select[@id="cars"]')
    //  await dynamicdro.scrollIntoViewIfNeeded();
    //  await dynamicdro.selectOption({value: 'opel'});
   // await page.waitForTimeout(2000);
    // await dynamicdro.click();
//  await dynamicdro.getByText("Opel").click();
// await page.waitForTimeout(2000);
  //checkbox 
     // const checkin=  await page.locator("//input[@type="checkbox" and @id="ohrmList_chkSelectRecord_16" and @name="chkSelectRow[]']")
     //await checkin.scrollIntoViewIfNeeded();
    //  await page.getByRole('checkbox').nth(2).check();
    //  await page.waitForTimeout(2000);
    const username='Garry.White';
     const table1= await page.getByRole('row').filter({hasText: username})
     await table1.getByRole("checkbox").check();
     await page.waitForTimeout(2000);
     
});