import { Page } from '@playwright/test';
import { CategoryLocators } from '../locators/CategoryLocators';

export class CategoryAndSubCategory {
  constructor(private page: Page) {}

  async getAllTextOfCategory(): Promise<Map<string, boolean>> {
    const elements = await this.page.locator(CategoryLocators.categoryText).all();
    const categoryMap = new Map<string, boolean>();

    for (const element of elements) {
      const text = await element.textContent();
      if (text) {
        categoryMap.set(text.toLowerCase(), true);
      }
    }

    return categoryMap;
  }

  async checkIfExist(text: string): Promise<boolean> {
    try {
      const categoryMap = await this.getAllTextOfCategory();
      return categoryMap.get(text.toLowerCase()) || false;
    } catch (error) {
      console.error('Error checking category existence:', error);
      return false;
    }
  }
}