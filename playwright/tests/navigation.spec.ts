import { test, expect, Page } from '@playwright/test';

async function navigateToCategory(page: Page, category: string) {
  await Promise.all([
    page.waitForResponse(response => response.url().includes('bycat') && response.status() === 200),
    page.click(`a.list-group-item:has-text("${category}")`)
  ]);
  await page.waitForSelector('#tbodyid .card-title a');
}

test.describe('Navigation Tests', () => {
  test('Category navigation shows products', async ({ page }) => {
    await page.goto('/index.html');
    const categories = ['Phones', 'Laptops', 'Monitors'];

    for (const category of categories) {
      await navigateToCategory(page, category);
      const productCards = page.locator('#tbodyid .card');
      const productCount = await productCards.count();
      expect(productCount).toBeGreaterThan(0);
      await expect(productCards.first()).toBeVisible();
    }
  });

  test('Home page loads correctly', async ({ page }) => {
    await page.goto('/index.html');

    await expect(page).toHaveTitle('STORE');
    await expect(page.locator('#nava')).toBeVisible();
    await expect(page.locator('#cartur')).toBeVisible();
    await expect(page.locator('#login2')).toBeVisible();
    await expect(page.locator('#signin2')).toBeVisible();
  });

  test('Product details page loads correctly', async ({ page }) => {
    await page.goto('/index.html');
    await navigateToCategory(page, 'Phones');

    const firstProduct = page.locator('#tbodyid .card-title a').first();
    const productName = (await firstProduct.textContent())?.trim() ?? '';
    expect(productName).not.toEqual('');
    await firstProduct.click();

    await expect(page.locator('h2')).toContainText(productName);
    await expect(page.locator('h3')).toBeVisible();
    await expect(page.locator('a:has-text("Add to cart")')).toBeVisible();
  });
});
