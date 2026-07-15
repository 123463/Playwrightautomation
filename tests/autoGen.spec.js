import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('admin');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Username' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Username' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Username' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Username' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Username' }).press('ArrowDown');
  await page.getByRole('textbox', { name: 'Username' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Username' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Username' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Username' }).press('ArrowLeft');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).dblclick();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('Admin');
  await page.getByText('-- Select --').first().click();
  await page.getByRole('option', { name: 'Admin' }).click();
  await page.getByRole('button', { name: 'Search' }).click();
});