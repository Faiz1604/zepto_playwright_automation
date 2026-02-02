import { Page } from '@playwright/test';
import { AddressLocators } from '../locators/AddressLocators';

export class AddressPage {
  constructor(private page: Page) {}

  async clickOnAddressButton() {
    try {
      await this.page.waitForSelector(AddressLocators.addressButton);
      await this.page.click(AddressLocators.addressButton);
    } catch (error) {
      console.error('Error in clickOnAddressButton:', error);
      throw error;
    }
  }

  async enterAddressInInput(addressKeyword: string): Promise<string> {
    try {
      await this.page.waitForSelector(AddressLocators.addressInput);
      await this.page.fill(AddressLocators.addressInput, addressKeyword);
      return await this.page.inputValue(AddressLocators.addressInput);
    } catch (error) {
      console.error('Error in enterAddressInInput:', error);
      throw error;
    }
  }

  async clickOnSuggestion(addressKeyword: string, fullAddress: string): Promise<boolean> {
    try {
      await this.page.waitForTimeout(1000); // Wait for suggestions to appear
      await this.page.waitForSelector(AddressLocators.suggestions);
      
      const suggestions = await this.page.locator(AddressLocators.suggestions).all();
      console.log(`Found ${suggestions.length} suggestions`);
      
      for (const element of suggestions) {
        const text = await element.textContent();
        console.log(`Suggestion text: ${text}`);
        if (text?.toLowerCase().includes(addressKeyword.toLowerCase())) {
          await element.click();
          console.log(`Clicked on suggestion: ${text}`);
          break;
        }
      }

      await this.page.waitForTimeout(1000); // Wait for address to be selected
      await this.page.waitForSelector(AddressLocators.address);
      const addressText = await this.page.textContent(AddressLocators.address);
      console.log(`Selected address: ${addressText}`);
      
      const addressKeywords = fullAddress.split(' ');
      
      return addressKeywords.every(keyword => 
        addressText?.toLowerCase().includes(keyword.toLowerCase())
      );
    } catch (error) {
      console.error('Error in clickOnSuggestion:', error);
      return false;
    }
  }
}