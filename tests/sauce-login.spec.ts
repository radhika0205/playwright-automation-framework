import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { userData } from '../utils/testData';


let loginPage;
let inventoryPage;
let cartPage;
let checkoutPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  inventoryPage = new InventoryPage(page);
  cartPage = new CartPage(page);
  checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
});

test('login with valid user (POM)', async ({ page }) => {
  const loginPage = new LoginPage(page);


  await expect(page.locator('.title')).toHaveText('Products');
});   


test('login with invalid user', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'wrong_user');
  await page.fill('#password', 'wrong_password');

  await page.click('#login-button');

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});


test('add to cart using POM', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await inventoryPage.addBackpackToCart();

// 👉 STEP 5 ADDED HERE
  await inventoryPage.openCart();

  await expect(page.locator('.inventory_item_name')).toBeVisible();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});



test('remove item from cart using POM', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await inventoryPage.addBackpackToCart();
  await inventoryPage.openCart();

  // Verify item in cart
  await expect(cartPage.verifyProductInCart()).toHaveText('Sauce Labs Backpack');

  // Remove item
  await cartPage.removeBackpack();

  // Verify cart is empty
  await expect(cartPage.isCartEmpty()).toHaveCount(0);
});


test('complete checkout using POM', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);


  await inventoryPage.addBackpackToCart();
  await inventoryPage.openCart();

  await checkoutPage.clickCheckout();

 await checkoutPage.fillDetails(
  userData.firstName,
  userData.lastName,
  userData.postalCode
);
  await checkoutPage.continue();

  await checkoutPage.finish();

  await expect(checkoutPage.getSuccessMessage()).toHaveText('Thank you for your order!');
});