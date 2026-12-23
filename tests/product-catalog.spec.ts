import { test, expect } from '@playwright/test';

test('should display products with basic information', async ({ page }) => {
  await page.goto('/');
  const productCards = page.locator('a.card[data-test^="product-"]');  // ^= oznacza „zaczyna się od”.
  await expect(productCards).not.toHaveCount(0);
  const productCount = await productCards.count();

  // Sprawdzenie nazwy oraz ceny dla każdego produktu na stronie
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

test('should display matching products when searching by name', async ({ page }) => {
  await page.goto('/');
  const searchTerm = 'combination';
  const expectedProductName = 'Combination Pliers';
  const searchQuery = page.locator('[data-test="search-query"]');
  await searchQuery.fill(searchTerm);
  await page.getByRole('button', { name: 'Search' }).click();
  const productCards = page.locator('a.card[data-test^="product-"]');
  await expect(productCards).toHaveCount(1);
  await expect(productCards.locator('[data-test="product-name"]')).toHaveText(expectedProductName);
});


test('should display an appropriate message when no products are found', async ({ page }) => {
  await page.goto('/');
  const searchTerm = 'xyz123';
  const searchQuery = page.locator('[data-test="search-query"]');
  await searchQuery.fill(searchTerm);
  await page.getByRole('button', { name: 'Search' }).click();
  const searchResultCount = page.locator('[data-test="search-result-count"]');
  await expect(searchResultCount).toContainText('0 products found');
  const searchCompleted = page.locator('[data-test="search_completed"]');
  const noResults = searchCompleted.locator('[data-test="no-results"]');
  await expect(noResults).toBeVisible();
});


test('should search for products regardless of letter case', async ({ page }) => {
  await page.goto('/');
  const searchTerm = 'cOmBiNaTiOn';
  const expectedProductName = 'Combination Pliers';
  const searchQuery = page.locator('[data-test="search-query"]');
  await searchQuery.fill(searchTerm);
  await page.getByRole('button', { name: 'Search' }).click();
  const productCards = page.locator('a.card[data-test^="product-"]');
  const productNames = productCards.locator('[data-test="product-name"]');
  await expect(productNames.filter({ hasText: expectedProductName })).not.toHaveCount(0);
});
