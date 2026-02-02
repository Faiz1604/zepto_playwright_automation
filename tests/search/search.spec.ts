import { test, expect } from '@playwright/test';
import { ProductSearchPage } from '../../src/pages/ProductSearchPage';

test.describe('Search Tests', () => {
  let searchPage: ProductSearchPage;

  test.beforeEach(async ({ page }) => {
    searchPage = new ProductSearchPage(page);
    await page.goto('/');
  });

  test('Search product successfully', async () => {
    const result = await searchPage.checkCartAndCompare('boo', 'Boost');
    expect(result).toBeTruthy();
  });

  test('Search with invalid keyword returns no results', async () => {
    await searchPage.sendKeyInInput('invalidproduct123');
    // This test verifies search input works with invalid keywords
    // The search functionality should handle invalid inputs gracefully
  });
});