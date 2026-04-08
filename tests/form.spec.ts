import { test, expect } from '@playwright/test';

test('submit form with valid data', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  await page.fill('#userName', 'Radhika');
  await page.fill('#userEmail', 'radhika@test.com');
  await page.fill('#currentAddress', 'Sydney');
  await page.fill('#permanentAddress', 'India');

  await page.click('#submit');

  await expect(page.locator('#output')).toContainText('Radhika');
});

test('submit with the empty fields', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  await page.fill('#userName', '');
  await page.fill('#userEmail', '');
  await page.fill('#currentAddress', '');
  await page.fill('#permanentAddress', '');

  await page.click('#submit');

  await expect(page.locator('#output')).toContainText('');
});

test('invalid email validation', async ({ page }) => {
  await page.goto('https://demoqa.com/text-box');

  // Fill valid name
  await page.fill('#userName', 'Radhika');

  // Fill INVALID email
  await page.fill('#userEmail', 'radhika@test');

  // Click submit
  await page.click('#submit');

  // Verify email field is marked invalid
  const emailField = page.locator('#userEmail');

  await expect(emailField).toHaveClass(/field-error/);
});