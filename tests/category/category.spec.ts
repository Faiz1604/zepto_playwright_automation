import { test, expect } from '@playwright/test';
import { CategoryAndSubCategory } from '../../src/pages/CategoryPage';

test.describe('Category Tests', () => {
  let categoryPage: CategoryAndSubCategory;

  test.beforeEach(async ({ page }) => {
    categoryPage = new CategoryAndSubCategory(page);
    await page.goto('/');
  });

  test('Category exists', async () => {
    const exists = await categoryPage.checkIfExist('all');
    expect(exists).toBeTruthy();
  });

  test('Non-existent category does not exist', async () => {
    const exists = await categoryPage.checkIfExist('nonexistent');
    expect(exists).toBeFalsy();
  });
});