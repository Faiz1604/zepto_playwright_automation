export class Utility {
  static config = {
    browser: 'chrome',
    url: 'https://www.zepto.com'
  };

  static getProperty(property: string): string {
    return this.config[property as keyof typeof this.config] || '';
  }
}