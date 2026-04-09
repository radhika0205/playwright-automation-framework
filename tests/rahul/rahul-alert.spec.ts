import { test } from '@playwright/test';

test('handle alert', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

  // Handle alert popup
  page.on('dialog', async dialog => {
    console.log('Alert message:', dialog.message());
    await dialog.accept();
  });

  // Enter name
  await page.locator('#name').fill('Radhika');

  // Click alert button
  await page.getByRole('button', { name: 'Alert' }).click();
});