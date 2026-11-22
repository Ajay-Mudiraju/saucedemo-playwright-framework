import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const invalidLogins = [
  {
    name: 'locked out user',
    username: 'locked_out_user',
    password: 'secret_sauce',
    error: 'Sorry, this user has been locked out.',
  },
  {
    name: 'wrong password',
    username: 'standard_user',
    password: 'wrong_password',
    error: 'Username and password do not match any user in this service',
  },
  {
    name: 'empty username',
    username: '',
    password: 'secret_sauce',
    error: 'Username is required',
  },
  {
    name: 'empty password',
    username: 'standard_user',
    password: '',
    error: 'Password is required',
  },
];

test.describe('Login: negative scenarios', () => {
  for (const data of invalidLogins) {
    test(`login fails for ${data.name}`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login(data.username, data.password);

      await expect(loginPage.errorMessage).toContainText(data.error);
      await expect(page).not.toHaveURL(/inventory/);
    });
  }
});