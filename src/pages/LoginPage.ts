import { Page, expect } from '@playwright/test';
import { LoginLocators } from '../locators/LoginLocators';

export class LoginPage {
  constructor(private page: Page) {}

  async clickOnLoginButton() {
    try {
      await this.page.waitForSelector(LoginLocators.loginButton);
      await this.page.click(LoginLocators.loginButton);
    } catch (error) {
      console.error('Error in clickOnLoginButton:', error);
      throw error;
    }
  }

  async isButtonEnabled(): Promise<boolean> {
    try {
      await this.page.waitForSelector(LoginLocators.continueButton);
      return await this.page.isEnabled(LoginLocators.continueButton);
    } catch (error) {
      console.error('Error in isButtonEnabled:', error);
      return false;
    }
  }

  async verifyInputField(number: string): Promise<string> {
    try {
      await this.page.waitForSelector(LoginLocators.inputField);
      await this.page.fill(LoginLocators.inputField, number);
      return await this.page.inputValue(LoginLocators.inputField);
    } catch (error) {
      console.error('Error in verifyInputField:', error);
      throw error;
    }
  }

  async validLoginVerification(number: string, expectedOtpText: string): Promise<boolean> {
    const fieldValue = await this.verifyInputField(number);
    console.log(fieldValue)
    await this.page.waitForSelector(LoginLocators.continueButton);
    await this.page.click(LoginLocators.continueButton);
    
    await this.page.waitForSelector(LoginLocators.otpHeading);
    const otpHeading = await this.page.textContent(LoginLocators.otpHeading);
    console.log(otpHeading);
    const condition = fieldValue === number && (otpHeading?.includes(expectedOtpText) || false);
    
    return condition;
  }
}