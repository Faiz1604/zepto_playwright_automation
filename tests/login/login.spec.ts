import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

test.describe('Login Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto('/');
    await loginPage.clickOnLoginButton();
  });

  test('Phone number < 10 digits: 9', async () => {
    const fieldValue = await loginPage.verifyInputField('9');
    
    expect(fieldValue).toBe('9');
    expect(await loginPage.isButtonEnabled()).toBeFalsy();
  });

  test('Valid phone number login', async () => {
    const isValid = await loginPage.validLoginVerification('3426963790', 'OTP Verification');
    expect(isValid).toBeTruthy();
  });
});