import { test, expect } from '@playwright/test';
import { Login } from '../../pages/SampleApp/Login';
import { loginData } from '../../utils/loginData';

test.describe('Sample App Login Tests', () => {

let loginPage: Login;

  test.beforeEach(async ({ page }) => {
    loginPage = new Login(page);
    await loginPage.navigate();
  });

  test('Valid login should show welcome message', async () => {
    await loginPage.login(
  loginData.validUser.username,
  loginData.validUser.password
);
    await expect(loginPage.getStatusMessage()).toContainText('Welcome');
    await expect(loginPage.getStatusMessage()).toBeVisible();
  });

  test('Invalid login should show error message', async () => {
    await loginPage.login('radhika', 'wrong');
    await expect(loginPage.getStatusMessage()).toContainText('Invalid');
  });

  test('User should be able to logout', async () => {
    await loginPage.login(
  loginData.validUser.username,
  loginData.validUser.password
);
    await loginPage.logout();
    await expect(loginPage.getStatusMessage()).toContainText('logged out');
  });

test('Login with empty fields should show error', async () => {

  await loginPage.clickLogin();

  await expect(loginPage.getStatusMessage()).toBeVisible();
  await expect(loginPage.getStatusMessage()).toContainText('Invalid');

});

test('Login with only username should show error', async () => {

  await loginPage.enterUsername('radhika');
  await loginPage.clickLogin();

  await expect(loginPage.getStatusMessage()).toBeVisible();
  await expect(loginPage.getStatusMessage()).toContainText('Invalid');

});

});