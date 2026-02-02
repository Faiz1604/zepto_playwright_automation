export class ProductSearchLocators {
  static readonly searchButton = '[data-testId="search-bar-icon"]';
  static readonly searchInput = 'input[placeholder*="Search"]';
  static readonly suggestions = 'ul[role="listbox"] li';
  static readonly results = 'button:has-text("ADD")';
  static readonly itemNumbersText = '[data-testid="cart-items-number"]';
}