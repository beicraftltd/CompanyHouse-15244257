import { test, expect, Page } from '@playwright/test';

async function addAnyProductToCart(page: Page, category: string) {
  await page.click(`a:has-text("${category}")`);
  await page.waitForSelector('#tbodyid .card-title a');
  await page.locator('#tbodyid .card-title a').first().click();
  const addToCartButton = page.locator('a:has-text("Add to cart")');
  await expect(addToCartButton).toBeVisible();
  await Promise.all([
    page.waitForEvent('dialog').then(dialog => dialog.accept()),
    addToCartButton.click()
  ]);
  await page.waitForTimeout(500);
}

test.describe('Purchase Flow', () => {
  test('Place order success path', async ({ page }) => {
    await page.goto('/index.html');
    await addAnyProductToCart(page, 'Monitors');

    await Promise.all([
      page.waitForURL('**/cart.html'),
      page.click('#cartur')
    ]);

    await page.waitForSelector('button:has-text("Place Order")');
    await page.click('button:has-text("Place Order")');

    await page.fill('#name', 'Test User');
    await page.fill('#country', 'United Kingdom');
    await page.fill('#city', 'London');
    await page.fill('#card', '4111111111111111');
    await page.fill('#month', '12');
    await page.fill('#year', '2026');
    await page.click('button:has-text("Purchase")');

    const confirmation = page.locator('.sweet-alert');
    await expect(confirmation).toBeVisible();
    await expect(confirmation).toContainText('Id');
    await expect(confirmation).toContainText('Amount');

    await page.click('button:has-text("OK")');
  });


  test('Place order with missing required fields should show validation', async ({ page }) => {
    // Debug: Capture page errors and console logs
    page.on('pageerror', (err) => console.log('Page error:', err));
    page.on('console', (msg) => console.log('Console:', msg.text()));

    await page.goto('/index.html');
    await addAnyProductToCart(page, 'Phones');

    await Promise.all([
      page.waitForURL('**/cart.html'),
      page.click('#cartur')
    ]);

    await expect(page).toHaveURL(/cart\.html/);
    const placeOrderButton = page.locator('button', { hasText: 'Place Order' });
    await expect(placeOrderButton).toBeVisible({ timeout: 15000 });
    await placeOrderButton.click({ timeout: 15000 });

    // Use correct locator for Purchase button
    const purchaseButton = page.locator('button', { hasText: 'Purchase' });
    await expect(purchaseButton).toBeVisible({ timeout: 20000 });
    await expect(purchaseButton).toBeEnabled({ timeout: 20000 });

    // Debug: Log button state
    const boundingBox = await purchaseButton.boundingBox();
    console.log('Purchase button bounding box:', boundingBox);

    // Debug: Check for overlapping elements using valid CSS selector
    const overlappingElements = await page.evaluate(() => {
      const button = document.querySelector('button.btn.btn-primary[onclick="purchaseOrder()"]');
      if (!button) return ['No button found'];
      const rect = button.getBoundingClientRect();
      const elements = document.elementsFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      return elements.map(el => el.outerHTML);
    });
    console.log('Elements at click point:', overlappingElements);

    // Scroll into view and wait for stability
    await purchaseButton.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000); // Extra wait for animations or DOM updates

    // Debug: Screenshot before click
    await page.screenshot({ path: 'before-purchase-click.png' });

    // Handle dialog asynchronously to avoid timeout
    let dialogMessage = '';
    page.once('dialog', async (dialog) => {
      dialogMessage = dialog.message();
      console.log('Dialog detected:', dialog.type(), dialogMessage);
      expect(dialog.type()).toBe('alert');
      expect(dialogMessage).toBe('Please fill out Name and Creditcard.');
      await dialog.accept();
    });

    // Attempt click with force option as fallback
    try {
      await purchaseButton.click({ timeout: 20000 });
    } catch (error) {
      console.log('Regular click failed, attempting force click:', error);
      await purchaseButton.click({ force: true, timeout: 20000 });
    }

    // Wait for dialog to process
    await page.waitForTimeout(3000); // Adjust based on application behavior
    expect(dialogMessage).toBe('Please fill out Name and Creditcard.');

    // Debug: Screenshot after click
    await page.screenshot({ path: 'after-purchase-click.png' });
  });

});
