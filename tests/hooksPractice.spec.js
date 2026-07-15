 import {test, expect} from'@playwright/test';
 
 
 test.describe('this is Hook practice',()=>
 {
    test.beforeAll(async ()=>
    {
            console.log("this is beforeall block")

    });
    test.beforeEach(async ()=>
    {
            console.log("this is beforeeach block")

    });
test('this is firsttestblocl', async ({page})=>
{ 
    console.log("this is first block")

});
test('this is second test block', async ()=>
{
console.log("this is second block")
});

    test.afterEach(async ()=>
    {
            console.log("this is aftereach block")

    });
    
    test.afterAll(async ()=>
    {
            console.log("this is afterall block")

    });
    


 });














