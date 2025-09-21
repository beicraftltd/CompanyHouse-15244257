import { test, expect } from '@playwright/test';

test.describe('Authentication Tests', () => {
  test('Sign up and login (happy path)', async ({ page }) => {
    const username = `user_${Date.now()}`;
    const password = 'TestPass123!';

    await page.goto('/index.html');

    await page.click('#signin2');
    await expect(page.locator('#signInModal')).toBeVisible();
    await page.fill('#sign-username', username);
    await page.fill('#sign-password', password);

    await Promise.all([
      page.waitForEvent('dialog').then(dialog => dialog.accept()),
      page.click('button:has-text("Sign up")')
    ]);

    await page.waitForSelector('#signInModal', { state: 'hidden' });

    await page.click('#login2');
    await expect(page.locator('#logInModal')).toBeVisible();
    await page.fill('#loginusername', username);
    await page.fill('#loginpassword', password);
    await page.click('button:has-text("Log in")');

    await expect(page.locator('#nameofuser')).toContainText(`Welcome ${username}`, { timeout: 15000 });
  });

  test('Login with invalid credentials should fail', async ({ page }) => {
    await page.goto('/index.html');

    await page.click('#login2');
    await expect(page.locator('#logInModal')).toBeVisible();
    await page.fill('#loginusername', 'invalid_user');
    await page.fill('#loginpassword', 'wrong_password');

    const dialogPromise = page.waitForEvent('dialog');
    await page.click('button:has-text("Log in")');
    const dialog = await dialogPromise;
    expect(dialog.message()).toMatch(/(User does not exist|Wrong password)/i);
    await dialog.accept();
  });
});
