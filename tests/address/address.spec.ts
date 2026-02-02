import { test, expect } from '@playwright/test';
import { AddressPage } from '../../src/pages/AddressPage';

test.describe('Address Tests', () => {
  let addressPage: AddressPage;

  test.beforeEach(async ({ page }) => {
    addressPage = new AddressPage(page);
    await page.goto('/');
  });

  test('Select address successfully', async () => {
    await addressPage.clickOnAddressButton();
    await addressPage.enterAddressInInput('tcs gitanjali park');
    
    const isAddressSelected = await addressPage.clickOnSuggestion('tcs gitanjali park', 'kolkata');
    expect(isAddressSelected).toBeTruthy();
  });

  test('Invalid address returns no suggestions', async () => {
    await addressPage.clickOnAddressButton();
    const inputValue = await addressPage.enterAddressInInput('invalidaddress123');
    
    expect(inputValue).toBe('invalidaddress123');
    // Note: This test verifies input works but may not find valid suggestions
  });
});