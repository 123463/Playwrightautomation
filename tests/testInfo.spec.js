import {test, expect} from '@playwright/test';
test('this is testInfo', async({page},testinfo )=>{


await page.goto('https://www.google.com/');

console.log(testinfo.title);
console.log(testinfo.file);
console.log(testinfo.retry);
console.log(testinfo.status);
console.log(testinfo.outputDir);
await testinfo.attach('abc',{
    body : await page.screenshot(),
    contentType : "image/png",
    
} )


})