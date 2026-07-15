import {test, expect} from '@playwright/test';

test.beforeEach('this is base test', async({page}) =>
{
 console.log('this is base test before each bleock');
});
test.afterEach('this is base test', async({page}) =>
{
 console.log('this is base test after each bleock')
});

export {test, expect} ;