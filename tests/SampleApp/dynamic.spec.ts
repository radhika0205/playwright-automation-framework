import { test, expect } from '@playwright/test';
import { DynamicPage } from '../../pages/SampleApp/DynamicPage';

test('Click dynamic button', async ({ page }) => {

  const dynamicPage = new DynamicPage(page);

  await dynamicPage.navigate();
  await dynamicPage.clickDynamicButton();

  await expect(page).toBeTruthy(); // basic validation
});