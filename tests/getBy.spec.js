import {test, expect} from '@playwright/test';
test('this is getBymathods', async({page}) =>
{
    await page.goto('https://selectorshub.com/xpath-practice-page/')
  //  await page.getByText('Open Modal').click();
    await page.getByPlaceholder('Enter email').fill('tajniha98@gmail.com')
   

})
