import { test, expect } from '@playwright/test';

test('should display products with basic information', async ({ page }) => {
  await page.goto('/');
  const productCards = page.locator('a.card[data-test^="product-"]');  // ^= oznacza „zaczyna się od”.
  await expect(productCards).not.toHaveCount(0);
  const productCount = await productCards.count();

  for (let i = 0; i < productCount; i++) {
    const product = productCards.nth(i)
    const productName = product.locator('[data-test="product-name"]');
    const productPrice = product.locator('[data-test="product-price"]');
    await expect(productName).toBeVisible();
    await expect(productPrice).toBeVisible();
  }
});


test('should navigate to the next catalog page', async ({ page }) => {
  await page.goto('/');
  const productCards = page.locator('a.card[data-test^="product-"]');
  await expect(productCards).not.toHaveCount(0);
  const pageOne = page.getByRole('button', { name: 'Page-1' });
  await expect(pageOne.locator('..')).toHaveClass(/active/);
  const productNamesPageOne = await productCards.locator('[data-test="product-name"]').allTextContents();
  const nextPage = page.locator('[data-test="pagination-next"]');
  await nextPage.click();
  const pageTwo = page.getByRole('button', { name: 'Page-2' });
  await expect(pageTwo.locator('..')).toHaveClass(/active/);
  await expect(productCards.locator('[data-test="product-name"]')).not.toHaveText(productNamesPageOne);

  const productCount = await productCards.count();
  for (let i = 0; i < productCount; i++) {
      const product = productCards.nth(i);
      const productName = product.locator('[data-test="product-name"]');
      const productPrice = product.locator('[data-test="product-price"]');
      await expect(productName).toBeVisible();
      await expect(productPrice).toBeVisible();
  }
});
