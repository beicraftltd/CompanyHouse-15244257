import { test, expect, Page } from '@playwright/test';

async function addFirstProductFromCategory(page: Page, category: string) {
  await page.click(`a:has-text("${category}")`);
  await page.waitForSelector('#tbodyid .card-title a');
  const firstProduct = page.locator('#tbodyid .card-title a').first();
  const productName = (await firstProduct.textContent())?.trim() ?? '';
  expect(productName).not.toEqual('');
  await firstProduct.click();
  const addToCartButton = page.locator('a:has-text("Add to cart")');
  await expect(addToCartButton).toBeVisible();
  await Promise.all([
    page.waitForEvent('dialog').then(dialog => dialog.accept()),
    addToCartButton.click()
  ]);
  await page.waitForTimeout(500);
  return productName;
}

test.describe('Cart Operations', () => {
  test('Add product to cart', async ({ page }) => {
    await page.goto('/index.html');
    const productName = await addFirstProductFromCategory(page, 'Phones');

    await Promise.all([
      page.waitForURL('**/cart.html'),
      page.click('#cartur')
    ]);

    await expect(page.locator('#tbodyid')).toContainText(productName);
  });

  test('Cart total updates after remove', async ({ page }) => {
    await page.goto('/index.html');
    const productName = await addFirstProductFromCategory(page, 'Phones');

    await Promise.all([
      page.waitForURL('**/cart.html'),
      page.click('#cartur')
    ]);

    await expect(page.locator('#tbodyid')).toContainText(productName);

    const cartRows = page.locator('#tbodyid tr');
    const initialCount = await cartRows.count();
    expect(initialCount).toBeGreaterThan(0);

    await page.locator('a:has-text("Delete")').first().click();
    await expect(cartRows).toHaveCount(initialCount - 1);
  });

  test('Add multiple products to cart', async ({ page }) => {
    await page.goto('/index.html');
    const firstProductName = await addFirstProductFromCategory(page, 'Phones');

    await Promise.all([
      page.waitForURL('**/index.html'),
      page.click('#nava')
    ]);

    const secondProductName = await addFirstProductFromCategory(page, 'Laptops');

    await Promise.all([
      page.waitForURL('**/cart.html'),
      page.click('#cartur')
    ]);

    const cartRows = page.locator('#tbodyid tr');
    await expect(cartRows).toHaveCount(2);
    const cartSummary = await page.locator('#tbodyid').innerText();
    expect(cartSummary).toContain(firstProductName);
    expect(cartSummary).toContain(secondProductName);
  });
});
