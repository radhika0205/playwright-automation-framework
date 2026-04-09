import { Page } from '@playwright/test';

export class Login {

  constructor(private page: Page) {}

  usernameInput = 'input[name="UserName"]';
  passwordInput = 'input[name="Password"]';
  loginButton = 'button:has-text("Log In")';
  logoutButton = 'button:has-text("Log Out")';
  statusMessage = '#loginstatus';

  async navigate() {
    await this.page.goto('/sampleapp');
  }

 

  async enterUsername(username: string) {
  await this.page.locator(this.usernameInput).fill(username);
}

async enterPassword(password: string) {
  await this.page.locator(this.passwordInput).fill(password);
}

async clickLogin() {
  await this.page.locator(this.loginButton).click();
}
// reusable high-level action
 async login(username: string, password: string) {
    await this.page.locator(this.usernameInput).fill(username);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginButton).click();
  }

  async logout() {
    await this.page.locator(this.logoutButton).click();
  }

  getStatusMessage() {
    return this.page.locator(this.statusMessage);
  }
}

