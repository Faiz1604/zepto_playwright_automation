import { Page } from '@playwright/test';
import { ProductSearchLocators } from '../locators/ProductSearchLocators';

export class ProductSearchPage {
  constructor(private page: Page) {}

  async sendKeyInInput(keyword: string) {
    try {
      await this.page.waitForSelector(ProductSearchLocators.searchButton);
      await this.page.click(ProductSearchLocators.searchButton);
      await this.page.waitForSelector(ProductSearchLocators.searchInput);
      await this.page.fill(ProductSearchLocators.searchInput, keyword);
    } catch (error) {
      console.error('Error in sendKeyInInput:', error);
      throw error;
    }
  }

  async searchProduct(product: string, searchIn: 'suggestions' | 'results') {
    try {
      if (searchIn === 'results') {
        await this.page.waitForSelector(ProductSearchLocators.results, { timeout: 10000 });
        await this.page.locator(ProductSearchLocators.results).first().click();
        return;
      }

      await this.page.waitForSelector(ProductSearchLocators.suggestions);
      const elements = await this.page.locator(ProductSearchLocators.suggestions).all();
      for (const element of elements) {
        const text = await element.textContent();
        if (text?.includes(product)) {
          await element.click();
          await this.page.waitForTimeout(1000);
          break;
        }
      }
    } catch (error) {
      console.error('Error in searchProduct:', error);
      throw error;
    }
  }

  async checkCartAndCompare(keyword: string, product: string): Promise<boolean> {
    try {
      await this.sendKeyInInput(keyword);
      await this.searchProduct(product, 'suggestions');
      await this.searchProduct(product, 'results');
      
      await this.page.waitForTimeout(2000);
      await this.page.waitForSelector(ProductSearchLocators.itemNumbersText);
      
      const cartCountText = await this.page.textContent(ProductSearchLocators.itemNumbersText);
      const afterCount = parseInt(cartCountText || '0');
      console.log('Cart count:', afterCount);
      
      return afterCount > 0;
    } catch (error) {
      console.error('Error in cart check:', error);
      return false;
    }
  }
}