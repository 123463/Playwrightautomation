import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/login');
  await page.locator("//input[@id='username' and @name='username']").fill('practice');
  await page.locator("//input[@id='password' and @name='password']").fill('SuperSecretPassword!');
    await page.locator("//button[@id='submit-login' and @name='submit-login']").click();
    await page.context().storageState({path: "auth.json"})
});
test('has stroage state', async ({ page }) => {
  await page.goto('https://practice.expandtesting.com/secure');
    await page.waitForTimeout(4000);
});