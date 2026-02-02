import { Page } from '@playwright/test';

export class ScreenshotUtil {
  static async takeScreenshot(page: Page, testName: string): Promise<string> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const screenshotPath = `screenshots/${testName}-${timestamp}.png`;
    
    await page.screenshot({ 
      path: screenshotPath, 
      fullPage: true 
    });
    
    return screenshotPath;
  }
}